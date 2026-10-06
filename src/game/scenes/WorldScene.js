import { IS_DEMO } from '../../services/playMode.js';
import { sceneArrival } from '../systems/safeArrival.js';
import { setPosition } from '../../store/slices/playerSlice.js';
import Phaser from 'phaser';
import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
import DOMOverlayManager from '../systems/DOMOverlay.js';
import ZoneTransition from '../systems/ZoneTransition.js';
import { PlayerController } from '../systems/PlayerController.js';
import { NPCManager } from '../systems/NPCManager.js';
import { InteractableManager } from '../systems/InteractableManager.js';
import { TapToInteract } from '../systems/TapToInteract.js';
import { createTouchInput } from '../systems/TouchInputAdapter.js';
import { MapLoader } from '../systems/MapLoader.js';
import { TiledMapLoader } from '../systems/TiledMapLoader.js';
import ScreenShake from '../systems/ScreenShake.js';
import ParticleEffectManager from '../systems/ParticleEffectManager.js';
import { SceneStackManager } from '../systems/SceneStackManager.js';
import { DialogueEngine } from '../systems/DialogueEngine.js';
import { EquipmentManager } from '../systems/equipment/EquipmentManager.js';
import { CompanionManager } from '../systems/companions/CompanionManager.js';
import { store } from '../../store/store.js';
import { GatheringSpotManager } from '../systems/GatheringSpotManager.js';
import { ZONES, TILE } from '../../data/zones.js';
import { TimeSystem } from '../systems/TimeSystem.js';
import { WeatherSystem } from '../systems/WeatherSystem.js';
import { DayNightCycle } from '../systems/DayNightCycle.js';
import { WorldStateManager } from '../systems/WorldStateManager.js';
import { PuzzleManager } from '../systems/PuzzleManager.js';
import { FastTravelManager } from '../systems/FastTravelManager.js';
import { MountSystem } from '../systems/MountSystem.js';
import { AutoSave } from '../systems/AutoSave.js';
import { GameplayStats } from '../systems/GameplayStats.js';
import { DialogueBox } from '../ui/DialogueBox.js';
import { CinematicIntroSequencer } from '../systems/CinematicIntroSequencer.js';
import { StepTriggerSystem } from '../systems/StepTriggerSystem.js';
import { ExitTriggerChecker } from '../systems/ExitTriggerChecker.js';
import { ZoneToast } from '../systems/ZoneToast.js';
import { FloatingArabicLabelManager } from '../systems/FloatingArabicLabelManager.js';


// ============================================================
// WORLD SCENE — Main scene orchestrator, delegates to subsystems
// ============================================================
export class WorldScene extends Phaser.Scene {
  constructor() {
    super('WorldScene');
    this.frozen = false;
    this.interactCooldown = false;
    this.currentZone = 'oasis_village';
    this.currentMapW = 40;
    this.currentMapH = 30;
    this.pendingSpawnPosition = null;

    // Subsystems (initialized in create())
    this.domOverlay = null;
    this.zoneTransition = null;
    this.playerController = null;
    this.npcManager = null;
    this.interactableManager = null;
    this.mapLoader = null;
    this.tiledMapLoader = null;
    this.usingTiledMap = false;
    this.screenShake = null;
    this.particleEffects = null;
    this.sceneStackManager = null;
    this.dialogueEngine = null;
    this.equipmentManager = null;
    this.companionManager = null;
    this.gatheringSpotManager = null;
    this.timeSystem = null;
    this.weatherSystem = null;
    this.dayNightCycle = null;
    this.dialogueBox = null;
    this.introSequencer = null;
    this.stepTriggerSystem = null;
    this.floatingLabelManager = null;

    this._suppressZoneToast = true;
    this.interactKey = null;
  }

  // ============================================================
  // LIFECYCLE
  // ============================================================

