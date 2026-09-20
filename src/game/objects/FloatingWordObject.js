import Phaser from 'phaser';
import { store } from '../../store/store.js';
import { addFsrsCard } from '../../store/slices/vocabularySlice.js';
import { incrementWordsLearned } from '../../store/slices/playerSlice.js';
import { createArabicText } from '../ui/ArabicText.js';

/**
 * FloatingWordObject — Phase 47 Plan 02 (INTRO-03 / INTRO-04)
 *
 * A Phaser-native interactive word discovery object. Appears in the world
 * as a pulsing gold glow circle with an Arabic word floating above it.
 * Player walks to it (no prompt) and presses SPACE to discover the word.
 *
 * Visual composition:
 *   - Gold glow circle (Graphics, pulsing alpha 0.1–0.45 over 900ms)
 *   - Arabic word via createArabicText() (gold, depth 51)
 *   - English label below (white, 8px, depth 51)
 *   - Vertical bob tween (±8px, 1200ms Sine.easeInOut loop)
 *
 * Interaction:
 *   - Player within INTERACT_RANGE (128px) + SPACE pressed → _triggerInteraction()
 *   - Glow + word destroyed, particle burst fires, FSRS card dispatched,
 *     wordsLearned incremented, DialogueBox shows discovery message
 *   - onInteract callback fires after DialogueBox is dismissed
 */

const INTERACT_RANGE = 128; // Match InteractableManager (64 * 2)
const DISPLAY_DEPTH = 9000;

