import Phaser from 'phaser';
import { NPC_KEY_MAP } from '../../data/spriteKeyMap.js';
import { createArabicText } from '../ui/ArabicText.js';

const LABEL_THEME_FALLBACKS = {
  woodDeep: '#241310',
  parchmentLight: '#fff0ce',
  goldLight: '#f0ce78',
};

function readCssToken(name, fallback) {
  if (typeof document === 'undefined' || typeof getComputedStyle !== 'function') return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

function readLabelTheme() {
  return {
    woodDeep: readCssToken('--surface-wood-deep', LABEL_THEME_FALLBACKS.woodDeep),
    parchmentLight: readCssToken('--surface-parchment-light', LABEL_THEME_FALLBACKS.parchmentLight),
    goldLight: readCssToken('--border-gold-light', LABEL_THEME_FALLBACKS.goldLight),
  };
}

/**
 * NPC sprite supporting both legacy 128x128 spritesheets (4×4 grid)
 * and Kenmi 16x16 spritesheets (12 cols × 20 rows).
 *
 * Kenmi layout (12 cols per row):
 *   Row 0 (frames 0-11): Walk down
 *   Row 1 (frames 12-23): Walk up
 *   Row 2 (frames 24-35): Walk left
 *   Row 3 (frames 36-47): Walk right
 *   We use 3 frames per direction for a conservative walk cycle.
 *
 * Movement patterns (added in Phase 33):
 *   - static: default, setImmovable(true), no movement
 *   - wander: random movement within radius of spawn, setImmovable(false)
 *   - patrol: directional step-based movement loop, setImmovable(false)
 */
export class NPC extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, { id, key, name, nameArabic }) {
    // Check if this NPC key has a Kenmi mapping and the texture is loaded
    const kenmiKey = NPC_KEY_MAP[key];
    const useKenmi = kenmiKey && scene.textures.exists(kenmiKey);

    // Resolve texture: prefer Kenmi → original key → fallback 'player'
    let textureKey;
    if (useKenmi) {
      textureKey = kenmiKey;
    } else {
      textureKey = scene.textures.exists(key) ? key : 'player';
    }

    super(scene, x, y, textureKey, 0);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setImmovable(true);
    this._useKenmi = useKenmi;

    if (useKenmi) {
      // Sheets vary in native frame size: Kenmi sprites are 16px, faceless NPC sheets are
      // 128px. The old code hardcoded scale 4× (correct only for 16px → 64px on screen),
      // which blew the 128px faceless NPCs up to 512px and clipped them off-screen.
      // Derive scale from the real frame width so every sheet lands at ~64px on screen,
      // and scale the feet-centred physics body by the same frame-size factor.
      const _f0w = scene.textures.get(textureKey)?.get?.(0)?.width || 16;
      const TARGET_DISPLAY = 64; // on-screen px — matches the original 16px × 4 sizing
      const _k = _f0w / 16; // frame-size factor vs the 16px Kenmi baseline
      this.setScale(TARGET_DISPLAY / _f0w);
      // Physics body: ~20×16 on screen at feet, expressed in unscaled frame coords.
      this.setSize(5 * _k, 4 * _k);
      this.setOffset(5.5 * _k, 12 * _k);
    } else {
      // Legacy 128x128 hitbox
      this.setSize(40, 30);
      this.setOffset(44, 90);
    }

    this.npcId = id;
    this.npcName = name;
    this.npcNameArabic = nameArabic || '';
    this._labelTheme = readLabelTheme();

    // Count available frames in the texture
    const texture = scene.textures.get(textureKey);
    const frameCount = texture?.getFrameNames?.()?.length || Object.keys(texture?.frames || {}).length;

    // Animation key names (scoped per NPC id)
    const idleKey = `${id}-idle`;
    const blinkKey = `${id}-blink`;