  create() {
    this.frozen = false;
    this.interactCooldown = false;

    // Initialize subsystems
    this.domOverlay = new DOMOverlayManager(this);
    this.domOverlay.init();
    this.zoneTransition = new ZoneTransition(this);
    this.playerController = new PlayerController(this);
    this.npcManager = new NPCManager(this);
    this.interactableManager = new InteractableManager(this);
    this.mapLoader = new MapLoader(this);
    this.tiledMapLoader = new TiledMapLoader(this);
    this.screenShake = new ScreenShake(this);
    this.particleEffects = new ParticleEffectManager(this);
    this.timeSystem = new TimeSystem(this);
    this.weatherSystem = new WeatherSystem(this);
    this.dayNightCycle = new DayNightCycle(this);
    this.worldStateManager = new WorldStateManager(this);
    this.puzzleManager = new PuzzleManager(this);
    this.fastTravelManager = new FastTravelManager(this);
    this.mountSystem = new MountSystem(this);
    this.sceneStackManager = new SceneStackManager(this);
    this.dialogueEngine = new DialogueEngine(this);
    this.stepTriggerSystem = new StepTriggerSystem(this);

    // Sync time phase → world state flags
    const updateTimeFlags = (phase) => {
      if (!this.worldStateManager) return;
      this.worldStateManager.setFlag('time_phase', phase);
      this.worldStateManager.setFlag('is_night', phase === 'night');
    };
    EventBus.on(EVENTS.TIME_PHASE_CHANGED, updateTimeFlags);
    updateTimeFlags(this.timeSystem.lastPhase || 'day');
    this.events.once('shutdown', () => {
      EventBus.off(EVENTS.TIME_PHASE_CHANGED, updateTimeFlags);
    });

    // Companion system (must be after PlayerController)
    this.companionManager = new CompanionManager(this);

    // Load the default zone
    const saved = store.getState().player;
    const zoneName = IS_DEMO && ZONES[saved.currentZone] ? saved.currentZone : 'oasis_village';
    const zone = ZONES[zoneName];
    this.buildZone(zoneName, IS_DEMO ? saved.position.x : zone.spawnPoint.x * TILE, IS_DEMO ? saved.position.y : zone.spawnPoint.y * TILE);

    // AutoSave + GameplayStats
    this.autoSave = new AutoSave();
    this.autoSave.start();
    this.gameplayStats = new GameplayStats();
    this.gameplayStats.start();

    // Camera
    this.playerController.setupCamera(this.currentMapW * TILE, this.currentMapH * TILE);

    // EventBus listeners
    EventBus.on(EVENTS.PLAYER_FREEZE, this.handleFreeze, this);
    EventBus.on(EVENTS.PLAYER_UNFREEZE, this.handleUnfreeze, this);
    EventBus.on(EVENTS.VFX_SHAKE, this.handleVfxShake, this);
    EventBus.on(EVENTS.VFX_PARTICLES_BURST, this.handleVfxBurst, this);
    EventBus.on(EVENTS.VFX_PARTICLES_CONTINUOUS, this.handleVfxContinuous, this);
    EventBus.on(EVENTS.DOOR_OPENED, this.handleDoorOpened, this);

    // Input
    this.interactKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.input.keyboard.on('keydown-M', () => {
      if (this.mountSystem && !this.frozen) this.mountSystem.mount('camel');
    });

    // Touch controls — mobile only (pointer: coarse). No-op on desktop, so the
    // keyboard/mouse path is untouched (MOB-05).
    this._initTouchControls();

    // Restore player position when resuming from InteriorScene
    this.events.off('resume');
    this.events.on('resume', () => {
      if (this.pendingSpawnPosition) {
        const player = this.playerController.getPlayer();
        if (player) player.setPosition(this.pendingSpawnPosition.x, this.pendingSpawnPosition.y);
        this.pendingSpawnPosition = null;
      }
    });

    // Phaser in-canvas DialogueBox
    this.dialogueBox = new DialogueBox(this);
    EventBus.on(EVENTS.NPC_SIMPLE_DIALOGUE, this._handleSimpleDialogue, this);

    EventBus.emit(EVENTS.SCENE_READY, this);

    // Cinematic intro for new players
    const playerState = store.getState().player;
    if (!playerState.onboardingComplete && playerState.tutorialPhase === 'cinematic_intro') {
      this.introSequencer = new CinematicIntroSequencer(this);
      this.introSequencer.run();
    }
  }

