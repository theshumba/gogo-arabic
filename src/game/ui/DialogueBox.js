import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
import { prepareArabicText } from './ArabicText.js';

const THEME_FALLBACKS = {
  parchment: '#f3ddb2',
  parchmentLight: '#fff0ce',
  wood: '#4a2920',
  woodDeep: '#241310',
  ink: '#2c1815',
  gold: '#d4a843',
  goldLight: '#f0ce78',
};

function readCssToken(name, fallback) {
  if (typeof document === 'undefined' || typeof getComputedStyle !== 'function') return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

function colorNumber(value, fallback) {
  const normalized = value.startsWith('#') ? value.slice(1) : '';
  return /^[0-9a-f]{6}$/i.test(normalized) ? Number.parseInt(normalized, 16) : fallback;
}

function readTheme() {
  const css = {
    parchment: readCssToken('--surface-parchment', THEME_FALLBACKS.parchment),
    parchmentLight: readCssToken('--surface-parchment-light', THEME_FALLBACKS.parchmentLight),
    wood: readCssToken('--surface-wood', THEME_FALLBACKS.wood),
    woodDeep: readCssToken('--surface-wood-deep', THEME_FALLBACKS.woodDeep),
    ink: readCssToken('--ink-primary', THEME_FALLBACKS.ink),
    gold: readCssToken('--border-gold', THEME_FALLBACKS.gold),
    goldLight: readCssToken('--border-gold-light', THEME_FALLBACKS.goldLight),
  };

  return {
    ...css,
    parchmentNumber: colorNumber(css.parchment, 0xf3ddb2),
    parchmentLightNumber: colorNumber(css.parchmentLight, 0xfff0ce),
    woodNumber: colorNumber(css.wood, 0x4a2920),
    woodDeepNumber: colorNumber(css.woodDeep, 0x241310),
    goldNumber: colorNumber(css.gold, 0xd4a843),
  };
}

/**
 * DialogueBox — In-canvas NPC dialogue display.
 * Renders at bottom of viewport, fixed to camera.
 * Typewriter text with advance-on-input.
 *
 * Usage:
 *   const box = new DialogueBox(scene);
 *   box.show('Fatima', ['Welcome!', 'How can I help?'], () => { ... });
 *
 * Call box.advance() on SPACE/ENTER to progress through messages.
 * First press during typing skips to full text; next press advances
 * to the following message (or hides the box if it was the last one).
 */
export class DialogueBox {
  /** @param {Phaser.Scene} scene */
  constructor(scene) {
    this.scene = scene;

    // Phaser display objects
    this.container = null;
    this.bg = null;
    this.nameText = null;
    this.bodyText = null;
    this.cursor = null;
    this.theme = null;

    // Tweens / timers
    this.cursorTween = null;
    this.typeTimer = null;

    // State
    this.messages = [];
    this.currentIndex = 0;
    this.isTyping = false;
    this.isVisible = false;
    this.onComplete = null;

    // Layout cache (used for resize if needed later)
    this._boxX = 0;
    this._boxY = 0;
    this._boxW = 0;
    this._boxH = 0;

    this._create();
  }

  // ──────────────────────────────────────────────
  // Internal — build display objects once
  // ──────────────────────────────────────────────

  _create() {
    const cam = this.scene.cameras.main;
    const boxW = Math.min(Math.max(cam.width - 48, 240), 1100, cam.width - 16);
    const boxH = Math.min(178, Math.max(148, Math.round(cam.height * 0.24)));
    const boxX = (cam.width - boxW) / 2;
    const boxY = cam.height - boxH - 24;
    const theme = readTheme();
    this.theme = theme;

    // Root container — fixed to camera, above everything
    this.container = this.scene.add.container(0, 0);
    this.container.setScrollFactor(0);
    this.container.setDepth(10000);
    this.container.setVisible(false);

    // Broad parchment panel with wood and gold pixel-art framing.
    const bg = this.scene.add.graphics();
    bg.fillStyle(theme.woodDeepNumber, 0.52);
    bg.fillRect(boxX + 7, boxY + 7, boxW, boxH);
    bg.fillStyle(theme.parchmentNumber, 0.98);
    bg.fillRect(boxX, boxY, boxW, boxH);
    bg.lineStyle(6, theme.woodDeepNumber, 1);
    bg.strokeRect(boxX, boxY, boxW, boxH);
    bg.lineStyle(2, theme.goldNumber, 1);
    bg.strokeRect(boxX + 5, boxY + 5, boxW - 10, boxH - 10);

    // Speaker nameplate overlaps the top frame, matching the React dialogue.
    const namePlateW = Math.min(260, boxW * 0.42);
    bg.fillStyle(theme.woodNumber, 1);
    bg.fillRect(boxX + 20, boxY - 12, namePlateW, 30);
    bg.lineStyle(2, theme.goldNumber, 1);
    bg.strokeRect(boxX + 20, boxY - 12, namePlateW, 30);
    this.container.add(bg);
    this.bg = bg;

    this.nameText = this.scene.add.text(boxX + 34, boxY - 4, '', {
      fontFamily: "'Press Start 2P', monospace",
      fontSize: '10px',
      color: theme.parchmentLight,
    });
    this.container.add(this.nameText);

    this.bodyText = this.scene.add.text(boxX + 28, boxY + 42, '', {
      fontFamily: "'Press Start 2P', monospace",
      fontSize: '11px',
      color: theme.ink,
      wordWrap: { width: boxW - 56 },
      lineSpacing: 9,
    });
    this.container.add(this.bodyText);

    // Visible input affordance in the same dark-wood button treatment.
    this.cursor = this.scene.add.text(
      boxX + boxW - 28,
      boxY + boxH - 25,
      'SPACE  \u25bc',
      {
        fontFamily: "'Press Start 2P', monospace",
        fontSize: '8px',
        color: theme.wood,
        backgroundColor: theme.goldLight,
        padding: { x: 8, y: 5 },
      },
    );
    this.cursor.setOrigin(1, 0.5);
    this.cursor.setVisible(false);
    this.container.add(this.cursor);

    // Cache layout
    this._boxX = boxX;
    this._boxY = boxY;
    this._boxW = boxW;
    this._boxH = boxH;
  }

  // ──────────────────────────────────────────────
  // Public API
  // ──────────────────────────────────────────────

  /**
   * Show dialogue with an NPC name and an array of message strings.
   * @param {string}   npcName     Display name shown in gold
   * @param {string[]} messages    Sequential lines of dialogue
   * @param {Function} [onComplete] Called after the final message is dismissed
   */
  show(npcName, messages, onComplete) {
    if (!messages || messages.length === 0) return;

    this.messages = messages;
    this.currentIndex = 0;
    this.onComplete = onComplete || null;
    this.isVisible = true;

    this.container.setVisible(true);
    this.nameText.setText(npcName);
    EventBus.emit('dialogue:native-visible', { visible: true });

    // Freeze player movement while dialogue is open
    EventBus.emit(EVENTS.PLAYER_FREEZE);

    this._showCurrentMessage();
  }

  /**
   * Advance the dialogue. Call this from your scene's input handler
   * when SPACE or ENTER is pressed.
   *
   * @returns {boolean} true if the input was consumed (dialogue was visible)
   */
  advance() {
    if (!this.isVisible) return false;

    if (this.isTyping) {
      // Skip typewriter — show full text immediately
      this._finishTyping();
      return true;
    }

    // Move to next message (or close)
    this.currentIndex++;
    if (this.currentIndex < this.messages.length) {
      this._showCurrentMessage();
    } else {
      this.hide();
    }
    return true;
  }

  /**
   * Immediately close the dialogue box and fire callbacks.
   */
  hide() {
    this.isVisible = false;
    this.container.setVisible(false);
    EventBus.emit('dialogue:native-visible', { visible: false });

    this._clearTimers();
    this.cursor.setVisible(false);

    // Unfreeze player
    EventBus.emit(EVENTS.PLAYER_UNFREEZE);

    // Signal dialogue ended (mirrors React DIALOGUE_ENDED, useDialogue.js:166,
    // which sends { npcId }). Emitting WITHOUT that payload made intro-phase
    // listeners that destructure ({ npcId }) throw, aborting this method before
    // the onComplete callback below — which stalled the cinematic intro right
    // after the floating-word dialogue (2026-07-03). The in-canvas box has no
    // NPC id, so null keeps the contract shape.
    EventBus.emit(EVENTS.DIALOGUE_ENDED, { npcId: null });

    if (this.onComplete) {
      const cb = this.onComplete;
      this.onComplete = null;
      cb();
    }
  }

  /**
   * Clean up all display objects. Call when the scene shuts down.
   */
  destroy() {
    this._clearTimers();
    this.isVisible = false;
    EventBus.emit('dialogue:native-visible', { visible: false });
    if (this.container) {
      this.container.destroy();
      this.container = null;
    }
  }

  // ──────────────────────────────────────────────
  // Internal helpers
  // ──────────────────────────────────────────────

  /** Check if text contains Arabic Unicode characters */
  _hasArabic(text) {
    return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(text);
  }

  /** Start typewriter for the message at currentIndex */
  _showCurrentMessage() {
    const msg = this.messages[this.currentIndex];
    const isArabic = this._hasArabic(msg);

    // Switch font style based on content language
    if (isArabic) {
      this.bodyText.setStyle({
        fontFamily: "'Noto Naskh Arabic', 'Amiri', serif",
        fontSize: '28px',
        color: this.theme.ink,
        wordWrap: { width: this._boxW - 56 },
        lineSpacing: 10,
        align: 'right',
        rtl: true,
      });
      this.bodyText.setRTL(true);
      this.bodyText.setOrigin(1, 0);
      this.bodyText.setPosition(this._boxX + this._boxW - 28, this._boxY + 38);
    } else {
      this.bodyText.setStyle({
        fontFamily: "'Press Start 2P', monospace",
        fontSize: '11px',
        color: this.theme.ink,
        wordWrap: { width: this._boxW - 56 },
        lineSpacing: 9,
        align: 'left',
        rtl: false,
      });
      this.bodyText.setRTL(false);
      this.bodyText.setOrigin(0, 0);
      this.bodyText.setPosition(this._boxX + 28, this._boxY + 42);
    }

    this.bodyText.setText('');
    this.cursor.setVisible(false);
    this.isTyping = true;

    // Prepare the display text (reshape Arabic in logical order, or use as-is for English)
    const displayMsg = isArabic ? prepareArabicText(msg) : msg;

    // Arabic reveals whole already-shaped words, avoiding broken joining forms
    // during the typewriter animation. Latin dialogue retains character reveal.
    const revealUnits = isArabic
      ? (displayMsg.match(/\S+\s*/g) || [displayMsg])
      : Array.from(displayMsg);
    let unitIndex = 0;
    const speed = isArabic ? 80 : 30;

    this._clearTimers();

    this.typeTimer = this.scene.time.addEvent({
      delay: speed,
      repeat: Math.max(revealUnits.length - 1, 0),
      callback: () => {
        unitIndex++;
        this.bodyText.setText(revealUnits.slice(0, unitIndex).join(''));

        if (unitIndex >= revealUnits.length) {
          this.isTyping = false;
          this._showCursor();
        }
      },
    });
  }

  /** Skip to the end of the current message's typewriter */
  _finishTyping() {
    if (this.typeTimer) {
      this.typeTimer.remove();
      this.typeTimer = null;
    }
    const msg = this.messages[this.currentIndex];
    const displayMsg = this._hasArabic(msg) ? prepareArabicText(msg) : msg;
    this.bodyText.setText(displayMsg);
    this.isTyping = false;
    this._showCursor();
  }

  /** Show the blinking ▼ cursor */
  _showCursor() {
    this.cursor.setVisible(true);
    if (this.cursorTween) {
      this.cursorTween.remove();
    }
    this.cursorTween = this.scene.tweens.add({
      targets: this.cursor,
      alpha: { from: 1, to: 0.2 },
      duration: 500,
      yoyo: true,
      repeat: -1,
    });
  }

  /** Remove any active timers / tweens */
  _clearTimers() {
    if (this.typeTimer) {
      this.typeTimer.remove();
      this.typeTimer = null;
    }
    if (this.cursorTween) {
      this.cursorTween.remove();
      this.cursorTween = null;
    }
  }
}
