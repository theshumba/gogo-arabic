import { describe, it, expect, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { whenOpened } from './WhenOpened.jsx';

describe('a panel can arrive independently of the title screen', () => {
  it('opens only on demand and provides the current entry after loading, even after leaving', async () => {
    let resolve;
    const load = vi.fn(
      () =>
        new Promise((done) => {
          resolve = done;
        })
    );
    const Page = whenOpened('The workbench', load);
    const back = vi.fn();
    expect(load).not.toHaveBeenCalled();
    const first = render(<Page entry="north" onClose={back} />);
    await act(async () => {
      await Promise.resolve();
    });
    expect(load).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(window, { code: 'Escape' });
    expect(back).toHaveBeenCalledTimes(1);
    first.unmount();
    await act(async () => resolve({ default: ({ entry }) => <p>Visit {entry}</p> }));
    render(<Page entry="south" onClose={back} />);
    expect(screen.getByText('Visit south')).toBeTruthy();
    expect(load).toHaveBeenCalledTimes(1);
  });
  it('lets the player retry after a dropped transfer, with no award or loss', async () => {
    const loader = vi
      .fn()
      .mockRejectedValueOnce(Error('no connection'))
      .mockResolvedValue({ default: ({ entry }) => <p>Resumed at {entry}</p> });
    const Page = whenOpened('A new room', loader);
    const back = vi.fn();
    render(<Page entry="the table" onClose={back} />);
    await act(async () => {
      await Promise.resolve();
    });
    expect(screen.getByRole('alert')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    await act(async () => {
      await Promise.resolve();
    });
    expect(screen.getByText('Resumed at the table')).toBeTruthy();
    expect(loader).toHaveBeenCalledTimes(2);
    expect(back).not.toHaveBeenCalled();
  });
});
