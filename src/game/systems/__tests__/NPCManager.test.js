import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createMockScene } from './mocks/sceneMock.js';
import { NPCManager } from '../NPCManager.js';
import { EVENTS } from '../../../utils/eventBusTypes.js';
import { evaluateSchedule } from '../ScheduleEvaluator.js';
import { store } from '../../../store/store.js';

// Mock dependencies
vi.mock('../../../utils/eventBus.js', () => ({
  EventBus: {
    emit: vi.fn(),
    on: vi.fn(),
    off: vi.fn()
  }
}));

vi.mock('../../../store/store.js', () => ({
  store: {
    getState: vi.fn(() => ({
      player: {
        onboardingTargetNpc: null
      },
      quests: {
        npcMarkers: {}
      },
      time: {
        totalGameMinutes: 480,
        dayNumber: 1,
        paused: false,
      },
      narrative: {
        storyFlags: {},
      },
    })),
    dispatch: vi.fn()
  }
}));

vi.mock('../../../store/slices/questSlice.js', () => ({
  selectNpcQuestMarkers: vi.fn((state) => state.quests.npcMarkers || {})
}));

vi.mock('../../../store/slices/timeSlice.js', () => ({
  selectGameTime: vi.fn(() => ({ hour: 8, minute: 0 }))
}));

vi.mock('../ScheduleEvaluator.js', () => ({
  shouldSpawnNpc: vi.fn(() => true),
  evaluateSchedule: vi.fn(() => null),
}));

vi.mock('../ActionSetExecutor.js', () => ({
  evaluateActionSets: vi.fn(() => []),
  executeActions: vi.fn(),
}));

vi.mock('../actionContext.js', () => ({
  buildActionContext: vi.fn(() => ({})),
}));

vi.mock('../../../data/npcsEnriched.js', () => ({
  default: [
    {
      id: 'scheduled-npc',
      schedule: [{ startHour: 8, endHour: 17, zone: 'oasis_village', location: { x: 1, y: 1 }, behavior: 'static' }],
    },
    {
      id: 'guide-amira',
      schedule: [{ startHour: 7, endHour: 20, zone: 'oasis_village', location: { x: 5, y: 5 }, behavior: 'wander' }],
    },
  ],
}));

vi.mock('../../sprites/NPC.js', () => ({
  NPC: class MockNPC {
    constructor(scene, x, y, config) {
      this.x = x;
      this.y = y;
      this.npcId = config.id;
      this.npcName = config.name;
      this.active = true;
      this.visible = true;
      this.body = { enable: true };
      this.nameLabel = { setVisible: vi.fn() };
      this.arabicNameLabel = { setVisible: vi.fn() };
      this.setInteractionHint = vi.fn();
      this.setQuestMarker = vi.fn();
      this.setOnboardingHighlight = vi.fn();
      this.startWander = vi.fn();
      this.startPatrol = vi.fn();
      this.update = vi.fn();
      this.setFlipX = vi.fn();
      this.stopMovement = vi.fn();
      this.setActive = vi.fn((active) => {
        this.active = active;
        return this;
      });
      this.setVisible = vi.fn((visible) => {
        this.visible = visible;
        return this;
      });
      this.setPosition = vi.fn((x, y) => {
        this.x = x;
        this.y = y;
        return this;
      });
      this.setImmovable = vi.fn().mockReturnThis();
      this.setVelocity = vi.fn().mockReturnThis();
    }
    destroy() {}
  }
}));

