import { IS_DEMO } from '../../services/playMode.js';
import Phaser from 'phaser';
import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
import { store } from '../../store/store.js';
import { stripDiacritics } from '../../utils/arabicUtils.js';
import { croppedPropScale, FLAT_GROUND_PROPS } from './MapLoader.js';

// Interactable proximity threshold: 2 tiles = 128px
const INTERACT_RANGE = 64 * 2;
// Object name labels reveal a little before the player can interact, so they fade in
// as you approach instead of cluttering the whole screen at once.
const LABEL_RANGE = 64 * 3.5;

// Sprite mapping for the 8 new interactive object types + inscription — Kenmi keys.
// Several of these textures are multi-item sheets (desert-rocks is 14 items in one
// 192x32 image), so each entry also picks ONE crop region (matching MapLoader's
// PROP_CROP_REGIONS entries). Rendering the bare key drew the whole sheet as a
// miniature strip of every item at once — same fix as GATHER_SPRITE_REMAP in
// GatheringSpotManager.js (setCrop + normalized scale + crop-centred origin).
const WORLD_OBJECT_SPRITES = {
  // World-rebuild screenshot review (oasis_village, 2026-07-03): fountain/lantern/
  // barrel/crate previously borrowed rock and golden-pot crops, so the plaza axis
  // terminator read as a tiny pot and every "entrance framing lantern pair"
  // (LAW-28/36) read as sand mounds. Remapped to the real Kenmi assets the design
  // manifests (all keys verified in kenmiCatalog.js). Same crop mechanism as before.
  // fountain.png (32x80) stacks two sprites: plain basin (0,0,32,32) and spouting
  // fountain (0,32,32,48) — use the spouting one at ~2 tiles.
  fountain: { key: 'kenmi-base-outdoor-decoration-fountain', region: { x: 0, y: 32, w: 32, h: 48, tiles: 2 } },
  statue: { key: 'kenmi-desert-temple-desert-obelisk-small-1', region: { x: 0, y: 0, w: 32, h: 32 } },
  painting: { key: 'kenmi-desert-temple-desert-obelisk-small-2', region: { x: 0, y: 0, w: 32, h: 32 } },
  lantern: { key: 'kenmi-base-outdoor-decoration-lantern', region: { x: 0, y: 0, w: 16, h: 16 } },
  // World-rebuild screenshot review (oasis_village, 2026-07-03): the pergola crop
  // rendered a 32x64 pole sliver, so the LAW-37 stall unit read as a tiny loom.
  // Remapped to the design-manifested market-stalls sheet (192x48 = 4x 48px awning
  // stalls; the blue one echoes the merchant house's blue trim) at ~2 tiles wide,
  // per WORLD-MISSING-ASSETS #3 (wooden stall accepted as-is).
  stall: { key: 'kenmi-base-buildings-buildings-unique-buildings-stalls-market-stalls', region: { x: 96, y: 0, w: 48, h: 48, tiles: 2 } },
  // First barrel crop from MapLoader's PROP_CROP_REGIONS list for this sheet.
  barrel: { key: 'kenmi-base-outdoor-decoration-barrels', region: { x: 0, y: 0, w: 16, h: 32 } },
  // Spritesheet base frame 0 = intact crate (the crop keeps it to one frame).
  crate: { key: 'kenmi-base-outdoor-decoration-outdoor-decor-animations-break-animations-crate-anim', region: { x: 0, y: 0, w: 16, h: 16 } },
  pot: { key: 'kenmi-desert-props-golden-pots', region: { x: 32, y: 0, w: 16, h: 16 } },
  inscription: { key: 'kenmi-desert-temple-desert-obelisk-small-2', region: { x: 0, y: 0, w: 32, h: 32 } },
};