function readCssToken(name, fallback) {
  if (typeof document === 'undefined' || typeof getComputedStyle !== 'function') return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

function colorNumber(value, fallback) {
  const normalized = value.startsWith('#') ? value.slice(1) : '';
  return /^[0-9a-f]{6}$/i.test(normalized) ? Number.parseInt(normalized, 16) : fallback;
}

export class FloatingWordObject {
  /**
   * @param {Phaser.Scene} scene
   * @param {number} x - World X position
   * @param {number} y - World Y position
   * @param {{ wordId: string, arabic: string, english: string }} wordData
   * @param {Function} onInteract - Called after DialogueBox is dismissed
   */
  constructor(scene, x, y, wordData, onInteract) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    this.wordData = wordData;
    this.onInteract = onInteract;
    this._interacted = false;

    // Display objects
    this._glowGraphics = null;
    this._labelBacking = null;
    this._arabicText = null;
    this._englishText = null;
    this._promptBacking = null;
    this._promptText = null;
    this._promptVisible = false;

    // Tweens
    this._glowTween = null;
    this._bobTween = null;

    // Input
    this._interactKey = null;

    this._create();
  }

  // ============================================================
  // BUILD DISPLAY OBJECTS
  // ============================================================

  _create() {
    const wood = readCssToken('--surface-wood', '#4a2920');
    const woodDeep = readCssToken('--surface-wood-deep', '#241310');
    const parchment = readCssToken('--surface-parchment-light', '#fff0ce');
    const gold = readCssToken('--border-gold', '#d4a843');
    const goldLight = readCssToken('--border-gold-light', '#f0ce78');
    const woodNumber = colorNumber(wood, 0x4a2920);
    const woodDeepNumber = colorNumber(woodDeep, 0x241310);
    const goldNumber = colorNumber(gold, 0xd4a843);

    // 1. Glow circle (Graphics at world position, no scrollFactor override — follows camera)
    this._glowGraphics = this.scene.add.graphics();
    this._glowGraphics.fillStyle(goldNumber, 1);
    this._glowGraphics.fillCircle(0, 0, 32);
    this._glowGraphics.setPosition(this.x, this.y);
    this._glowGraphics.setAlpha(0.15);
    this._glowGraphics.setDepth(DISPLAY_DEPTH - 3);

    // 2. Pulsing glow tween (stored for cleanup)
    this._glowTween = this.scene.tweens.add({
      targets: this._glowGraphics,
      alpha: { from: 0.1, to: 0.45 },
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // 3. Arabic word text — slightly above center
    this._arabicText = createArabicText(
      this.scene,
      this.x,
      this.y - 8,
      this.wordData.arabic,
      {
        fontSize: '24px',
        color: goldLight,
        fontFamily: "'Noto Naskh Arabic', 'Amiri', serif",
        stroke: woodDeep,
        strokeThickness: 4,
      }
    );
    this._arabicText.setOrigin(0.5).setDepth(DISPLAY_DEPTH);

    // 4. English label below
    this._englishText = this.scene.add.text(
      this.x,
      this.y + 20,
      this.wordData.english,
      {
        fontFamily: "'Press Start 2P', monospace",
        fontSize: '8px',
        color: parchment,
        stroke: woodDeep,
        strokeThickness: 3,
      }
    ).setOrigin(0.5).setDepth(DISPLAY_DEPTH);

    // A compact wood plaque keeps both labels readable over bright sand and
    // busy sprites without introducing a second copy of the English word.
    const labelW = Math.max(this._arabicText.width || 0, this._englishText.width || 0, 92) + 24;
    this._labelBacking = this.scene.add.graphics();
    this._labelBacking.fillStyle(woodNumber, 0.9);
    this._labelBacking.fillRoundedRect(-labelW / 2, -34, labelW, 68, 4);
    this._labelBacking.lineStyle(2, goldNumber, 1);
    this._labelBacking.strokeRoundedRect(-labelW / 2, -34, labelW, 68, 4);
    this._labelBacking.setPosition(this.x, this.y + 3);
    this._labelBacking.setDepth(DISPLAY_DEPTH - 1);

    // Instruction appears only inside the existing interaction range.
    this._promptBacking = this.scene.add.graphics();
    this._promptBacking.fillStyle(woodDeepNumber, 0.94);
    this._promptBacking.fillRoundedRect(-72, -14, 144, 28, 3);
    this._promptBacking.lineStyle(2, goldNumber, 1);
    this._promptBacking.strokeRoundedRect(-72, -14, 144, 28, 3);
    this._promptBacking.setPosition(this.x, this.y + 58);
    this._promptBacking.setDepth(DISPLAY_DEPTH);
    this._promptBacking.setVisible(false);

    this._promptText = this.scene.add.text(this.x, this.y + 58, 'PRESS SPACE', {
      fontFamily: "'Press Start 2P', monospace",
      fontSize: '8px',
      color: parchment,
    }).setOrigin(0.5).setDepth(DISPLAY_DEPTH + 1).setVisible(false);

    // 5. Bob tween — gentle vertical float on both text objects
    this._bobTween = this.scene.tweens.add({
      targets: [this._labelBacking, this._arabicText, this._englishText],
      y: '-=8',
      duration: 1200,
      ease: 'Sine.easeInOut',
      yoyo: true,
      repeat: -1,
    });

    // 6. SPACE key reference for proximity interaction check
    this._interactKey = this.scene.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );
  }

  // ============================================================
  // PER-FRAME UPDATE (called from sequencer's scene 'update' listener)
  // ============================================================

  /**
   * Check proximity and SPACE key each frame.
   * @param {number} playerX - Player's current world X
   * @param {number} playerY - Player's current world Y
   */
  update(playerX, playerY) {
    if (this._interacted) return;

    const dist = Phaser.Math.Distance.Between(playerX, playerY, this.x, this.y);
    const inRange = dist <= INTERACT_RANGE;
    if (inRange !== this._promptVisible) {
      this._promptVisible = inRange;
      this._promptBacking.setVisible(inRange);
      this._promptText.setVisible(inRange);
    }

    if (inRange && Phaser.Input.Keyboard.JustDown(this._interactKey)) {
      this._triggerInteraction();
    }
  }

  // ============================================================
  // INTERACTION
  // ============================================================

  _triggerInteraction() {
    if (this._interacted) return;
    this._interacted = true;

    // Cache position before destroying visuals
    const wx = this.x;
    const wy = this.y;

    // 1. Destroy visuals immediately
    this.destroy();

    // 2. Particle burst at word position (gold tint, generous count)
    if (this.scene.particleEffects) {
      this.scene.particleEffects.burst(wx, wy, {
        count: 30,
        tint: 0xd4a843,
        speed: { min: 60, max: 180 },
        lifespan: 900,
      });
    }

    // 3. Dispatch FSRS card — introduces the word into spaced repetition
    store.dispatch(addFsrsCard({
      wordId: this.wordData.wordId,
      card: {
        due: new Date().toISOString(),
        stability: 0,
        difficulty: 0,
        elapsed_days: 0,
        scheduled_days: 0,
        reps: 0,
        lapses: 0,
        state: 0,
        last_review: null,
      },
      source: 'cinematic_intro',
    }));

    // 4. Increment wordsLearned counter in playerSlice
    store.dispatch(incrementWordsLearned());

    // 5. Show DialogueBox discovery message — player must press SPACE to dismiss
    //    onComplete fires the onInteract callback (Plan 47-03 hooks in here)
    const message = `${this.wordData.arabic}  —  "${this.wordData.english}"`;
    if (this.scene.dialogueBox) {
      this.scene.dialogueBox.show(
        'Word Found',
        [message, 'This word is now in your memory.'],
        () => {
          // 6. Fire callback — Plan 47-03 assigns sequencer._onWordLearned here
          if (this.onInteract) this.onInteract();
        }
      );
    } else {
      // Fallback: no DialogueBox — fire callback immediately
      if (this.onInteract) this.onInteract();
    }
  }

  // ============================================================
  // CLEANUP
  // ============================================================

  destroy() {
    if (this._glowTween) {
      this._glowTween.stop();
      this._glowTween = null;
    }
    if (this._bobTween) {
      this._bobTween.stop();
      this._bobTween = null;
    }
    if (this._glowGraphics) {
      this._glowGraphics.destroy();
      this._glowGraphics = null;
    }
    if (this._labelBacking) {
      this._labelBacking.destroy();
      this._labelBacking = null;
    }
    if (this._arabicText) {
      this._arabicText.destroy();
      this._arabicText = null;
    }
    if (this._englishText) {
      this._englishText.destroy();
      this._englishText = null;
    }
    if (this._promptBacking) {
      this._promptBacking.destroy();
      this._promptBacking = null;
    }
    if (this._promptText) {
      this._promptText.destroy();
      this._promptText = null;
    }
  }
}