describe('NPCManager', () => {
  let scene;
  let npcManager;
  let mockDomOverlay;
  let mockPlayerSprite;

  beforeEach(() => {
    store.getState.mockReturnValue({
      player: { onboardingTargetNpc: null, onboardingComplete: false },
      quests: { npcMarkers: {} },
      time: { totalGameMinutes: 480, dayNumber: 1, paused: false },
      narrative: { storyFlags: {} },
    });
    evaluateSchedule.mockReturnValue(null);
    scene = createMockScene();
    npcManager = new NPCManager(scene);

    mockDomOverlay = {
      createNpcLabel: vi.fn(),
      createInteractionPrompt: vi.fn(),
      setVisible: vi.fn(),
      updatePosition: vi.fn()
    };

    mockPlayerSprite = {
      x: 320,
      y: 320
    };

    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('create()', () => {
    it('should spawn NPCs from config', () => {
      const npcConfigs = [
        { id: 'npc1', x: 5, y: 5, key: 'elder', name: 'Elder', nameArabic: 'الشيخ' },
        { id: 'npc2', x: 10, y: 10, key: 'merchant', name: 'Merchant', nameArabic: 'التاجر' }
      ];

      npcManager.create(npcConfigs, mockPlayerSprite, null, mockDomOverlay);

      expect(npcManager.npcs).toHaveLength(2);
      expect(npcManager.npcs[0].npcId).toBe('npc1');
      expect(npcManager.npcs[1].npcId).toBe('npc2');

      // Verify NPC positions (converted from tile coords to pixels, centered in tile)
      expect(npcManager.npcs[0].x).toBe(352); // 5 * 64 + 32
      expect(npcManager.npcs[0].y).toBe(352);

      // Verify colliders created
      expect(scene.physics.add.collider).toHaveBeenCalledTimes(2);
    });

    it('should handle empty NPC config', () => {
      npcManager.create([], mockPlayerSprite, null, mockDomOverlay);

      expect(npcManager.npcs).toHaveLength(0);
    });

    it('keeps off-hours scheduled NPCs registered but hidden and inactive', async () => {
      const { evaluateSchedule } = await import('../ScheduleEvaluator.js');
      evaluateSchedule.mockReturnValue(null);
      scene.currentZone = 'oasis_village';

      npcManager.create([
        { id: 'scheduled-npc', x: 12, y: 7, key: 'student', name: 'Student', nameArabic: '' },
      ], mockPlayerSprite, null, mockDomOverlay);

      expect(npcManager.npcs).toHaveLength(1);
      expect(npcManager.npcs[0].active).toBe(false);
      expect(npcManager.npcs[0].visible).toBe(false);
      expect(npcManager.npcs[0].body.enable).toBe(false);
    });

    it('keeps Guide Amira available at the authored position during onboarding', async () => {
      const { evaluateSchedule } = await import('../ScheduleEvaluator.js');
      evaluateSchedule.mockReturnValue(null);
      scene.currentZone = 'oasis_village';

      npcManager.create([
        { id: 'guide-amira', x: 19, y: 16, key: 'guide', name: 'Guide Amira', nameArabic: '' },
      ], mockPlayerSprite, null, mockDomOverlay);

      expect(npcManager.npcs[0].active).toBe(true);
      expect(npcManager.npcs[0].x).toBe(19 * 64 + 32);
      expect(npcManager.npcs[0].y).toBe(16 * 64 + 32);
    });
  });

  describe('update()', () => {
    let interactKey;
    let setInteractCooldown;

    beforeEach(() => {
      const npcConfigs = [
        { id: 'npc1', x: 5, y: 5, key: 'elder', name: 'Elder', nameArabic: 'الشيخ' }
      ];
      npcManager.create(npcConfigs, mockPlayerSprite, null, mockDomOverlay);

      interactKey = { isDown: false };
      setInteractCooldown = vi.fn();
    });

    it('should show interaction prompt when player is in range', async () => {
      const Phaser = await import('phaser');
      vi.spyOn(Phaser.default.Math.Distance, 'Between').mockReturnValue(64); // Within INTERACT_RANGE (128)

      npcManager.update(mockPlayerSprite, mockDomOverlay, interactKey, false, setInteractCooldown);

      expect(npcManager.npcs[0].setInteractionHint).toHaveBeenCalledWith(true);
    });

    it('should hide interaction prompt when player is out of range', async () => {
      const Phaser = await import('phaser');
      vi.spyOn(Phaser.default.Math.Distance, 'Between').mockReturnValue(200); // Beyond INTERACT_RANGE (128)

      npcManager.update(mockPlayerSprite, mockDomOverlay, interactKey, false, setInteractCooldown);

      expect(npcManager.npcs[0].setInteractionHint).toHaveBeenCalledWith(false);
    });

    it('should call npc.update() every frame', async () => {
      const Phaser = await import('phaser');
      vi.spyOn(Phaser.default.Math.Distance, 'Between').mockReturnValue(200);

      npcManager.update(mockPlayerSprite, mockDomOverlay, interactKey, false, setInteractCooldown);

      expect(npcManager.npcs[0].update).toHaveBeenCalled();
    });

    it('should emit npc-interact event when player presses SPACE in range', async () => {
      const Phaser = await import('phaser');
      const { EventBus } = await import('../../../utils/eventBus.js');

      vi.spyOn(Phaser.default.Math.Distance, 'Between').mockReturnValue(64);
      vi.spyOn(Phaser.default.Input.Keyboard, 'JustDown').mockReturnValue(true);

      npcManager.update(mockPlayerSprite, mockDomOverlay, interactKey, false, setInteractCooldown);

      expect(EventBus.emit).toHaveBeenCalledWith(EVENTS.NPC_INTERACT, {
        npcId: 'npc1',
        npcName: 'Elder'
      });
      expect(EventBus.emit).toHaveBeenCalledWith(EVENTS.PLAYER_FREEZE);
      expect(setInteractCooldown).toHaveBeenCalledWith(true);
      expect(scene.time.delayedCall).toHaveBeenCalledWith(500, expect.any(Function));
    });

    it('should not emit interaction when on cooldown', async () => {
      const Phaser = await import('phaser');
      const { EventBus } = await import('../../../utils/eventBus.js');

      vi.spyOn(Phaser.default.Math.Distance, 'Between').mockReturnValue(64);
      vi.spyOn(Phaser.default.Input.Keyboard, 'JustDown').mockReturnValue(true);

      npcManager.update(mockPlayerSprite, mockDomOverlay, interactKey, true, setInteractCooldown);

      expect(EventBus.emit).not.toHaveBeenCalledWith(EVENTS.NPC_INTERACT, expect.any(Object));
    });

    it('should apply quest markers from Redux state', async () => {
      const { selectNpcQuestMarkers } = await import('../../../store/slices/questSlice.js');

      selectNpcQuestMarkers.mockReturnValue({ npc1: 'exclamation' });

      const Phaser = await import('phaser');
      vi.spyOn(Phaser.default.Math.Distance, 'Between').mockReturnValue(64);

      npcManager.update(mockPlayerSprite, mockDomOverlay, interactKey, false, setInteractCooldown);

      expect(npcManager.npcs[0].setQuestMarker).toHaveBeenCalledWith('exclamation');
    });

    it('should apply onboarding highlight when NPC is target', async () => {
      const { store } = await import('../../../store/store.js');

      store.getState.mockReturnValue({
        player: { onboardingTargetNpc: 'npc1' },
        quests: { npcMarkers: {} },
        time: { totalGameMinutes: 480, dayNumber: 1, paused: false },
        narrative: { storyFlags: {} },
      });

      const Phaser = await import('phaser');
      vi.spyOn(Phaser.default.Math.Distance, 'Between').mockReturnValue(64);

      npcManager.update(mockPlayerSprite, mockDomOverlay, interactKey, false, setInteractCooldown);

      expect(npcManager.npcs[0].setOnboardingHighlight).toHaveBeenCalledWith(true);
    });

    it('does not update or interact with an inactive scheduled NPC', async () => {
      const { evaluateSchedule } = await import('../ScheduleEvaluator.js');
      const { EventBus } = await import('../../../utils/eventBus.js');
      const Phaser = await import('phaser');
      evaluateSchedule.mockReturnValue(null);
      scene.currentZone = 'oasis_village';
      npcManager.create([
        { id: 'scheduled-npc', x: 5, y: 5, key: 'student', name: 'Student', nameArabic: '' },
      ], mockPlayerSprite, null, mockDomOverlay);
      vi.spyOn(Phaser.default.Input.Keyboard, 'JustDown').mockReturnValue(true);

      npcManager.update(mockPlayerSprite, mockDomOverlay, interactKey, false, setInteractCooldown);

      expect(npcManager.npcs[0].update).not.toHaveBeenCalled();
      expect(EventBus.emit).not.toHaveBeenCalledWith(EVENTS.NPC_INTERACT, expect.any(Object));
    });
  });

  describe('_onPhaseChanged()', () => {
    it('reactivates an off-hours NPC at its authored position with scheduled behavior', async () => {
      const { evaluateSchedule } = await import('../ScheduleEvaluator.js');
      evaluateSchedule.mockReturnValue(null);
      scene.currentZone = 'oasis_village';
      npcManager.create([
        { id: 'scheduled-npc', x: 12, y: 7, key: 'student', name: 'Student', nameArabic: '' },
      ], mockPlayerSprite, null, mockDomOverlay);

      evaluateSchedule.mockReturnValue({
        location: { x: 1, y: 1 },
        behavior: 'wander',
      });
      npcManager._onPhaseChanged({ phase: 'morning' });

      const npc = npcManager.npcs[0];
      expect(npc.active).toBe(true);
      expect(npc.visible).toBe(true);
      expect(npc.setPosition).toHaveBeenCalledWith(12 * 64 + 32, 7 * 64 + 32);
      expect(npc.startWander).toHaveBeenCalledWith(96);
      expect(scene.tweens.add).not.toHaveBeenCalled();
    });

    it('never relocates an active NPC to legacy schedule coordinates', async () => {
      const { evaluateSchedule } = await import('../ScheduleEvaluator.js');
      evaluateSchedule.mockReturnValue({ location: { x: 1, y: 1 }, behavior: 'static' });
      scene.currentZone = 'oasis_village';
      npcManager.create([
        { id: 'scheduled-npc', x: 19, y: 16, key: 'student', name: 'Student', nameArabic: '' },
      ], mockPlayerSprite, null, mockDomOverlay);

      npcManager._onPhaseChanged({ phase: 'morning' });

      expect(npcManager.npcs[0].x).toBe(19 * 64 + 32);
      expect(npcManager.npcs[0].y).toBe(16 * 64 + 32);
      expect(scene.tweens.add).not.toHaveBeenCalled();
    });
  });

  describe('getNPCs()', () => {
    it('should return all spawned NPCs', () => {
      const npcConfigs = [
        { id: 'npc1', x: 5, y: 5, key: 'elder', name: 'Elder', nameArabic: 'الشيخ' }
      ];
      npcManager.create(npcConfigs, mockPlayerSprite, null, mockDomOverlay);

      const npcs = npcManager.getNPCs();
      expect(npcs).toHaveLength(1);
      expect(npcs[0].npcId).toBe('npc1');
    });
  });

  describe('destroy()', () => {
    it('should destroy all NPCs and clear array', () => {
      const npcConfigs = [
        { id: 'npc1', x: 5, y: 5, key: 'elder', name: 'Elder', nameArabic: 'الشيخ' }
      ];
      npcManager.create(npcConfigs, mockPlayerSprite, null, mockDomOverlay);

      const npcDestroySpy = vi.spyOn(npcManager.npcs[0], 'destroy');

      npcManager.destroy();

      expect(npcDestroySpy).toHaveBeenCalled();
      expect(npcManager.npcs).toHaveLength(0);
    });
  });
});
