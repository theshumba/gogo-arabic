import { it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import WorldContentPacksDownload from './WorldContentPacksDownload.jsx';
beforeEach(() => {
  vi.useRealTimers();
  cleanup();
});
const manifest = {
  id: 'coast',
  version: 'prepared-source',
  bytes: 2048,
  models: [{ id: 'one' }],
  assets: [{ path: 'one' }, { path: 'two' }],
};
it('shows one guided download, resumes an interrupted edition, and preserves public backup controls', async () => {
  const resume = vi.fn().mockResolvedValue(null),
    backup = vi.fn(),
    restore = vi.fn();
  const storageState = {
    packs: {
      coast: { active: { version: 'earlier' }, pending: { received: ['one'], phase: 'failed' } },
    },
  };
  render(
    <WorldContentPacksDownload
      manifest={manifest}
      controller={{ resume, cancel: vi.fn() }}
      storageState={storageState}
      onBackUp={backup}
      onImport={restore}
    />
  );
  expect(screen.getByText(/earlier download is retained/)).toBeInTheDocument();
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Resume or retry' }));
  });
  await vi.waitFor(() => expect(resume).toHaveBeenCalledWith('coast'));
  fireEvent.click(screen.getByRole('button', { name: 'Back up my progress' }));
  fireEvent.click(screen.getByRole('button', { name: 'Restore a backup file' }));
  expect(backup).toHaveBeenCalledOnce();
  expect(restore).toHaveBeenCalledOnce();
  expect(screen.queryByRole('button', { name: 'Continue' })).toBeNull();
});
it('allows Continue only for a complete matching edition and labels errors plainly', async () => {
  const run = vi.fn().mockRejectedValue(Error('Download changed')),
    next = vi.fn();
  const view = render(
    <WorldContentPacksDownload
      manifest={manifest}
      controller={{ run }}
      storageState={{ packs: {} }}
      onContinue={next}
    />
  );
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Download this place' }));
  });
  await vi.waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Download changed'));
  view.rerender(
    <WorldContentPacksDownload
      manifest={manifest}
      controller={{ run }}
      storageState={{ packs: { coast: { active: { version: 'prepared-source' } } } }}
      onContinue={next}
    />
  );
  fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
  expect(next).toHaveBeenCalledOnce();
});