  update(time, delta) {
    // Handle DialogueBox input even while frozen
    if (this.dialogueBox && this.dialogueBox.isVisible) {
      if (Phaser.Input.Keyboard.JustDown(this.input.keyboard.addKey('SPACE')) ||
          Phaser.Input.Keyboard.JustDown(this.input.keyboard.addKey('ENTER'))) {
        this.dialogueBox.advance();
        return;
      }
    }

    if (this.frozen) {
      if (this.domOverlay) this.domOverlay.update();
      return;
    }

    // Update player and equipment
    this.playerController.update();
    if (this.equipmentManager) this.equipmentManager.update();
    if (this.companionManager) this.companionManager.update(this.time.now, this.game.loop.delta);

    // Y-sort all sprites for depth ordering
    const player = this.playerController.getPlayer();
    const npcs = this.npcManager.getNPCs();
    [player, ...npcs].filter(Boolean).forEach((s) => s.setDepth(s.y));

    // Throttled player position for HUD compass (~10Hz at 60fps)
    this._frameCount = (this._frameCount || 0) + 1;
    if (this._frameCount % 6 === 0 && player) {
      EventBus.emit(EVENTS.PLAYER_POSITION_UPDATE, { x: player.x, y: player.y });
    }

    // Interaction checks
    this.npcManager.update(player, this.domOverlay, this.interactKey, this.interactCooldown, this.setInteractCooldown.bind(this));
    this.interactableManager.update(player, this.interactKey, this.interactCooldown, this.setInteractCooldown.bind(this));
    if (this.gatheringSpotManager) {
      this.gatheringSpotManager.update(player, this.interactKey, this.interactCooldown, this.setInteractCooldown.bind(this));
    }

    // Trigger systems
    this.stepTriggerSystem.update(player, this.currentZone);
    ExitTriggerChecker.check({
      player,
      transitioning: this.zoneTransition.transitioning,
      usingTiledMap: this.usingTiledMap,
      tiledExitTriggers: this.currentTiledExitTriggers,
      mapLoader: this.mapLoader,
      mapW: this.currentMapW,
      mapH: this.currentMapH,
    });

    // IMM-03: Update floating Arabic labels (FSRS-based visibility)
    if (this.floatingLabelManager) this.floatingLabelManager.update(player, time);

    // DOM overlays, time, weather
    if (this.domOverlay) this.domOverlay.update();
    if (this.timeSystem) this.timeSystem.update(time, delta);
    if (this.weatherSystem) this.weatherSystem.update(time, delta);

    // Fast travel unlock check
    if (this.fastTravelManager && typeof this.fastTravelManager.checkCurrentLocation === 'function') {
      const p = this.playerController.getPlayer();
      if (p) this.fastTravelManager.checkCurrentLocation(p.x, p.y, this.currentZone);
    }
  }

  shutdown() {
    if (this.introSequencer) { this.introSequencer.cleanup(); this.introSequencer = null; }
    if (this.dialogueBox) { this.dialogueBox.destroy(); this.dialogueBox = null; }
    EventBus.off(EVENTS.NPC_SIMPLE_DIALOGUE, this._handleSimpleDialogue, this);
    if (this.npcManager) { this.npcManager.destroy(); this.npcManager = null; }

    if (this.autoSave) { this.autoSave.stop(); this.autoSave = null; }
    if (this.gameplayStats) { this.gameplayStats.stop(); this.gameplayStats = null; }
    if (this.companionManager) { this.companionManager.destroy(); this.companionManager = null; }
    if (this.equipmentManager) { this.equipmentManager.destroy(); this.equipmentManager = null; }
    if (this.gatheringSpotManager) { this.gatheringSpotManager.destroy(); this.gatheringSpotManager = null; }
    if (this.dialogueEngine) { this.dialogueEngine.destroy(); this.dialogueEngine = null; }
    if (this.sceneStackManager) { this.sceneStackManager.destroy(); this.sceneStackManager = null; }
    if (this.worldStateManager) { this.worldStateManager.destroy(); this.worldStateManager = null; }
    if (this.puzzleManager) { if (this.puzzleManager.destroy) this.puzzleManager.destroy(); this.puzzleManager = null; }
    if (this.fastTravelManager) { if (this.fastTravelManager.destroy) this.fastTravelManager.destroy(); this.fastTravelManager = null; }

    if (this.zoneTransition) this.zoneTransition.transitioning = false;
    this.events.off('resume');

    EventBus.off(EVENTS.PLAYER_FREEZE, this.handleFreeze, this);
    EventBus.off(EVENTS.PLAYER_UNFREEZE, this.handleUnfreeze, this);
    EventBus.off(EVENTS.VFX_SHAKE, this.handleVfxShake, this);
    EventBus.off(EVENTS.VFX_PARTICLES_BURST, this.handleVfxBurst, this);
    EventBus.off(EVENTS.VFX_PARTICLES_CONTINUOUS, this.handleVfxContinuous, this);
    EventBus.off(EVENTS.DOOR_OPENED, this.handleDoorOpened, this);

    if (this.particleEffects) { this.particleEffects.destroy(); this.particleEffects = null; }
    if (this.domOverlay) { this.domOverlay.destroy(); this.domOverlay = null; }
    if (this.timeSystem) { this.timeSystem.destroy(); this.timeSystem = null; }
    if (this.weatherSystem) { this.weatherSystem.destroy(); this.weatherSystem = null; }
    if (this.dayNightCycle) { this.dayNightCycle.destroy(); this.dayNightCycle = null; }
    if (this.mountSystem) { this.mountSystem.destroy(); this.mountSystem = null; }
  }

