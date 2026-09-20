import { act, render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { describe, expect, it, vi } from 'vitest';
import playerReducer from '../../../store/slices/playerSlice.js';
import StreakRewardToast from '../StreakRewardToast.jsx';

function makePlayerState(overrides = {}) {
  return {
    ...playerReducer(undefined, { type: 'test/init' }),
    streak: 3,
    streakRewardsEarned: [3],
    streakRewardPending: {
      days: 3,
      xp: 25,
      dirhams: 0,
      title: null,
      message: '3-day streak! Keep it up!',
    },
    ...overrides,
  };
}

function makeStore(player) {
  return configureStore({
    reducer: { player: playerReducer },
    preloadedState: { player },
  });
}

function renderToast(store, props = {}) {
  return render(
    <Provider store={store}>
      <StreakRewardToast {...props} />
    </Provider>,
  );
}

describe('StreakRewardToast reward sequencing', () => {
  it('cannot award the same pending reward again after remount or persisted reload', () => {
    const store = makeStore(makePlayerState({ xp: 40 }));
    const firstMount = renderToast(store);

    expect(store.getState().player.xp).toBe(65);
    expect(store.getState().player.streakRewardPending.claimed).toBe(true);

    firstMount.unmount();
    const secondMount = renderToast(store);
    expect(store.getState().player.xp).toBe(65);
    secondMount.unmount();

    const restoredPlayer = JSON.parse(JSON.stringify(store.getState().player));
    const restoredStore = makeStore(restoredPlayer);
    renderToast(restoredStore);
    expect(restoredStore.getState().player.xp).toBe(65);
  });

  it('keeps the notification pending and pauses an active timer while suspended', () => {
    const store = makeStore(makePlayerState({
      xp: 65,
      streakRewardPending: {
        days: 3,
        xp: 25,
        dirhams: 0,
        title: null,
        message: '3-day streak! Keep it up!',
        claimed: true,
      },
    }));
    const view = renderToast(store, { suspended: false });

    expect(screen.getByRole('status')).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(1500); });

    view.rerender(
      <Provider store={store}>
        <StreakRewardToast suspended />
      </Provider>,
    );
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(10_000); });
    expect(store.getState().player.streakRewardPending).not.toBeNull();

    view.rerender(
      <Provider store={store}>
        <StreakRewardToast suspended={false} />
      </Provider>,
    );
    expect(screen.getByRole('status')).toBeInTheDocument();

    act(() => { vi.advanceTimersByTime(2499); });
    expect(store.getState().player.streakRewardPending).not.toBeNull();
    act(() => { vi.advanceTimersByTime(1); });
    expect(store.getState().player.streakRewardPending).toBeNull();
  });
});