    if (useKenmi) {
      // --- Kenmi animation setup (12 cols × 20 rows) ---
      // Walk: 3 frames per direction for conservative cycle
      const walkDown = `${id}-walk-down`;
      const walkUp = `${id}-walk-up`;
      const walkLeft = `${id}-walk-left`;
      const walkRight = `${id}-walk-right`;

      // Geometry-aware row mapping. Different NPC sheets ship different grids:
      //   - 12-col Kenmi sheets   → rows at frame 0 / 12 / 24 / 36 (down/up/left/right)
      //   - 4-col faceless sheets → only 16 frames (front/back poses, no side art)
      // Hardcoding 24/36 threw "Frame N not found in texture" on the smaller sheets and
      // rendered a garbled sprite. Instead derive columns from the actual texture and take
      // the first 3 frames of each direction's row, clamped to what really exists. On a
      // 12-col sheet this yields the original 0/12/24/36 indices, so Kenmi NPCs are
      // unchanged; on a 4-col sheet it yields 0/4/8/12 — every frame valid.
      const _src = texture?.source?.[0];
      const _frame0 = texture?.get?.(0);
      const _cols = Math.max(
        1,
        _src && _frame0?.width ? Math.round(_src.width / _frame0.width) : 12,
      );
      const _rows = Math.max(1, Math.floor(frameCount / _cols));
      // First up to 3 frames of row `r`, dropping any index past the real frame count.
      const rowFrames = (r) => {
        const start = r * _cols;
        const out = [];
        for (let i = 0; i < Math.min(3, _cols); i++) {
          const f = start + i;
          if (f < frameCount) out.push(f);
        }
        return out.length ? out : [0];
      };
      // Clamp each direction to an existing row. Sheets without dedicated side-view rows
      // fall back to the front/back rows rather than referencing a non-existent row.
      const downFrames = rowFrames(0);
      const upFrames = rowFrames(_rows > 1 ? 1 : 0);
      const leftFrames = rowFrames(_rows > 2 ? 2 : 0);
      const rightFrames = rowFrames(_rows > 3 ? 3 : _rows > 2 ? 2 : 0);

      if (!scene.anims.exists(walkDown)) {
        scene.anims.create({
          key: walkDown,
          frames: scene.anims.generateFrameNumbers(textureKey, { frames: downFrames }),
          frameRate: 8,
          repeat: -1,
        });
      }
      if (!scene.anims.exists(walkUp)) {
        scene.anims.create({
          key: walkUp,
          frames: scene.anims.generateFrameNumbers(textureKey, { frames: upFrames }),
          frameRate: 8,
          repeat: -1,
        });
      }
      if (!scene.anims.exists(walkLeft)) {
        scene.anims.create({
          key: walkLeft,
          frames: scene.anims.generateFrameNumbers(textureKey, { frames: leftFrames }),
          frameRate: 8,
          repeat: -1,
        });
      }
      if (!scene.anims.exists(walkRight)) {
        scene.anims.create({
          key: walkRight,
          frames: scene.anims.generateFrameNumbers(textureKey, { frames: rightFrames }),
          frameRate: 8,
          repeat: -1,
        });
      }
      this._hasWalkAnims = true;

      // Idle: gentle 2-frame cycle from walk-down row
      if (!scene.anims.exists(idleKey)) {
        scene.anims.create({
          key: idleKey,
          frames: scene.anims.generateFrameNumbers(textureKey, { frames: [0, 1] }),
          frameRate: 4,
          repeat: 0,
        });
      }
      // Blink: reuse frame 0 + frame 2 for subtle variation
      if (!scene.anims.exists(blinkKey)) {
        scene.anims.create({
          key: blinkKey,
          frames: scene.anims.generateFrameNumbers(textureKey, { frames: [0, 2] }),
          frameRate: 6,
          repeat: 0,
        });
      }

      // --- Hijab overlay for female NPCs (CHAR-03) — REMOVED ---
      // The procedural rounded-rect overlay was drawn for 16px Kenmi frames and
      // hardcoded to 4x scale, so on the 128px faceless NPC sheets (which render
      // at 0.5x) it covered the whole head as a featureless cream slab. The
      // paper-doll head sheets (head-hijab etc.) don't align with the faceless
      // sheets' authored head positions either, so no existing asset can overlay
      // correctly. Render the artist's authored character art as-is; all
      // _hijabSprite references below stay null-guarded for a future real asset.
      this._hijabSprite = null;
    } else {
      // --- Legacy animation setup (4×4 grid, 128x128 frames) ---
      const hasEnoughFrames = frameCount >= 3;

      if (hasEnoughFrames) {
        if (!scene.anims.exists(idleKey)) {
          scene.anims.create({
            key: idleKey,
            frames: scene.anims.generateFrameNumbers(textureKey, { frames: [0, 1] }),
            frameRate: 4,
            repeat: 0,
          });
        }
        if (!scene.anims.exists(blinkKey)) {
          scene.anims.create({
            key: blinkKey,
            frames: scene.anims.generateFrameNumbers(textureKey, { frames: [0, 2] }),
            frameRate: 6,
            repeat: 0,
          });
        }
      }

      // Conditionally create walk animations if the spritesheet has 16+ frames
      // (4x4 layout: row 0=walk-down, row 1=walk-left, row 2=walk-right, row 3=walk-up)
      this._hasWalkAnims = false;
      if (frameCount >= 16) {
        const walkDown = `${id}-walk-down`;
        const walkLeft = `${id}-walk-left`;
        const walkRight = `${id}-walk-right`;
        const walkUp = `${id}-walk-up`;

        if (!scene.anims.exists(walkDown)) {
          scene.anims.create({
            key: walkDown,
            frames: scene.anims.generateFrameNumbers(textureKey, { frames: [0, 1, 2, 3] }),
            frameRate: 8,
            repeat: -1,
          });
        }
        if (!scene.anims.exists(walkLeft)) {
          scene.anims.create({
            key: walkLeft,
            frames: scene.anims.generateFrameNumbers(textureKey, { frames: [4, 5, 6, 7] }),
            frameRate: 8,
            repeat: -1,
          });
        }
        if (!scene.anims.exists(walkRight)) {
          scene.anims.create({
            key: walkRight,
            frames: scene.anims.generateFrameNumbers(textureKey, { frames: [8, 9, 10, 11] }),
            frameRate: 8,
            repeat: -1,
          });
        }
        if (!scene.anims.exists(walkUp)) {
          scene.anims.create({
            key: walkUp,
            frames: scene.anims.generateFrameNumbers(textureKey, { frames: [12, 13, 14, 15] }),
            frameRate: 8,
            repeat: -1,
          });
        }
        this._hasWalkAnims = true;
      }
    }

