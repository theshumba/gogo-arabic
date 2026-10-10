import { it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import CourtyardCampaignImport from './CourtyardCampaignImport.jsx';
beforeEach(() => vi.useRealTimers());
afterEach(cleanup);
const controller = () => ({
  state: () => ({ copy: null, visit: null }),
  clearPreview: vi.fn(),
  previewDevice: vi.fn(() => ({ summary: 'One completed bread batch.' })),
  previewFile: vi.fn(() => ({ summary: 'File work record.' })),
  commit: vi.fn(),
  exportOriginal: vi.fn(() => ({ filename: 'original.json', text: 'exact bytes' })),
  route: vi.fn(),
});
it('requires previewed deliberate copy and explains evidence limits', async () => {
  const c = controller();
  render(<CourtyardCampaignImport controller={c} downloadFile={vi.fn()} />);
  expect(screen.queryByText('Copy this work into my workyard')).toBeNull();
  fireEvent.click(screen.getByText('Show original courtyard record'));
  expect(screen.getByText(/Old labels do not grant hearing/)).toBeTruthy();
  fireEvent.click(screen.getByText('Copy this work into my workyard'));
  await waitFor(() => expect(c.commit).toHaveBeenCalledOnce());
});
it('routes failures to a readable retained-save message and exports exact bytes', async () => {
  const c = controller(),
    download = vi.fn();
  c.route.mockRejectedValue(
    Error('The original route is unavailable. Your return point is retained.')
  );
  render(<CourtyardCampaignImport controller={c} downloadFile={download} />);
  fireEvent.click(screen.getByText('Visit the connected bakery'));
  await waitFor(() => expect(screen.getByRole('status').textContent).toContain('retained'));
  fireEvent.click(screen.getByText('Export original courtyard save'));
  await waitFor(() =>
    expect(download).toHaveBeenCalledWith({ filename: 'original.json', text: 'exact bytes' })
  );
});
