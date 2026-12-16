// Mount the same disconnected study below the old brief for the stills.
import { createRoot } from 'react-dom/client';
import { Postscript } from '../../../src/revamp/reading/Postscript.jsx';
export function mount(lead) {
  const el = document.createElement('div');
  document.querySelector('.rr-file p').after(el);
  createRoot(el).render(<Postscript lead={lead} />);
}