    // Ensure _hijabSprite is always defined (set in Kenmi block only; null for legacy NPCs)
    if (this._hijabSprite === undefined) this._hijabSprite = null;

    // Store idle key for use in _playIdleAnim
    this._idleKey = idleKey;

    // Movement state (Phase 33)
    this._wanderTimer = null;
    this._wanderTarget = null;
    this._spawnX = x;
    this._spawnY = y;
    this._wanderRadius = 96;
    this._patrolTimer = null;
    this._patrolPath = null;
    this._patrolDurations = null;
    this._patrolIndex = 0;

    // Start on standing frame
    this.setFrame(0);

    // Timer-based idle cycle: randomly play shift or blink every 2-4s
    this.idleTimer = scene.time.addEvent({
      delay: 2000 + Math.random() * 2000,
      loop: true,
      callback: () => {
        if (!this.active) return;
        const anim = Math.random() < 0.5 ? idleKey : blinkKey;
        // Guard: only play if animation exists (texture may have failed to load)
        if (scene.anims.exists(anim)) {
          this.anims.play(anim);
        }
      },
    });

    // Interaction prompt — bouncing gold arrow (Phase 42 visual overhaul)
    this.hintText = scene.add.text(x, y - 40, '\u25BC', {
      fontFamily: "'Press Start 2P', monospace",
      fontSize: '12px',
      color: this._labelTheme.goldLight,
      stroke: this._labelTheme.woodDeep,
      strokeThickness: 3,
    }).setOrigin(0.5).setVisible(false).setDepth(10001);
    this._hintTween = null;

