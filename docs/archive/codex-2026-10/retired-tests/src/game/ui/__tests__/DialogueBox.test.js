import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DialogueBox } from '../DialogueBox.js';
import { EventBus } from '../../../utils/eventBus.js';
import { EVENTS } from '../../../utils/eventBusTypes.js';

vi.mock('../../../utils/eventBus.js', () => ({
  EventBus: { emit: vi.fn() },
}));

vi.mock('../ArabicText.js', () => ({
  prepareArabicText: vi.fn(() => 'formed-one formed-two'),
}));

function makeText(x, y, text, style) {
  return {
    x,
    y,
    text,
    style: { ...style },
    visible: true,
    setText: vi.fn(function setText(value) { this.text = value; return this; }),
    setStyle: vi.fn(function setStyle(value) { this.style = { ...this.style, ...value }; return this; }),
    setRTL: vi.fn(function setRTL(value) { this.rtl = value; return this; }),
    setOrigin: vi.fn(function setOrigin(xOrigin, yOrigin) { this.origin = [xOrigin, yOrigin]; return this; }),
    setPosition: vi.fn(function setPosition(nextX, nextY) { this.x = nextX; this.y = nextY; return this; }),
    setVisible: vi.fn(function setVisible(value) { this.visible = value; return this; }),
  };
}

function makeScene(width = 1024, height = 768) {
  const graphics = {
    fillStyle: vi.fn(),
    fillRect: vi.fn(),
    lineStyle: vi.fn(),
    strokeRect: vi.fn(),
  };
  const timer = { remove: vi.fn() };
  const scene = {
    cameras: { main: { width, height } },
    add: {
      container: vi.fn(() => ({
        add: vi.fn(),
        setScrollFactor: vi.fn().mockReturnThis(),
        setDepth: vi.fn().mockReturnThis(),
        setVisible: vi.fn().mockReturnThis(),
        destroy: vi.fn(),
      })),
      graphics: vi.fn(() => graphics),
      text: vi.fn((x, y, text, style) => makeText(x, y, text, style)),
    },
    time: {
      addEvent: vi.fn((config) => {
        scene.lastTimerConfig = config;
        return timer;
      }),
    },
    tweens: { add: vi.fn(() => ({ remove: vi.fn() })) },
  };
  return { scene, graphics };
}

describe('DialogueBox parchment presentation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.documentElement.removeAttribute('style');
  });

  it('uses a broad bottom panel and reads the shared parchment token', () => {
    document.documentElement.style.setProperty('--surface-parchment', '#112233');
    const { scene, graphics } = makeScene();

    const dialogue = new DialogueBox(scene);

    expect(dialogue._boxW).toBe(976);
    expect(dialogue._boxH).toBe(178);
    expect(graphics.fillStyle).toHaveBeenCalledWith(0x112233, 0.98);
    expect(dialogue.bodyText.style.color).toBe('#2c1815');
  });

  it('renders Arabic in Noto Naskh and reveals complete shaped words', () => {
    const { scene } = makeScene();
    const dialogue = new DialogueBox(scene);

    dialogue.show('Guide Amira', ['مرحبا بك']);

    expect(dialogue.bodyText.style.fontFamily).toContain('Noto Naskh Arabic');
    expect(dialogue.bodyText.style.fontSize).toBe('28px');
    expect(dialogue.bodyText.setRTL).toHaveBeenCalledWith(true);
    expect(EventBus.emit).toHaveBeenCalledWith('dialogue:native-visible', { visible: true });
    expect(EventBus.emit).toHaveBeenCalledWith(EVENTS.PLAYER_FREEZE);

    scene.lastTimerConfig.callback();
    expect(dialogue.bodyText.text).toBe('formed-one ');
    expect(dialogue.bodyText.text).not.toContain('formed-two');

    scene.lastTimerConfig.callback();
    expect(dialogue.bodyText.text).toBe('formed-one formed-two');
    expect(dialogue.cursor.visible).toBe(true);
  });

  it('reports native dialogue as hidden when dismissed or destroyed', () => {
    const { scene } = makeScene();
    const dialogue = new DialogueBox(scene);

    dialogue.show('Guide Amira', ['Welcome']);
    dialogue.hide();
    expect(EventBus.emit).toHaveBeenCalledWith('dialogue:native-visible', { visible: false });

    EventBus.emit.mockClear();
    dialogue.destroy();
    expect(EventBus.emit).toHaveBeenCalledWith('dialogue:native-visible', { visible: false });
  });
});
