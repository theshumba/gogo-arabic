import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('phaser', () => {
  class EventEmitter {
    on() { return this; }
    off() { return this; }
    emit() { return this; }
    removeAllListeners() { return this; }
  }

  class Sprite {
    constructor(scene, x, y, texture) {
      this.scene = scene;
      this.x = x;
      this.y = y;
      this.texture = texture;
      this.active = true;
      this.visible = true;
      this.depth = 0;
      this.body = { velocity: { x: 0, y: 0 } };
      this.anims = { play: vi.fn(), stop: vi.fn() };
    }

    setImmovable() { return this; }
    setScale() { return this; }
    setSize() { return this; }
    setOffset() { return this; }
    setFrame() { return this; }
    setFlipX() { return this; }
    setVelocity(x, y) { this.body.velocity = { x, y }; return this; }
    setPosition(x, y) { this.x = x; this.y = y; return this; }
    destroy() {}
  }

  return {
    default: {
      Events: { EventEmitter },
      Physics: { Arcade: { Sprite } },
      Math: {
        Clamp: (value, min, max) => Math.max(min, Math.min(max, value)),
        Distance: { Between: () => 0 },
      },
    },
  };
});

import { NPC } from '../NPC.js';

function makeDisplayObject(x, y, text = '', style = {}) {
  return {
    x,
    y,
    text,
    style,
    visible: true,
    data: {},
    setOrigin: vi.fn(function setOrigin() { return this; }),
    setVisible: vi.fn(function setVisible(value) { this.visible = value; return this; }),
    setDepth: vi.fn(function setDepth(value) { this.depth = value; return this; }),
    setData: vi.fn(function setData(key, value) { this.data[key] = value; return this; }),
    setPosition: vi.fn(function setPosition(nextX, nextY) {
      this.x = nextX;
      this.y = nextY;
      return this;
    }),
    setText: vi.fn(function setText(value) { this.text = value; return this; }),
    setColor: vi.fn(function setColor(value) { this.style.color = value; return this; }),
    setScale: vi.fn(function setScale() { return this; }),
    setAlpha: vi.fn(function setAlpha() { return this; }),
    destroy: vi.fn(),
  };
}

function makeScene() {
  return {
    textures: {
      exists: vi.fn(() => true),
      get: vi.fn(() => ({
        getFrameNames: () => ['0'],
        frames: { 0: {} },
        source: [{ width: 128 }],
        get: () => ({ width: 128 }),
      })),
    },
    add: {
      existing: vi.fn(),
      text: vi.fn((x, y, text, style) => makeDisplayObject(x, y, text, style)),
      circle: vi.fn((x, y) => makeDisplayObject(x, y)),
    },
    physics: {
      add: { existing: vi.fn() },
      moveToObject: vi.fn(),
    },
    anims: {
      exists: vi.fn(() => false),
      create: vi.fn(),
      generateFrameNumbers: vi.fn(() => []),
    },
    time: {
      addEvent: vi.fn(() => ({ remove: vi.fn() })),
      delayedCall: vi.fn(() => ({ remove: vi.fn() })),
    },
    tweens: { add: vi.fn(() => ({ remove: vi.fn() })) },
  };
}

describe('NPC world labels', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('style');
  });

  it('uses semantic high-contrast styles and shapes the Arabic label', () => {
    document.documentElement.style.setProperty('--surface-wood-deep', '#102030');
    document.documentElement.style.setProperty('--surface-parchment-light', '#fef0d0');
    document.documentElement.style.setProperty('--border-gold-light', '#ffe080');

    const npc = new NPC(makeScene(), 100, 200, {
      id: 'guide-amira',
      key: 'test-guide',
      name: 'Guide Amira',
      nameArabic: 'المُرشِدَة أَميرَة',
    });

    expect(npc.nameLabel.style).toMatchObject({
      fontSize: '8px',
      color: '#fef0d0',
      backgroundColor: '#102030',
    });
    expect(npc.arabicNameLabel.style).toMatchObject({
      fontSize: '16px',
      color: '#ffe080',
      backgroundColor: '#102030',
    });
    expect(npc.arabicNameLabel.style.fontFamily).toContain('Noto Naskh Arabic');
    expect(npc.arabicNameLabel.data.rawArabic).toBe('المُرشِدَة أَميرَة');
    expect(npc.arabicNameLabel.text).toMatch(/[\uFE70-\uFEFF]/);
  });

  it('keeps both labels attached when the NPC moves', () => {
    const npc = new NPC(makeScene(), 100, 200, {
      id: 'guide-amira',
      key: 'test-guide',
      name: 'Guide Amira',
      nameArabic: 'المُرشِدَة أَميرَة',
    });

    npc.x = 164;
    npc.y = 280;
    npc.update();

    expect(npc.nameLabel).toMatchObject({ x: 164, y: 224 });
    expect(npc.arabicNameLabel).toMatchObject({ x: 164, y: 206 });
  });
});