// Legacy interactable types (sign/bookshelf/chest/door) — same key+region shape.
const LEGACY_INTERACTABLE_SPRITES = {
  sign: { key: 'kenmi-desert-temple-desert-obelisk-small-2', region: { x: 0, y: 0, w: 32, h: 32 } },
  bookshelf: { key: 'kenmi-desert-temple-desert-obelisk-small-1', region: { x: 0, y: 0, w: 32, h: 32 } },
  // World-rebuild screenshot review (oasis_village, 2026-07-03): the old mapping
  // borrowed the desert-rocks TEAL water-ring pile (region 112,0), so every chest
  // read as a rock pile sitting in a puddle on dry land. Remapped to the real
  // Kenmi wooden chest (chest-anim.png, 6x 16px frames; frame 0 = closed).
  chest: { key: 'kenmi-base-buildings-house-decor-chest-anim', region: { x: 0, y: 0, w: 16, h: 16 } },
  // Doors mark a building's ENTRANCE, so the marker is a doormat rug at the
  // threshold — not a house sprite (the 80x80 desert-house crop drew a whole
  // miniature duplicate house floating next to the real building).
  door: { key: 'kenmi-desert-props-desert-rugs', region: { x: 0, y: 0, w: 48, h: 32 } },
};

// Set of all new world object types (behavior composition, not class-per-type)
const WORLD_OBJECT_TYPES = new Set(Object.keys(WORLD_OBJECT_SPRITES));

// One-time (non-repeatable) object types — once interacted, they are "used up"
// Note: pot removed — all 23 pot entries explicitly set repeatable: true
const ONE_TIME_TYPES = new Set(['barrel', 'crate']);

/**
 * InteractableManager
 * Manages chests, bookshelves, signs, doors, and 8 new world object types
 * (fountain, statue, painting, lantern, stall, barrel, crate, pot).
 */
export class InteractableManager {
  constructor(scene) {
    this.scene = scene;
    this.interactables = [];
    this.doorTweens = [];
    this.objectTweens = [];
  }