    // Add name label above NPC
    this.nameLabel = scene.add.text(x, y - 56, name, {
      fontFamily: "'Press Start 2P', monospace",
      fontSize: '8px',
      color: this._labelTheme.parchmentLight,
      backgroundColor: this._labelTheme.woodDeep,
      padding: { x: 6, y: 4 },
    }).setOrigin(0.5).setVisible(true).setDepth(9999);

    // Arabic name label above English label (Phase 42 — replaces DOM overlay)
    if (nameArabic) {
      this.arabicNameLabel = createArabicText(
        scene, x, y - 74, nameArabic,
        {
          fontFamily: "'Noto Naskh Arabic', 'Amiri', serif",
          fontSize: '16px',
          color: this._labelTheme.goldLight,
          backgroundColor: this._labelTheme.woodDeep,
          padding: { x: 6, y: 2 },
          stroke: this._labelTheme.woodDeep,
          strokeThickness: 2,
        }
      );
      this.arabicNameLabel.setDepth(9999);
    } else {
      this.arabicNameLabel = null;
    }

    // Quest marker (! or ?) above NPC head
    this.questMarker = scene.add.text(x, y - 96, '', {
      fontFamily: "'Press Start 2P'",
      fontSize: '14px',
      color: '#FFD700',
      stroke: '#000000',
      strokeThickness: 3,
    }).setOrigin(0.5).setVisible(false).setDepth(10000);

    // Onboarding highlight elements
    this.onboardingArrow = scene.add.text(x, y - 112, '\u25BC', {
      fontFamily: "'Press Start 2P'",
      fontSize: '16px',
      color: '#FFD700',
      stroke: '#000000',
      strokeThickness: 3,
    }).setOrigin(0.5).setVisible(false).setDepth(10001);

    this.onboardingGlow = scene.add.circle(x, y + 10, 50, 0xFFD700, 0.3)
      .setVisible(false)
      .setDepth(5);

