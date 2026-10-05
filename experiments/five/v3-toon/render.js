// Variation 3 · Toon 3D, in the spirit of the 3DS Pokémon games: rounded faceless characters,
// cel shading with ink outlines, a fixed tilted camera, square-by-square movement.
import * as THREE from '../vendor/three.module.js';
import { Kit, PAL, outlineMaterial, buildPerson, buildSpace, balloonTexture, iconMaker } from '../shared/kit3d.js';

export class ToonRenderer {
  constructor(mount, { title = 'Variation 3 · Toon 3D', chunky = false } = {}) {
    this.title = title;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.canvas = this.renderer.domElement;
    mount.appendChild(this.canvas);
    this.touch = matchMedia('(pointer: coarse)').matches;
    const grad = new THREE.DataTexture(new Uint8Array([120, 120, 120, 255, 190, 190, 190, 255, 255, 255, 255, 255]), 3, 1);
    grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
    this.kit = new Kit({
      seg: 14,
      material: (vc, map) => new THREE.MeshToonMaterial({ vertexColors: vc, map: map || null, gradientMap: grad }),
      outline: outlineMaterial(PAL.ink, 0.024),
      emissive: (c) => new THREE.MeshBasicMaterial({ color: c }),
    });
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.3, 200);
    this.ray = new THREE.Raycaster();
    this.balloonTex = {};
    this.icons = iconMaker(this.kit);
    addEventListener('resize', () => this.resize());
  }
  async load() { this.resize(); }
  resize() {
    this.renderer.setSize(innerWidth, innerHeight);
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
  }
  setSpace(sp, game) {
    this.sp = sp; this.game = game;
    const scene = this.scene = new THREE.Scene();
    scene.background = new THREE.Color(sp.interior ? '#1a1218' : PAL.fence);
    const built = buildSpace(this.kit, sp, { soft: true, px: 32 });
    scene.add(built.root);
    this.anim = built.anim;
    const hemi = new THREE.HemisphereLight('#fff6e6', sp.interior ? '#7a5a44' : '#c9996a', sp.interior ? 1.5 : 1.7);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight('#fff3dc', sp.interior ? 0.9 : 2.2);
    sun.position.set(sp.w / 2 - 9, 18, sp.h / 2 + 10);
    sun.target.position.set(sp.w / 2, 0, sp.h / 2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const r = Math.max(sp.w, sp.h) * 0.85 + 4;
    Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 80 });
    sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.03;
    scene.add(sun, sun.target);
    for (const l of built.lights) {
      if (l.window) continue;
      const p = new THREE.PointLight(l.color, l.i * (sp.interior ? 1.6 : 0.45), l.d, 1.6);
      p.position.set(l.x, l.y, l.z); scene.add(p);
    }
    this.people = new Map();
    for (const n of [...game.npcs, game.player]) {
      const person = buildPerson(this.kit, n.look);
      person.root.scale.setScalar(this.personScale || 1.2); person.height *= this.personScale || 1.2;
      const bal = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, transparent: true }));
      bal.scale.set(0.62, 0.62, 1); bal.renderOrder = 10; bal.visible = false;
      scene.add(person.root, bal);
      this.people.set(n, { person, bal });
    }
    this.look = null;
  }
  balloon(kind) { return (this.balloonTex[kind] ||= balloonTexture(kind)); }
  draw(dt, game) {
    this.t = (this.t || 0) + dt;
    for (const a of this.anim) a(this.t);
    const sp = this.sp, p = game.player;
    for (const [n, { person, bal }] of this.people) {
      person.root.position.set(n.fx + 0.5, 0, n.fy + 0.5);
      person.update(n, dt, this.t);
      const kind = n === p ? null : game.npcBalloon(n), item = game.items.get(n.id);
      const k = item ? 'bread' : kind;
      bal.visible = !!k;
      if (k) { bal.material.map = this.balloon(k); bal.position.set(n.fx + 0.5, person.height + 0.45 + Math.abs(Math.sin(this.t * 3)) * 0.05, n.fy + 0.5); }
    }
    const inside = sp.interior;
    const fx = p.fx + 0.5, fz = p.fy + 0.5;
    const tx = inside ? sp.w / 2 : Math.max(7, Math.min(sp.w - 7, fx));
    const tz = inside ? (sp.h + 2) / 2 + 0.3 : Math.max(4.5, Math.min(sp.h - 3.5, fz));
    const target = new THREE.Vector3(tx, 0.4, tz + (game.ui.active ? 1.1 : 0) - (inside ? 0 : 0.6));
    this.look ||= target.clone();
    this.look.lerp(target, 1 - Math.exp(-dt * 5));
    const pitch = inside ? 0.86 : 0.74;
    const dist = inside ? 15.5 + Math.max(0, 1.5 - this.camera.aspect) * 9 : 15.5 + Math.max(0, 1.4 - this.camera.aspect) * 6;
    this.camera.position.set(this.look.x, Math.sin(pitch) * dist, this.look.z + Math.cos(pitch) * dist);
    this.camera.lookAt(this.look);
    this.renderer.render(this.scene, this.camera);
  }
  screenToCell(cx, cy) {
    const r = this.canvas.getBoundingClientRect();
    this.ray.setFromCamera(new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), this.camera);
    const hit = new THREE.Vector3();
    if (!this.ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit)) return null;
    const x = Math.floor(hit.x), y = Math.floor(hit.z);
    if (x < 0 || y < 0 || x >= this.sp.w || y >= this.sp.h) return null;
    return { x, y };
  }
  icon(kind) { return this.icons(kind); }
}