  // ============================================================
  // ZONE LOADING
  // ============================================================

  loadZone(zoneName, entryX, entryY) {
    if (!this.scene || !this.scene.isActive()) return;
    this.clearZone();
    this.buildZone(zoneName, entryX, entryY);
    this.playerController.setupCamera(this.currentMapW * TILE, this.currentMapH * TILE);
  }

  clearZone() {
    if (this.dialogueBox) { this.dialogueBox.destroy(); this.dialogueBox = new DialogueBox(this); }
    if (this.domOverlay) { this.domOverlay.destroy(); this.domOverlay = new DOMOverlayManager(this); this.domOverlay.init(); }
    if (this.equipmentManager) { this.equipmentManager.destroy(); this.equipmentManager = null; }
    if (this.gatheringSpotManager) { this.gatheringSpotManager.destroy(); this.gatheringSpotManager = null; }

    // Destroy BOTH loaders unconditionally. The Tiled path still places props
    // through mapLoader.placeObjectsOnly(), so tearing down only one loader
    // orphaned the previous zone's props (leaking oasis houses/ladder/bones
    // into every zone visited afterwards). Both destroy() methods are no-ops
    // when their loader holds nothing.
    if (this.tiledMapLoader) this.tiledMapLoader.destroy();
    if (this.mapLoader) this.mapLoader.destroy();
    this.usingTiledMap = false;
    if (this.floatingLabelManager) { this.floatingLabelManager.destroy(); this.floatingLabelManager = null; }
    if (this.npcManager) this.npcManager.destroy();
    if (this._handleTouchInteract) { EventBus.off(EVENTS.TOUCH_INTERACT, this._handleTouchInteract); this._handleTouchInteract = null; }
    if (this.tapToInteract) { this.tapToInteract.destroy(); this.tapToInteract = null; }
    if (this.touchInputAdapter) { this.touchInputAdapter.destroy(); this.touchInputAdapter = null; }
    if (this.interactableManager) this.interactableManager.destroy();
    if (this.playerController) this.playerController.destroy();
  }

  buildZone(zoneName, spawnX, spawnY) {
    this.currentZone = zoneName;
    const zone = ZONES[zoneName];
    if (!zone) { console.error(`Unknown zone: ${zoneName}`); return; }

    this.currentMapW = zone.mapWidth;
    this.currentMapH = zone.mapHeight;

    // Load trigger systems for this zone
    this.stepTriggerSystem.load(zone);

    // Build map — prefer Tiled JSON if available
    let wallGroup;
    let objectSprites = [];

    if (this.tiledMapLoader.hasMap(zoneName)) {
      this.usingTiledMap = true;
      const mapKey = this.tiledMapLoader.zoneIdToMapKey(zoneName);
      const result = this.tiledMapLoader.load(mapKey);
      this.currentTiledMap = result.map;
      this.currentTiledLayers = result.layers;
      this.currentTiledExitTriggers = result.exitTriggers;
      this.currentCollisionLayer = result.collisionLayer;
      wallGroup = result.wallGroup;
      const worldSize = this.tiledMapLoader.getWorldSize();
      this.currentMapW = worldSize.width / TILE;
      this.currentMapH = worldSize.height / TILE;
      // Render buildings/props/interactables on top of the authored ground.
      objectSprites = this.mapLoader.placeObjectsOnly(zone);
    } else {
      this.usingTiledMap = false;
      this.currentCollisionLayer = null;
      wallGroup = this.mapLoader.create(zone, zone.mapWidth, zone.mapHeight);
      objectSprites = this.mapLoader.getObjectSprites();
    }

    // Spawn player, equipment, NPCs, interactables
    if (IS_DEMO) {
      const safe = sceneArrival(this, zone, wallGroup, spawnX, spawnY);
      spawnX = safe.x; spawnY = safe.y;
      store.dispatch(setPosition(safe));
    }
    const player = this.playerController.create(spawnX, spawnY, wallGroup);
    this.equipmentManager = new EquipmentManager(this, player);
    this.npcManager.create(zone.npcs, player, wallGroup, this.domOverlay);

    // Tiled maps express collision as a hidden tile layer, not the (empty)
    // wallGroup. Bind the player and every NPC to it so free movement is blocked.
    if (this.currentCollisionLayer) {
      this.physics.add.collider(player, this.currentCollisionLayer);
      for (const npc of this.npcManager.getNPCs()) {
        this.physics.add.collider(npc, this.currentCollisionLayer);
      }
    }
    // Tiled path: placed props that opted in pushed colliders into the
    // MapLoader's wallGroup; bind the player to it so props block movement too.
    if (this.usingTiledMap && this.mapLoader.wallGroup) {
      this.physics.add.collider(player, this.mapLoader.wallGroup);
    }

    this.interactableManager.create(zone.interactables, objectSprites, zone.id);

    // IMM-03: Floating Arabic labels above world objects
    this.floatingLabelManager = new FloatingArabicLabelManager(this);
    this.floatingLabelManager.create(zoneName, this.interactableManager);

    if (zone.gatheringSpots) {
      this.gatheringSpotManager = new GatheringSpotManager(this);
      this.gatheringSpotManager.create(zoneName);
    }

    // Zone name toast (suppressed on first load)
    if (!this._suppressZoneToast) ZoneToast.show(this, zoneName, zone);
    this._suppressZoneToast = false;
  }

