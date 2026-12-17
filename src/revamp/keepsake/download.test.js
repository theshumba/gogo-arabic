import { test, expect, afterEach, beforeEach, vi } from 'vitest';
import { download } from './offline.js';
const addr = 'http://127.0.0.1/assets/strip.pack';
const success = () => ({ ok: true, arrayBuffer: async () => new Uint8Array([3, 5]).buffer });
const error = (status, seconds) => ({ ok: false, status, headers: { get: () => seconds } });
const start = (update, c = new AbortController()) => download(addr, c.signal, update);
beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});
test('a disconnected read and a busy server retry the same part twice and honour the requested interval', async () => {
  const fetch = vi
    .fn()
    .mockResolvedValueOnce({
      ok: true,
      arrayBuffer: async () => {
        throw new TypeError('Disconnected');
      },
    })
    .mockResolvedValueOnce(error(503, '3'))
    .mockResolvedValueOnce(success());
  vi.stubGlobal('fetch', fetch);
  const notice = vi.fn();
  const buffer = start(notice);
  await vi.advanceTimersByTimeAsync(499);
  expect(fetch).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(3000);
  expect(fetch).toHaveBeenCalledTimes(2);
  await vi.advanceTimersByTimeAsync(1);
  expect(Array.from(new Uint8Array(await buffer))).toEqual([3, 5]);
  expect(notice.mock.calls).toEqual([[1], [2]]);
  for (const [url, opt] of fetch.mock.calls) {
    expect(url).toBe(addr);
    expect(opt).toMatchObject({ credentials: 'omit', redirect: 'error', mode: 'same-origin' });
  }
});
test('cancel interrupts a pending retry and starts no other transfer', async () => {
  const fetch = vi.fn().mockRejectedValue(new TypeError());
  vi.stubGlobal('fetch', fetch);
  const c = new AbortController();
  const read = start(null, c);
  await vi.advanceTimersByTimeAsync(1);
  c.abort();
  await expect(read).rejects.toMatchObject({ name: 'AbortError' });
  await vi.runAllTimersAsync();
  expect(fetch).toHaveBeenCalledTimes(1);
});
test('a missing file or a long rate limit stops at once, and a temporary error has a firm bound', async () => {
  for (const reply of [error(404), error(429, '60')]) {
    const fetch = vi.fn().mockResolvedValue(reply);
    vi.stubGlobal('fetch', fetch);
    await expect(start()).rejects.toThrow();
    expect(fetch).toHaveBeenCalledTimes(1);
  }
  const fetch = vi.fn().mockResolvedValue(error(502));
  vi.stubGlobal('fetch', fetch);
  const task = expect(start()).rejects.toThrow();
  await vi.runAllTimersAsync();
  await task;
  expect(fetch).toHaveBeenCalledTimes(3);
});
