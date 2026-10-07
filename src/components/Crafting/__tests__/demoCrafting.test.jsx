import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import craftingReducer from '../../../store/slices/craftingSlice.js';
import inventoryReducer from '../../../store/slices/inventorySlice.js';
import demoReducer from '../../../store/slices/demoSlice.js';

vi.mock('../../../services/playMode.js', () => ({ IS_DEMO: true }));
vi.mock('../minigames/CalligraphyTracing.jsx', () => ({ default: () => null }));
vi.mock('../minigames/CookingRecipeOrder.jsx', () => ({ default: () => null }));
vi.mock('../minigames/PlantIdentification.jsx', () => ({ default: () => null }));
vi.mock('../minigames/DirectionalPlacement.jsx', () => ({ default: () => null }));
vi.mock('../minigames/SmithingRhythm.jsx', () => ({ default: ({ onComplete }) => <button onClick={() => { onComplete(1); onComplete(1); }}>Finish twice</button> }));
vi.mock('../minigames/PatternMatching.jsx', () => ({ default: ({ onComplete }) => <button onClick={() => { onComplete(1); onComplete(1); }}>Finish twice</button> }));

import CraftingMiniGame from '../CraftingMiniGame.jsx';

describe('demo craft consequences', () => {
  for (const [professionId, recipeId, resultId, isResource] of [
    ['blacksmith', 'smith_iron_ingot', 'iron_ingot', true],
    ['weaver', 'weaver_simple_kufi', 'simple_kufi', false],
  ]) it(`applies ${professionId} output once without supplies or a learned rank`, () => {
    const store = configureStore({ reducer: { crafting: craftingReducer, inventory: inventoryReducer, demo: demoReducer } });
    const onComplete = vi.fn();
    render(<Provider store={store}><CraftingMiniGame professionId={professionId} recipeId={recipeId} onComplete={onComplete} /></Provider>);
    fireEvent.click(screen.getByRole('button', { name: 'Finish twice' }));
    const state = store.getState();
    const output = isResource ? state.crafting.resources.find((entry) => entry.resourceId === resultId) : state.inventory.items.find((entry) => entry.itemId === resultId);
    expect(output.quantity).toBe(1);
    expect(state.crafting.professions).toEqual({});
    expect(state.demo.completedChecks[`craft:${recipeId}`].evidence).toBe('demo-only');
    expect(screen.queryByText('Accuracy:')).not.toBeInTheDocument();
    expect(screen.queryByText('XP Gained:')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(onComplete).toHaveBeenCalledWith({ quality: 'demo', accuracy: null, xpGained: 0 });
  });
});
