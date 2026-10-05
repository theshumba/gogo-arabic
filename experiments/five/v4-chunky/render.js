// Variation 4 · Chunky 3D. The same village as faceted low-poly models, drawn at a low
// resolution and enlarged with hard pixels and dithering, in late golden light. You walk freely
// rather than square by square, and the camera sits lower and turned, so buildings show their sides.
import * as THREE from '../vendor/three.module.js';
import { Kit, buildPerson, buildSpace, balloonTexture, iconMaker } from '../shared/kit3d.js';

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const POST = `
uniform sampler2D tScene; uniform vec2 low; varying vec2 vUv;
float b2(vec2 a){ a = floor(a); return fract(dot(a, vec2(.5, a.y * .75))); }
float bayer(vec2 a){ return b2(.5 * a) * .25 + b2(a) - .5; }
void main(){
  vec3 c = texture2D(tScene, vUv).rgb;
  c = pow(c, vec3(1. / 2.2));
  vec2 px = floor(vUv * low);
  float levels = 14.;
  c = floor(c * levels + .5 + bayer(px) * .5) / levels;
  float v = smoothstep(1.2, .3, length(vUv - .5));
  c *= mix(.75, 1., v);
  gl_FragColor = vec4(c, 1.);
}`;

export class ChunkyRenderer {
  constructor(mount, { title = 'Variation 4 · Chunky 3D' } = {}) {
    this.title = title;
    this.renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(1);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.canvas = this.renderer.domElement;
    this.canvas.style.imageRendering = 'pixelated';
    mount.appendChild(this.canvas);
    this.touch = matchMedia('(pointer: coarse)').matches;
    this.kit = new Kit({
      seg: 7,
      material: (vc, map) => new THREE.MeshLambertMaterial({ vertexColors: vc, map: map || null, flatShading: true }),
      outline: null,
      emissive: (c) => new THREE.MeshBasicMaterial({ color: c }),
    });
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.3, 200);
    this.post = new THREE.Scene();
    this.postCam = new THREE.Camera();
    this.postMat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: POST, uniforms: { tScene: { value: null }, low: { value: new THREE.Vector2() } } });
    this.post.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.postMat));
    this.ray = new THREE.Raycaster();
    this.balloonTex = {};
    this.icons = iconMaker(this.kit);
    this.yaw = -0.42;
    addEventListener('resize', () => this.resize());
  }
  async load() { this.resize(); }
  resize() {
    const w = innerWidth, h = innerHeight;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    const lh = 240, lw = Math.round(lh * w / h);
    this.target?.dispose();
    this.target = new THREE.WebGLRenderTarget(lw, lh, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });
    this.postMat.uniforms.tScene.value = this.target.texture;
    this.postMat.uniforms.low.value.set(lw, lh);
  }
  setSpace(sp, game) {
    this.sp = sp; this.game = game;
    const scene = this.scene = new THREE.Scene();
    const inside = sp.interior;
    scene.background = new THREE.Color(inside ? '#140d14' : '#e9a86a');
    scene.fog = inside ? null : new THREE.Fog('#e9a86a', 18, 42);
    const built = buildSpace(this.kit, sp, { soft: false, px: 8 });
    scene.add(built.root);
    this.anim = built.anim;
    scene.add(new THREE.HemisphereLight(inside ? '#ffd6a8' : '#ffd7a0', inside ? '#3a2430' : '#6a5a9a', inside ? 1.3 : 1.25));
    const sun = new THREE.DirectionalLight(inside ? '#ffcf96' : '#ffb26a', inside ? 0.8 : 2.6);
    sun.position.set(sp.w / 2 + 16, inside ? 14 : 7, sp.h / 2 + 6);
    sun.target.position.set(sp.w / 2, 0, sp.h / 2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    const r = Math.max(sp.w, sp.h) * 0.85 + 4;
    Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 80 });
    sun.shadow.bias = -0.001; sun.shadow.normalBias = 0.04;
    scene.add(sun, sun.target);
    for (const l of built.lights) {
      if (l.window) continue;
      const p = new THREE.PointLight(l.color, l.i * (inside ? 2.2 : 1.6), l.d * 1.2, 1.4);
      p.position.set(l.x, l.y, l.z); scene.add(p);
    }
    this.people = new Map();
    for (const n of [...game.npcs, game.player]) {
      const person = buildPerson(this.kit, n.look);
      person.root.scale.setScalar(1.2); person.height *= 1.2;
      const bal = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, transparent: true }));
      bal.scale.set(0.7, 0.7, 1); bal.renderOrder = 10; bal.visible = false;
      scene.add(person.root, bal);
      this.people.set(n, { person, bal });
    }
    this.look = null;
  }
  balloon(kind) { return (this.balloonTex[kind] ||= balloonTexture(kind, 'chunky')); }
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
      if (k) { bal.material.map = this.balloon(k); bal.position.set(n.fx + 0.5, person.height + 0.5, n.fy + 0.5); }
    }
    const inside = sp.interior;
    const fx = p.fx + 0.5, fz = p.fy + 0.5;
    const target = inside ? new THREE.Vector3(sp.w / 2, 0.5, (sp.h + 2) / 2 + 0.4) : new THREE.Vector3(fx, 0.6, fz + (game.ui.active ? 0.8 : 0));
    this.look ||= target.clone();
    this.look.lerp(target, 1 - Math.exp(-dt * 4));
    const yaw = inside ? -0.18 : this.yaw, pitch = inside ? 0.8 : 0.6;
    const dist = inside ? 14 + Math.max(0, 1.5 - this.camera.aspect) * 9 : 12 + Math.max(0, 1.4 - this.camera.aspect) * 5;
    this.camera.position.set(this.look.x + Math.sin(yaw) * Math.cos(pitch) * dist, this.look.y + Math.sin(pitch) * dist, this.look.z + Math.cos(yaw) * Math.cos(pitch) * dist);
    this.camera.lookAt(this.look);
    this.renderer.setRenderTarget(this.target);
    this.renderer.render(this.scene, this.camera);
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.post, this.postCam);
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
