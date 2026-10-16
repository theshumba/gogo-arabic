import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useDialogueEvents } from '../useDialogueEvents.js';
import { EVENTS } from '../../utils/eventBusTypes.js';

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(),
  handlers: new Map(),
  loadZoneDialogue: vi.fn(),
  getDialogueForNpc: vi.fn(),
  getState: vi.fn(),
  emit: vi.fn(),
}));

vi.mock('react-redux', () => ({
  useDispatch: () => mocks.dispatch,
}));

vi.mock('../../data/npcDialogueLoader.js', () => ({
  loadZoneDialogue: mocks.loadZoneDialogue,
  getDialogueForNpc: mocks.getDialogueForNpc,
}));

vi.mock('../../store/store.js', () => ({
  store: { getState: mocks.getState },
}));

vi.mock('../../utils/eventBus.js', () => ({
  EventBus: {
    on: vi.fn((event, handler) => mocks.handlers.set(event, handler)),
    off: vi.fn((event, handler) => {
      if (mocks.handlers.get(event) === handler) mocks.handlers.delete(event);
    }),
    emit: mocks.emit,
  },
}));

function deferred() {
  let resolve;
  const promise = new Promise((resolvePromise) => {
    resolve = resolvePromise;
  });
  return { promise, resolve };
}

function dialogueActions() {
  return mocks.dispatch.mock.calls
    .map(([action]) => action)
    .filter((action) => action.type === 'ui/openDialogue');
}

describe('useDialogueEvents dialogue loading', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.handlers.clear();
    mocks.getState.mockReturnValue({
      player: { currentZone: 'oasis_village' },
      quests: { npcsVisited: [], quests: {} },
      ui: { dialogueNpcName: null },
    });
  });

  it('loads Guide Amira through her schedule zone and legacy fallback before opening', async () => {
    const zoneLoad = deferred();
    const fallbackLoad = deferred();
    mocks.loadZoneDialogue.mockImplementation((zone) => (
      zone === 'unknown' ? fallbackLoad.promise : zoneLoad.promise
    ));
    mocks.getDialogueForNpc
      .mockReturnValueOnce(null)
      .mockReturnValueOnce([{ id: 'intro', lines: [{}] }]);

    renderHook(() => useDialogueEvents(vi.fn()));
    const interact = mocks.handlers.get(EVENTS.NPC_INTERACT);

    let interaction;
    act(() => {
      interaction = interact({ npcId: 'guide-amira', npcName: 'Guide Amira' });
    });
    expect(mocks.loadZoneDialogue).toHaveBeenCalledWith('oasis_village');
    expect(dialogueActions()).toHaveLength(0);

    await act(async () => {
      zoneLoad.resolve();
      await Promise.resolve();
    });
    expect(mocks.loadZoneDialogue).toHaveBeenCalledWith('unknown');
    expect(dialogueActions()).toHaveLength(0);

    await act(async () => {
      fallbackLoad.resolve();
      await interaction;
    });
    expect(dialogueActions()).toEqual([{
      type: 'ui/openDialogue',
      payload: { npcId: 'guide-amira', npcName: 'Guide Amira' },
    }]);
  });

  it('keeps interior NPC ids intact and only opens the newest interaction', async () => {
    const firstLoad = deferred();
    const secondLoad = deferred();
    mocks.loadZoneDialogue
      .mockReturnValueOnce(firstLoad.promise)
      .mockReturnValueOnce(secondLoad.promise);
    mocks.getDialogueForNpc.mockReturnValue([{ id: 'intro', lines: [{}] }]);

    renderHook(() => useDialogueEvents(vi.fn()));
    const interact = mocks.handlers.get(EVENTS.NPC_INTERACT);

    let firstInteraction;
    let secondInteraction;
    act(() => {
      firstInteraction = interact({
        npcId: 'scholar-yusuf-interior',
        npcName: 'Scholar Yusuf',
      });
      secondInteraction = interact({
        npcId: 'merchant-fatima-interior',
        npcName: 'Merchant Fatima',
      });
    });

    expect(mocks.loadZoneDialogue).toHaveBeenNthCalledWith(1, 'oasis_village');
    expect(mocks.loadZoneDialogue).toHaveBeenNthCalledWith(2, 'oasis_village');

    await act(async () => {
      firstLoad.resolve();
      await firstInteraction;
    });
    expect(dialogueActions()).toHaveLength(0);

    await act(async () => {
      secondLoad.resolve();
      await secondInteraction;
    });
    expect(dialogueActions()).toEqual([{
      type: 'ui/openDialogue',
      payload: {
        npcId: 'merchant-fatima-interior',
        npcName: 'Merchant Fatima',
      },
    }]);
  });

  it('does not open after the hook unmounts while dialogue is loading', async () => {
    const zoneLoad = deferred();
    mocks.loadZoneDialogue.mockReturnValue(zoneLoad.promise);
    mocks.getDialogueForNpc.mockReturnValue([{ id: 'intro', lines: [{}] }]);

    const { unmount } = renderHook(() => useDialogueEvents(vi.fn()));
    const interact = mocks.handlers.get(EVENTS.NPC_INTERACT);

    let interaction;
    act(() => {
      interaction = interact({ npcId: 'scholar-yusuf', npcName: 'Scholar Yusuf' });
    });
    unmount();

    await act(async () => {
      zoneLoad.resolve();
      await interaction;
    });

    expect(dialogueActions()).toHaveLength(0);
  });

  it('unfreezes instead of opening an empty overlay when no dialogue tree exists', async () => {
    mocks.loadZoneDialogue.mockResolvedValue(new Map());
    mocks.getDialogueForNpc.mockReturnValue([]);

    renderHook(() => useDialogueEvents(vi.fn()));
    const interact = mocks.handlers.get(EVENTS.NPC_INTERACT);

    await act(async () => {
      await interact({ npcId: 'missing-npc', npcName: 'Missing NPC' });
    });

    expect(mocks.loadZoneDialogue).toHaveBeenNthCalledWith(1, 'oasis_village');
    expect(mocks.loadZoneDialogue).toHaveBeenNthCalledWith(2, 'unknown');
    expect(dialogueActions()).toHaveLength(0);
    expect(mocks.emit).toHaveBeenCalledWith(EVENTS.PLAYER_UNFREEZE);
  });
});