  /**
   * Create interactable objects from zone config
   */
  create(interactableConfigs, objectSprites, zoneId = null) {
    this.interactables = [];

    interactableConfigs.forEach((cfg) => {
      const px = cfg.x * 64 + 32;
      const py = cfg.y * 64 + 32;

      // Choose sprite + crop region based on type — Kenmi keys
      const mapping = cfg.type === 'bookshelf' && zoneId === 'ancient_library'
        ? { key: 'kenmi-base-buildings-house-decor-bookshelves', region: { x: 17, y: 1, w: 30, h: 30 } }
        : LEGACY_INTERACTABLE_SPRITES[cfg.type] || WORLD_OBJECT_SPRITES[cfg.type];

      // Crop the sheet to one item and normalize to ~1 tile when the texture is
      // loaded; fall back to the raw key otherwise so a missing texture degrades
      // to the original behaviour rather than throwing (mirrors GatheringSpotManager).
      // A zone can give an interactable its own look: { key } draws that whole image
      // standing on the tile at 3x; 'hidden' keeps the interaction with no marker.
      const custom = cfg.sprite;
      let sprite;
      if (custom === 'hidden') {
        sprite = this.scene.add.image(px, py, '__DEFAULT').setVisible(false);
      } else if (custom?.key && this.scene.textures.exists(custom.key)) {
        sprite = this.scene.add.image(px, py + 28, custom.key).setOrigin(0.5, 1).setScale(custom.scale ?? 3);
        sprite.setDepth(py + 28);
      } else if (mapping && this.scene.textures.exists(mapping.key)) {
        const { key, region } = mapping;
        const src = this.scene.textures.get(key).source[0];
        sprite = this.scene.add.image(px, py, key);
        sprite.setCrop(region.x, region.y, region.w, region.h);
        sprite.setScale(croppedPropScale(region));
        // Origin pinned to the crop's centre (as a fraction of the full frame) so the
        // visible sprite sits on (px, py); upright markers are nudged downward so the
        // base roots to the tile, flat ones (door rugs) stay tile-centred.
        const flat = FLAT_GROUND_PROPS.has(key);
        sprite.setOrigin(
          (region.x + region.w / 2) / src.width,
          (region.y + region.h * (flat ? 0.5 : 0.85)) / src.height,
        );
        // Flat ground markers sit just above the tilemap (same rule as MapLoader's
        // FLAT_GROUND_PROPS); upright ones Y-sort with the rest of the world.
        sprite.setDepth(flat ? 0.5 + py * 0.0001 : py);
      } else {
        sprite = this.scene.add.image(px, py, mapping?.key).setOrigin(0.5, 0.8);
        sprite.setScale(0.7);
      }

      // Tint already-opened chests from persisted state
      if (cfg.type === 'chest') {
        const openedChests = store.getState().player.openedChests || [];
        if (openedChests.includes(cfg.id)) {
          sprite.setTint(0x666666);
        }
      }

      // Tint already-interacted one-time world objects from narrativeSlice
      if (WORLD_OBJECT_TYPES.has(cfg.type)) {
        const worldObjectStates = store.getState().narrative?.worldObjectStates || {};
        const objectState = worldObjectStates[cfg.id];
        const repeatable = cfg.repeatable === true || (cfg.repeatable !== false && !ONE_TIME_TYPES.has(cfg.type));
        if (!repeatable && objectState === 'used') {
          sprite.setTint(0x666666);
        }
      }

      objectSprites.push(sprite);

      // Label above the object (respects harakat setting)
      const showDiacritics = store.getState().settings?.showDiacritics ?? true;
      let rawLabel;
      let useArabicFont = false;

      if (cfg.type === 'sign') {
        rawLabel = cfg.textArabic;
        useArabicFont = true;
      } else if (cfg.type === 'bookshelf') {
        rawLabel = 'Bookshelf';
      } else if (cfg.type === 'door') {
        rawLabel = cfg.labelArabic || 'Door';
        useArabicFont = !!cfg.labelArabic;
      } else if (WORLD_OBJECT_TYPES.has(cfg.type) && cfg.labelArabic) {
        rawLabel = cfg.labelArabic;
        useArabicFont = true;
      } else if (WORLD_OBJECT_TYPES.has(cfg.type)) {
        // Fallback to type name capitalized
        rawLabel = cfg.type.charAt(0).toUpperCase() + cfg.type.slice(1);
      } else {
        rawLabel = 'Chest';
      }

      const labelText = (useArabicFont && !showDiacritics) ? stripDiacritics(rawLabel) : rawLabel;
      const label = this.scene.add.text(px, py - 50, labelText, {
        fontFamily: useArabicFont ? "'Noto Naskh Arabic', serif" : "'Press Start 2P', monospace",
        fontSize: useArabicFont ? '14px' : '7px',
        color: '#e2b659',
        stroke: '#2b292c',
        strokeThickness: 3,
        align: 'center',
      }).setOrigin(0.5).setDepth(9999).setVisible(false);

      // Interaction hint (hidden by default)
      const hintText = this.scene.add.text(px, py + 30, '[SPACE]', {
        fontFamily: "'Press Start 2P', monospace",
        fontSize: '7px',
        color: '#f4fefa',
        stroke: '#2b292c',
        strokeThickness: 2,
      }).setOrigin(0.5).setVisible(false).setDepth(9999);

      const interactable = {
        ...cfg,
        sprite,
        label,
        hintText,
        worldX: px,
        worldY: py,
      };
      this.interactables.push(interactable);

      // Door glow effect: pulsing alpha for unlocked doors with interiors
      if (cfg.type === 'door') {
        if (!cfg.locked && cfg.interiorId) {
          const tween = this.scene.tweens.add({
            targets: sprite,
            alpha: { from: 0.85, to: 1.0 },
            duration: 1200,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
          });
          this.doorTweens.push(tween);
        } else if (cfg.locked) {
          sprite.setTint(0x888888);
        }
      }

      // Visual cue for new world object types: subtle pulsing alpha tween
      if (WORLD_OBJECT_TYPES.has(cfg.type)) {
        const worldObjectStates = store.getState().narrative?.worldObjectStates || {};
        const objectState = worldObjectStates[cfg.id];
        const repeatable = cfg.repeatable === true || (cfg.repeatable !== false && !ONE_TIME_TYPES.has(cfg.type));
        // Only pulse if the object is still interactive (repeatable or not yet used)
        if (repeatable || objectState !== 'used') {
          const tween = this.scene.tweens.add({
            targets: sprite,
            alpha: { from: 0.8, to: 1.0 },
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
          });
          this.objectTweens.push(tween);
        }
      }
    });
  }