    this._onboardingVisible = false;
    this._arrowTween = null;
    this._glowTween = null;
  }

  /**
   * Override setFlipX to keep hijab overlay in sync (Phase 41, CHAR-03).
   */
  setFlipX(value) {
    super.setFlipX(value);
    if (this._hijabSprite) {
      this._hijabSprite.setFlipX(value);
    }
    return this;
  }

  setInteractionHint(visible) {
    // Update positions to track NPC movement
    this.hintText.setPosition(this.x, this.y - 40);
    this.nameLabel.setPosition(this.x, this.y - 56);
    if (this.arabicNameLabel) {
      this.arabicNameLabel.setPosition(this.x, this.y - 74);
    }
    this.questMarker.setPosition(this.x, this.y - 96);
    this.onboardingArrow.setPosition(this.x, this.y - 112);
    this.onboardingGlow.setPosition(this.x, this.y + 10);
    if (this._hijabSprite) {
      this._hijabSprite.setPosition(this.x, this.y);
      this._hijabSprite.setDepth(this.depth + 1);
    }

    const wasVisible = this.hintText.visible;
    this.hintText.setVisible(visible);

    // Start bounce tween when prompt appears, stop when it hides
    if (visible && !wasVisible && this.scene) {
      if (this._hintTween) {
        this._hintTween.remove();
      }
      this._hintTween = this.scene.tweens.add({
        targets: this.hintText,
        y: this.y - 48,
        duration: 600,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    } else if (!visible && wasVisible) {
      if (this._hintTween) {
        this._hintTween.remove();
        this._hintTween = null;
      }
    }
  }

  setQuestMarker(type) {
    if (type === 'exclamation') {
      this.questMarker.setText('!').setColor('#FFD700').setVisible(true);
    } else if (type === 'question') {
      this.questMarker.setText('?').setColor('#00FF00').setVisible(true);
    } else {
      this.questMarker.setVisible(false);
    }
  }

  setOnboardingHighlight(visible) {
    if (this._onboardingVisible === visible) return;
    if (!this.scene) return;
    this._onboardingVisible = visible;

    // Kill existing tweens first
    if (this._arrowTween) {
      this._arrowTween.remove();
      this._arrowTween = null;
    }
    if (this._glowTween) {
      this._glowTween.remove();
      this._glowTween = null;
    }

    this.onboardingArrow.setVisible(visible);
    this.onboardingGlow.setVisible(visible);

    if (visible) {
      this._arrowTween = this.scene.tweens.add({
        targets: this.onboardingArrow,
        y: this.y - 122,
        duration: 600,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
      this._glowTween = this.scene.tweens.add({
        targets: this.onboardingGlow,
        scaleX: 1.4,
        scaleY: 1.4,
        alpha: 0.15,
        duration: 1000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    } else {
      // Reset to initial state
      this.onboardingArrow.setPosition(this.x, this.y - 112);
      this.onboardingGlow.setScale(1).setAlpha(0.3);
    }
  }

  // ---------------------------------------------------------------------------
  // Movement pattern methods (Phase 33: Living World)
  // ---------------------------------------------------------------------------

  /**
   * Play directional walk animation based on current velocity.
   * No-op if spritesheet doesn't have walk anim frames.
   */
  _playDirectionalWalkAnim() {
    if (!this._hasWalkAnims) return;
    const vx = this.body.velocity.x;
    const vy = this.body.velocity.y;
    const id = this.npcId;
    if (Math.abs(vx) > Math.abs(vy)) {
      this.anims.play(vx < 0 ? `${id}-walk-left` : `${id}-walk-right`, true);
    } else {
      this.anims.play(vy < 0 ? `${id}-walk-up` : `${id}-walk-down`, true);
    }
  }

  /**
   * Stop movement and return to idle frame/animation.
   */
  _playIdleAnim() {
    this.setVelocity(0, 0);
    if (this._idleKey && this.scene?.anims?.exists(this._idleKey)) {
      this.anims.play(this._idleKey);
    } else {
      this.setFrame(0);
      this.anims.stop();
    }
  }

  /**
   * Start wander behavior: NPC moves to random targets near spawn every 3-7s.
   * MUST call setImmovable(false) — default is true and blocks physics movement.
   */
  startWander(radius) {
    this.setImmovable(false);
    this._spawnX = this.x;
    this._spawnY = this.y;
    this._wanderRadius = radius || 96;

    this._wanderTimer = this.scene.time.addEvent({
      delay: 3000 + Math.random() * 4000,
      loop: true,
      callback: () => {
        if (!this.active) return;

        // Pick random target within radius of spawn
        const angle = Math.random() * Math.PI * 2;
        const dist = 32 + Math.random() * this._wanderRadius;
        let tx = this._spawnX + Math.cos(angle) * dist;
        let ty = this._spawnY + Math.sin(angle) * dist;

        // Clamp to map bounds
        const mapW = this.scene.currentMapW || 2048;
        const mapH = this.scene.currentMapH || 2048;
        tx = Phaser.Math.Clamp(tx, 32, mapW - 32);
        ty = Phaser.Math.Clamp(ty, 32, mapH - 32);

        this.scene.physics.moveToObject(this, { x: tx, y: ty }, 40);
        this._playDirectionalWalkAnim();
        this._wanderTarget = { x: tx, y: ty };
      },
    });
  }

  /**
   * Start patrol behavior: NPC steps through directional path in a loop.
   * @param {string[]} path - Array of direction strings: 'right'|'left'|'up'|'down'|'stand'
   * @param {number[]} durations - Duration in ms for each step (same length as path)
   */
  startPatrol(path, durations) {
    this.setImmovable(false);
    this._patrolPath = path;
    this._patrolDurations = durations;
    this._patrolIndex = 0;
    this._advancePatrol();
  }

  /**
   * Execute current patrol step then schedule the next one.
   */
  _advancePatrol() {
    if (!this._patrolPath || !this._patrolPath.length) return;

    const step = this._patrolPath[this._patrolIndex];
    const dur = this._patrolDurations?.[this._patrolIndex] || 2000;

    const dirMap = {
      right: { vx: 40, vy: 0 },
      left: { vx: -40, vy: 0 },
      up: { vx: 0, vy: -40 },
      down: { vx: 0, vy: 40 },
      stand: { vx: 0, vy: 0 },
    };

    const { vx, vy } = dirMap[step] || { vx: 0, vy: 0 };
    this.setVelocity(vx, vy);

    if (step !== 'stand') {
      this._playDirectionalWalkAnim();
    } else {
      this._playIdleAnim();
    }

    this._patrolTimer = this.scene.time.delayedCall(dur, () => {
      if (!this.active) return;
      this._patrolIndex = (this._patrolIndex + 1) % this._patrolPath.length;
      this._advancePatrol();
    });
  }

  /**
   * Stop all movement: zero velocity, play idle, remove timers.
   * Called when player interacts with NPC.
   */
  stopMovement() {
    this.setVelocity(0, 0);
    this._playIdleAnim();

    if (this._wanderTimer) {
      this._wanderTimer.remove();
      this._wanderTimer = null;
    }
    this._wanderTarget = null;

    if (this._patrolTimer) {
      this._patrolTimer.remove(false);
      this._patrolTimer = null;
    }
  }

  /**
   * Called every frame by the scene update loop (if wander is active).
   * Checks if NPC reached its wander target; stops velocity if so.
   */
  update() {
    // Keep the two-row name plaque attached while wander/patrol physics moves
    // the sprite. setInteractionHint also syncs these before proximity checks.
    this.nameLabel.setPosition(this.x, this.y - 56);
    if (this.arabicNameLabel) {
      this.arabicNameLabel.setPosition(this.x, this.y - 74);
    }

    // Sync hijab overlay position (Phase 41)
    if (this._hijabSprite) {
      this._hijabSprite.setPosition(this.x, this.y);
    }

    if (!this._wanderTarget) return;
    const dist = Phaser.Math.Distance.Between(
      this.x,
      this.y,
      this._wanderTarget.x,
      this._wanderTarget.y
    );
    if (dist < 8) {
      this.setVelocity(0, 0);
      if (this._hasWalkAnims) {
        this.setFrame(0);
        this.anims.stop();
      }
      this._wanderTarget = null;
    }
  }

  // ---------------------------------------------------------------------------

  destroy(fromScene) {
    // Stop idle timer
    if (this.idleTimer) this.idleTimer.remove();

    // Stop movement timers (Phase 33)
    if (this._wanderTimer) this._wanderTimer.remove();
    if (this._patrolTimer) this._patrolTimer.remove(false);

    // Stop hint bounce tween (Phase 42)
    if (this._hintTween) this._hintTween.remove();

    // Stop onboarding tweens
    if (this._arrowTween) this._arrowTween.remove();
    if (this._glowTween) this._glowTween.remove();

    // Destroy onboarding elements
    if (this.onboardingArrow) this.onboardingArrow.destroy();
    if (this.onboardingGlow) this.onboardingGlow.destroy();

    // Destroy other NPC elements
    if (this.hintText) this.hintText.destroy();
    if (this.nameLabel) this.nameLabel.destroy();
    if (this.arabicNameLabel) this.arabicNameLabel.destroy();
    if (this.questMarker) this.questMarker.destroy();

    // Destroy hijab overlay (Phase 41, CHAR-03)
    if (this._hijabSprite) {
      this._hijabSprite.destroy();
      this._hijabSprite = null;
    }

    super.destroy(fromScene);
  }
}
