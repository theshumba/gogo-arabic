import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FloatingWordObject } from '../FloatingWordObject.js';
import { store } from '../../../store/store.js';

const { justDown } = vi.hoisted(() => ({ justDown: vi.fn(() => false) }));

vi.mock('phaser', () => ({
  default: {
    Math: { Distance: { Between: vi.fn((x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1)) } },
    Input: { Keyboard: { KeyCodes: { SPACE: 32 }, JustDown: justDown } },
    Events: { EventEmitter: class EventEmitter { on() {} off() {} emit() {} } },
  },
}));

vi.mock('../../../store/store.js', () => ({
  store: { dispatch: vi.fn() },
}));

vi.mock('../../ui/ArabicText.js', () => ({
  createArabicText: vi.fn((_scene, x, y, text, style) => makeDisplayObject({ x, y, text, style, width: 74 })),
}));

function makeDisplayObject(initial = {}) {
  return {
    visible: true,
    width: 56,
    ...initial,
    setOrigin: vi.fn(function setOrigin() { return this; }),
    setDepth: vi.fn(function setDepth(value) { this.depth = value; return this; }),
    setVisible: vi.fn(function setVisible(value) { this.visible = value; return this; }),
    setPosition: vi.fn(function setPosition(x, y) { this.x = x; this.y = y; return this; }),
    setAlpha: vi.fn(function setAlpha(value) { this.alpha = value; return this; }),
    destroy: vi.fn(),
  };
}

function makeGraphics() {
  return {
    ...makeDisplayObject(),
    fillStyle: vi.fn(),
    fillCircle: vi.fn(),
    fillRoundedRect: vi.fn(),
    lineStyle: vi.fn(),
    strokeRoundedRect: vi.fn(),
  };
}

function makeScene() {
  const graphics = [];
  return {
    graphics,
    add: {
      graphics: vi.fn(() => {
        const item = makeGraphics();
        graphics.push(item);
        return item;
      }),
      text: vi.fn((x, y, text, style) => makeDisplayObject({ x, y, text, style })),
    },
    tweens: { add: vi.fn(() => ({ stop: vi.fn() })) },
    input: { keyboard: { addKey: vi.fn(() => ({ keyCode: 32 })) } },
    dialogueBox: { show: vi.fn() },
    particleEffects: { burst: vi.fn() },
  };
}

describe('FloatingWordObject discovery presentation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    justDown.mockReturnValue(false);
    document.documentElement.removeAttribute('style');
  });

  it('keeps the word above world sprites and shows a nearby Space prompt', () => {
    const scene = makeScene();
    const word = new FloatingWordObject(
      scene,
      300,
      240,
      { wordId: 'kitab', arabic: 'كتاب', english: 'book' },
      vi.fn(),
    );

    expect(word._arabicText.depth).toBe(9000);
    expect(word._labelBacking.depth).toBe(8999);
    expect(word._promptText.visible).toBe(false);

    word.update(310, 240);
    expect(word._promptText.visible).toBe(true);
    expect(word._promptText.text).toBe('PRESS SPACE');

    word.update(600, 240);
    expect(word._promptText.visible).toBe(false);
  });

  it('dispatches the existing rewards only once when interaction repeats', () => {
    const scene = makeScene();
    const word = new FloatingWordObject(
      scene,
      300,
      240,
      { wordId: 'kitab', arabic: 'كتاب', english: 'book' },
      vi.fn(),
    );

    word._triggerInteraction();
    word._triggerInteraction();

    expect(store.dispatch).toHaveBeenCalledTimes(2);
    expect(scene.dialogueBox.show).toHaveBeenCalledTimes(1);
    expect(scene.particleEffects.burst).toHaveBeenCalledTimes(1);
  });
});