  /**
   * Update interactable zones (called every frame)
   * Checks proximity and handles SPACE key for interaction
   */
  update(playerSprite, interactKey, interactCooldown, setInteractCooldown) {
    let nearInteractable = false;

    this.interactables.forEach((obj) => {
      const dist = Phaser.Math.Distance.Between(
        playerSprite.x,
        playerSprite.y,
        obj.worldX,
        obj.worldY
      );
      const inRange = dist < INTERACT_RANGE;
      obj.hintText.setVisible(inRange);
      // Reveal the object's Arabic name only when the player is nearby — keeps the
      // vocabulary-learning value without blanketing the screen in labels.
      if (obj.label) obj.label.setVisible(dist < LABEL_RANGE);

      if (
        inRange &&
        !nearInteractable &&
        Phaser.Input.Keyboard.JustDown(interactKey) &&
        !interactCooldown
      ) {
        nearInteractable = true;
        setInteractCooldown(true);
        this.scene.time.delayedCall(500, () => {
          setInteractCooldown(false);
        });
        this.handleInteractable(obj);
      }
    });
  }

  /**
   * Find the nearest interactable within `radius` world-pixels of (x, y).
   * Used by tap-to-interact (Phase 103-03). Returns null if none in range.
   */
  findNearest(x, y, radius) {
    let nearest = null;
    let nearestDist = radius;
    this.interactables.forEach((obj) => {
      const dist = Phaser.Math.Distance.Between(x, y, obj.worldX, obj.worldY);
      if (dist <= nearestDist) {
        nearest = obj;
        nearestDist = dist;
      }
    });
    return nearest;
  }

  /**
   * Interact with the nearest object within the keyboard interact range of the
   * player — the touch action-button equivalent of pressing the interact key
   * (Phase 103-03). Uses INTERACT_RANGE so it matches keyboard reach.
   */
  interactNearest(playerSprite, interactCooldown, setInteractCooldown) {
    const obj = this.findNearest(playerSprite.x, playerSprite.y, INTERACT_RANGE);
    this.activate(obj, interactCooldown, setInteractCooldown);
  }

  /**
   * Activate an interactable via the same code path as the keyboard interact key,
   * honouring the interact cooldown. Used by tap-to-interact (Phase 103-03).
   */
  activate(obj, interactCooldown, setInteractCooldown) {
    if (!obj || interactCooldown) return;
    setInteractCooldown(true);
    this.scene.time.delayedCall(500, () => setInteractCooldown(false));
    this.handleInteractable(obj);
  }