  // ============================================================
  // EVENT HANDLERS
  // ============================================================

  _handleSimpleDialogue(data) {
    if (this.dialogueBox && data.npcName && data.messages) {
      this.dialogueBox.show(data.npcName, data.messages, data.onComplete);
    }
  }

  handleFreeze() {
    if (!this.scene || !this.scene.isActive()) return;
    this.frozen = true;
    this.playerController.freeze();
  }

  handleUnfreeze() {
    if (!this.scene || !this.scene.isActive()) return;
    this.frozen = false;
    this.playerController.unfreeze();
  }

  setInteractCooldown(value) { this.interactCooldown = value; }

  /**
   * Initialise touch controls on coarse-pointer (touch) devices only: a rex
   * virtual joystick feeding scene.touchCursors, plus tap-to-interact. Desktop
   * (pointer: fine) returns early so the keyboard/mouse path is unchanged.
   */
  _initTouchControls() {
    const coarse = typeof window !== 'undefined'
      && typeof window.matchMedia === 'function'
      && window.matchMedia('(pointer: coarse)').matches;
    if (!coarse) return;

    createTouchInput(this).then((adapter) => { this.touchInputAdapter = adapter; });
    this.tapToInteract = new TapToInteract(
      this,
      this.interactableManager,
      () => this.interactCooldown,
      this.setInteractCooldown.bind(this),
    );

    // Action button (React HUD) → interact with nearest object, like the keyboard key.
    this._handleTouchInteract = () => {
      const player = this.playerController && this.playerController.getPlayer();
      if (player && !this.frozen) {
        this.interactableManager.interactNearest(
          player, this.interactCooldown, this.setInteractCooldown.bind(this),
        );
      }
    };
    EventBus.on(EVENTS.TOUCH_INTERACT, this._handleTouchInteract);
  }

  handleVfxShake({ intensity }) { if (this.screenShake) this.screenShake.shake(intensity); }

  handleVfxBurst({ x, y, config } = {}) {
    if (!this.particleEffects) return;
    this.particleEffects.burst(x ?? this.cameras.main.midPoint.x, y ?? this.cameras.main.midPoint.y, config || {});
  }

  handleVfxContinuous({ x, y, config } = {}) {
    if (!this.particleEffects) return;
    this.particleEffects.continuous(x ?? this.cameras.main.midPoint.x, y ?? this.cameras.main.midPoint.y, config || {});
  }

  async handleDoorOpened({ id: _id, interiorId, entryPosition }) {
    if (!interiorId) return;
    try {
      const { audioManager } = await import('../../services/audio.js');
      const { INTERIOR_BGM } = await import('../../data/audioConfig.js');
      audioManager.playBGM(INTERIOR_BGM[interiorId] || INTERIOR_BGM.default || 'interior');
    } catch (_e) { /* audio not critical */ }
    this.sceneStackManager.pushScene('InteriorScene', { interiorId, entryPosition });
    EventBus.emit(EVENTS.BUILDING_ENTERED, { interiorId });
  }

  handleFastTravel({ zoneName }) {
    if (this.fastTravelManager) {
      this.fastTravelManager.travelTo(zoneName);
    } else {
      this.loadZone(zoneName);
    }
  }
}
