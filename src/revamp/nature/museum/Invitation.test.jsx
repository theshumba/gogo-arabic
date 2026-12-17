import { it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { SchoolDay } from './Invitation.jsx';
import { plan } from './tours.js';
import { walk } from './catalogue.js';

it('reads both directions and makes each visitor’s first correction from the current cases', () => {
  for (let site = 0; site < 6; site++)
    for (let visit = 0; visit < 2; visit++) {
      const guest = plan(site, visit);
      const cases = [...guest.order].reverse();
      const fix = walk(site, visit, cases);
      const hall = { guest, site, cases, room: { visit, focus: cases[fix.from] } };
      const act = vi.fn();
      const app = render(<SchoolDay hall={hall} act={act} />);
      const button = (name) => app.getByRole('button', { name });
      expect(button('Welcome the class').disabled).toBe(true);
      fireEvent.click(button('Show meaning'));
      expect(app.getByText(guest.en)).toBeTruthy();
      fireEvent.click(button('One clue'));
      expect(app.getByRole('status').textContent).toBe(
        'Select case ' + (fix.from + 1) + ' and swap it with case ' + (fix.to + 1) + '.'
      );
      fireEvent.click(button('Swap with case ' + (fix.to + 1)));
      expect(act).toHaveBeenCalledWith({ type: 'swap', kind: hall.room.focus, slot: fix.to });
      app.rerender(<SchoolDay hall={{ ...hall, cases: guest.order }} act={act} />);
      fireEvent.click(button('Welcome the class'));
      expect(act).toHaveBeenLastCalledWith({ type: 'welcome', id: visit });
      app.unmount();
    }
});