  /**
   * Handle interaction with an object (sign, chest, bookshelf, door, or world object)
   */
  handleInteractable(obj) {
    const playerState = store.getState().player;
    const openedChests = playerState.openedChests || [];
    const readBooks = playerState.readBooks || [];

    if (obj.type === 'sign') {
      EventBus.emit(EVENTS.SIGN_SHOW, {
        arabic: obj.textArabic,
        english: obj.textEnglish,
      });
      EventBus.emit(EVENTS.PLAYER_FREEZE);
    } else if (obj.type === 'bookshelf') {
      if (!readBooks.includes(obj.id)) {
        EventBus.emit(EVENTS.BOOKSHELF_INTERACT, {
          category: obj.category,
          id: obj.id,
        });
        EventBus.emit(EVENTS.PLAYER_FREEZE);
      } else {
        EventBus.emit(EVENTS.BOOKSHELF_INTERACT, {
          category: obj.category,
          id: obj.id,
          reread: true,
        });
        EventBus.emit(EVENTS.PLAYER_FREEZE);
      }
    } else if (obj.type === 'chest') {
      if (!openedChests.includes(obj.id)) {
        const amount = Math.floor(
          Math.random() * (obj.maxDirhams - obj.minDirhams + 1)
        ) + obj.minDirhams;
        EventBus.emit(EVENTS.CHEST_OPENED, { amount, id: obj.id });
        // Visual feedback: tint the chest to show it's opened
        if (obj.sprite) obj.sprite.setTint(0x666666);
      } else {
        EventBus.emit(EVENTS.CHEST_EMPTY, { id: obj.id });
      }
    } else if (obj.type === 'door') {
      let isLocked = IS_DEMO ? false : obj.locked;
      if (isLocked && obj.unlockFlag) {
        const state = store.getState();
        const flagValue = state.narrative?.storyFlags?.[obj.unlockFlag];
        if (flagValue) {
          isLocked = false;
          obj.locked = false;
          if (obj.sprite) obj.sprite.clearTint();
        }
      }
      if (isLocked) {
        EventBus.emit(EVENTS.DOOR_LOCKED, {
          message: obj.lockMessage || 'This door is locked.',
          id: obj.id,
        });
      } else if (obj.interiorId) {
        const player = this.scene.playerController?.getPlayer();
        EventBus.emit(EVENTS.DOOR_OPENED, {
          id: obj.id,
          interiorId: obj.interiorId,
          entryPosition: player ? { x: player.x, y: player.y } : null,
        });
      } else {
        EventBus.emit(EVENTS.DOOR_OPENED, { id: obj.id });
      }
    } else if (WORLD_OBJECT_TYPES.has(obj.type)) {
      this.handleWorldObject(obj);
    }
  }

  /**
   * Handle interaction with a world object (fountain, statue, painting, etc.)
   * Uses unified OBJECT_INTERACT event with behavior composition.
   */
  handleWorldObject(obj) {
    const worldObjectStates = store.getState().narrative?.worldObjectStates || {};
    const objectState = worldObjectStates[obj.id];
    const repeatable = obj.repeatable === true || (obj.repeatable !== false && !ONE_TIME_TYPES.has(obj.type));

    // Already used and non-repeatable — show "already inspected" notification
    if (!repeatable && objectState === 'used') {
      EventBus.emit(EVENTS.SFX_CLICK);
      return;
    }

    // Determine the state change to dispatch (respect config, default to 'used')
    const stateChange = (!repeatable) ? (obj.stateChange || 'used') : null;

    // Emit unified OBJECT_INTERACT event with full payload
    EventBus.emit(EVENTS.OBJECT_INTERACT, {
      id: obj.id,
      type: obj.type,
      labelArabic: obj.labelArabic || null,
      labelEnglish: obj.labelEnglish || null,
      descriptionArabic: obj.descriptionArabic || null,
      descriptionEnglish: obj.descriptionEnglish || null,
      culturalNote: obj.culturalNote || null,
      vocabWordId: obj.vocabWordId || null,
      vocabCategory: obj.vocabCategory || null,
      loot: obj.loot || null,
      stateChange,
      repeatable,
      // ENVR-01: Inscription-specific fields (rootFamily, rootWords, ink routing)
      rootFamily: obj.rootFamily || null,
      rootFamilyEnglish: obj.rootFamilyEnglish || null,
      rootWords: obj.rootWords || null,
      useInk: obj.useInk || false,
      inkFile: obj.inkFile || null,
    });
    EventBus.emit(EVENTS.PLAYER_FREEZE);

    // Visual feedback for one-time objects: tint after interaction
    if (!repeatable && obj.sprite) {
      obj.sprite.setTint(0x666666);
    }
  }

  /**
   * Destroy all interactables
   */
  destroy() {
    this.doorTweens.forEach((t) => { if (t) t.remove(); });
    this.doorTweens = [];

    this.objectTweens.forEach((t) => { if (t) t.remove(); });
    this.objectTweens = [];

    this.interactables.forEach((obj) => {
      if (obj.sprite) obj.sprite.destroy();
      if (obj.label) obj.label.destroy();
      if (obj.hintText) obj.hintText.destroy();
    });
    this.interactables = [];
  }
}
