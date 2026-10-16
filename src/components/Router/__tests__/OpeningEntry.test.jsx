import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { CharacterCreationGuard } from '../ProtectedRoute.jsx';
vi.mock('../../../services/playMode.js', () => ({ IS_DEMO: false }));

function entry(state) {
  const store = configureStore({ reducer: () => state });
  render(<Provider store={store}><MemoryRouter initialEntries={['/character/create']}><Routes>
    <Route path="/character/create" element={<CharacterCreationGuard><p>Create character</p></CharacterCreationGuard>} />
    <Route path="/opening" element={<p>Opening world</p>} /><Route path="/game" element={<p>Existing campaign</p>} />
  </Routes></MemoryRouter></Provider>);
}
describe('preserved normal entry', () => {
  it('sends an existing campaign without an opening save to the game, now the old engine is retired', () => {
    entry({ player: { name: 'Existing learner' } }); expect(screen.getByText('Opening world')).toBeInTheDocument();
  });
  it('resumes the newly created character in an unfinished opening', () => {
    entry({ player: { name: 'New learner' }, opening: { started: true, facts: {} } }); expect(screen.getByText('Opening world')).toBeInTheDocument();
  });
  it('keeps empty characters at creation', () => {
    entry({ player: { name: '' }, opening: { started: false, facts: {} } }); expect(screen.getByText('Create character')).toBeInTheDocument();
  });
  it('returns a completed opening to the game', () => {
    entry({ player: { name: 'Continuing learner' }, opening: { started: true, facts: { roadOpen: true } } }); expect(screen.getByText('Opening world')).toBeInTheDocument();
  });
});
