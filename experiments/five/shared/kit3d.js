// Original 3D models for Palm Village, built from simple shapes in code. Used by the two 3D
// variations: each passes its own materials, so one model set can look like a toon game or a
// chunky low-poly one. One unit is one square. x east, z south, y up.
import * as THREE from '../vendor/three.module.js';
import { mergeGeometries } from '../vendor/addons/utils/BufferGeometryUtils.js';

export const PAL = {
  sand: '#ecc58d', sandShade: '#dcab72', path: '#f5dcae', fence: '#c79a5c', grass: '#8fb35a',
  plaster: '#f3dfbf', plasterShade: '#e2c39a', adobe: '#e8bb86', adobeDark: '#c99462', adobeTop: '#f2cf9c',
  wood: '#9c5f38', woodDark: '#6b3d24', woodLight: '#c98c58', trimBlue: '#3a8fc4', trimGreen: '#4f9a6a',
  leaf: '#55a24a', leafDark: '#34783a', leafLight: '#86c45c', trunk: '#9d6b42', trunkDark: '#7a4f30',
  stone: '#bfae96', stoneDark: '#9a8a74', clay: '#cf7a44', clayDark: '#a85a30', water: '#3cc4d4',
  red: '#c8443a', orange: '#f08a3a', cream: '#fff4dc', gold: '#e2b23e', camel: '#d9a46a', camelDark: '#b98450',
  bread: '#e3a456', breadDark: '#b8762f', date: '#7a3b22', ink: '#2c1815', dark: '#2a1a14', white: '#fbf6ec',
  raisin: '#4a2636', raisinLight: '#7a4356',
  rugRed: '#b8423a', rugGreen: '#3f8a5a', rugBlue: '#3a6fb0',
};
const C = (hex) => new THREE.Color(hex);
const rnd = (seed) => { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

// ------------------------------------------------------------ merging parts with vertex colours
export class Parts {
  constructor(seg = 12) { this.list = []; this.seg = seg; }
  add(geo, color, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1] } = {}) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...s));
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(m);
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    const col = C(color), n = g.attributes.position.count, arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) col.toArray(arr, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    this.list.push(g);
    return this;
  }
  box(w, h, d, color, o = {}) { return this.add(new THREE.BoxGeometry(w, h, d), color, o); }
  cyl(rt, rb, h, color, o = {}, seg = this.seg) { return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), color, o); }
  ball(r, color, o = {}, seg = this.seg) { return this.add(new THREE.SphereGeometry(r, seg, Math.max(6, seg * 0.6 | 0)), color, o); }
  cone(r, h, color, o = {}, seg = this.seg) { return this.add(new THREE.ConeGeometry(r, h, seg), color, o); }
  lathe(pts, color, o = {}, seg = this.seg) { return this.add(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), color, o); }
  torus(r, t, color, o = {}, seg = this.seg) { return this.add(new THREE.TorusGeometry(r, t, 6, seg), color, o); }
  geometry() { return this.list.length ? mergeGeometries(this.list) : null; }
}

// Outline by pushing the back faces out along their normals (the toon variation only).
export function outlineMaterial(color = PAL.ink, thickness = 0.022) {
  return new THREE.ShaderMaterial({
    uniforms: { color: { value: C(color) }, thickness: { value: thickness } },
    vertexShader: `uniform float thickness; void main(){ vec4 mv = modelViewMatrix * vec4(position + normal * thickness, 1.); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 color; void main(){ gl_FragColor = vec4(color, 1.); }`,
    side: THREE.BackSide,
  });
}

export class Kit {
  constructor({ material, outline = null, seg = 12, emissive }) {
    this.material = material;      // (vertexColors) => material
    this.outline = outline;        // material or null
    this.seg = seg;
    this.emissive = emissive || ((c) => new THREE.MeshBasicMaterial({ color: c }));
  }
  mesh(parts, { cast = true, receive = true, outline = true } = {}) {
    const g = parts.geometry();
    const grp = new THREE.Group();
    if (!g) return grp;
    const m = new THREE.Mesh(g, this.material(true));
    m.castShadow = cast; m.receiveShadow = receive;
    grp.add(m);
    if (this.outline && outline) { const o = new THREE.Mesh(g, this.outline); o.raycast = () => {}; grp.add(o); }
    return grp;
  }
  P() { return new Parts(this.seg); }

  // ---------------------------------------------------------- nature
  palm(seed = 1, height = 2.9) {
    const r = rnd(seed * 97 + 3), b = this.P();
    const lean = (r() - 0.5) * 0.5, segs = 7;
    let x = 0, y = 0, z = 0;
    for (let i = 0; i < segs; i++) {
      const h = height / segs, rad = 0.14 - i * 0.008;
      b.cyl(rad * 0.92, rad, h * 1.02, i % 2 ? PAL.trunk : PAL.trunkDark, { p: [x, y + h / 2, z], r: [0, 0, lean * 0.25 * (i / segs)] }, Math.max(6, this.seg * 0.6 | 0));
      y += h; x -= lean * 0.06 * i;
    }
    const top = [x, y, z];
    b.ball(0.2, PAL.trunkDark, { p: top });
    const n = 9;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + r() * 0.3, droop = 0.35 + r() * 0.35, len = 1.1 + r() * 0.35;
      for (let k = 0; k < 3; k++) {
        const t0 = k / 3, seg = len / 3;
        const dist = 0.12 + t0 * len, fall = -Math.pow(t0 + 0.33, 1.6) * droop;
        b.box(seg * 1.05, 0.05, 0.42 - k * 0.11, k === 1 ? PAL.leaf : (i % 2 ? PAL.leafLight : PAL.leafDark), {
          p: [top[0] + Math.cos(a) * (dist + seg / 2), top[1] + 0.08 + fall, top[2] + Math.sin(a) * (dist + seg / 2)],
          r: [0, -a, -(0.25 + t0 * droop * 1.3)],
        });
      }
    }
    for (let i = 0; i < 4; i++) b.ball(0.07, i % 2 ? PAL.orange : PAL.clay, { p: [top[0] + Math.cos(i * 1.6) * 0.15, top[1] - 0.18, top[2] + Math.sin(i * 1.6) * 0.15] }, 6);
    return this.mesh(b);
  }
  bush(seed = 1, s = 1) {
    const r = rnd(seed * 31 + 7), b = this.P();
    for (let i = 0; i < 4; i++) b.add(new THREE.IcosahedronGeometry(0.32 * s * (0.8 + r() * 0.4), 1), i % 2 ? PAL.leafDark : PAL.leaf, { p: [(r() - 0.5) * 0.6 * s, 0.25 * s + r() * 0.15, (r() - 0.5) * 0.4 * s] });
    return this.mesh(b);
  }
  rock(seed = 1, s = 1) {
    const r = rnd(seed * 13 + 5), b = this.P();
    b.add(new THREE.DodecahedronGeometry(0.36 * s, 0), PAL.stone, { p: [0, 0.18 * s, 0], s: [1, 0.62, 0.85], r: [0, r() * 3, 0] });
    b.add(new THREE.DodecahedronGeometry(0.2 * s, 0), PAL.stoneDark, { p: [0.28 * s, 0.1 * s, 0.12 * s], s: [1, 0.6, 1], r: [0, r() * 3, 0] });
    return this.mesh(b);
  }
  flowers(seed = 1) {
    const r = rnd(seed * 17 + 1), b = this.P();
    for (let i = 0; i < 6; i++) {
      const x = (r() - 0.5) * 0.7, z = (r() - 0.5) * 0.6, h = 0.18 + r() * 0.14;
      b.cyl(0.015, 0.015, h, PAL.leafDark, { p: [x, h / 2, z] }, 4);
      b.ball(0.07, i % 3 === 0 ? PAL.white : i % 3 === 1 ? PAL.gold : PAL.orange, { p: [x, h + 0.03, z] }, 6);
      b.box(0.12, 0.02, 0.05, PAL.leaf, { p: [x + 0.05, h * 0.4, z], r: [0, r() * 3, 0.4] });
    }
    return this.mesh(b, { cast: false });
  }

  // ---------------------------------------------------------- village pieces
  crenels(b, w, d, y, color, step = 0.5) {
    for (let x = -w / 2 + 0.15; x <= w / 2 - 0.1; x += step) { b.box(0.26, 0.24, 0.16, color, { p: [x, y, d / 2 - 0.08] }); b.box(0.26, 0.24, 0.16, color, { p: [x, y, -d / 2 + 0.08] }); }
    for (let z = -d / 2 + 0.4; z <= d / 2 - 0.3; z += step) { b.box(0.16, 0.24, 0.26, color, { p: [w / 2 - 0.08, y, z] }); b.box(0.16, 0.24, 0.26, color, { p: [-w / 2 + 0.08, y, z] }); }
  }
  door(b, x, z, w = 0.72, h = 1.15, color = PAL.wood) {
    b.box(w + 0.16, h + 0.08, 0.06, PAL.adobeTop, { p: [x, (h + 0.08) / 2, z + 0.01] });
    b.box(w, h - w / 2, 0.08, color, { p: [x, (h - w / 2) / 2, z + 0.03] });
    b.add(new THREE.CylinderGeometry(w / 2, w / 2, 0.08, this.seg, 1, false, 0, Math.PI), color, { p: [x, h - w / 2, z + 0.03], r: [Math.PI / 2, Math.PI / 2, 0] });
    b.box(0.05, 0.05, 0.04, PAL.gold, { p: [x + w * 0.3, h * 0.42, z + 0.09] });
    b.box(w - 0.12, 0.04, 0.02, PAL.woodDark, { p: [x, h * 0.25, z + 0.075] });
    b.box(w - 0.12, 0.04, 0.02, PAL.woodDark, { p: [x, h * 0.55, z + 0.075] });
  }
  window(b, x, y, z, w = 0.46, h = 0.5, frame = PAL.trimBlue) {
    b.box(w + 0.12, h + 0.12, 0.05, frame, { p: [x, y, z + 0.01] });
    b.box(w, h, 0.06, PAL.dark, { p: [x, y, z + 0.02] });
    b.box(w + 0.2, 0.06, 0.12, PAL.adobeTop, { p: [x, y - h / 2 - 0.06, z + 0.05] });
  }
  house(kind, o) {
    const b = this.P(), w = o.w, d = o.h;
    const cx = o.x + w / 2, cz = o.y + d / 2;
    const door = (dd) => [dd.x + 0.5 - cx, d / 2 - 0.12];
    if (kind === 'house-home') {
      const H = 2.1, bw = w - 0.2, bd = d - 0.3;
      b.box(bw, H, bd, PAL.adobe, { p: [0, H / 2, -0.03] });
      b.box(bw + 0.06, 0.12, bd + 0.06, PAL.adobeDark, { p: [0, 0.06, -0.03] });
      b.box(bw + 0.04, 0.14, bd + 0.04, PAL.trimBlue, { p: [0, H - 0.2, -0.03] });
      b.box(bw - 0.1, 0.06, bd - 0.1, PAL.adobeTop, { p: [0, H + 0.02, -0.03] });
      this.crenels(b, bw, bd, H + 0.12, PAL.adobe);
      for (let i = 0; i < 4; i++) b.box(0.12, 0.12, 0.05, PAL.trimBlue, { p: [-bw / 2 + 0.3 + i * 0.35, H - 0.45, bd / 2 - 0.02] });
      const [dx, dz] = door(o.doors[0]);
      this.door(b, dx, dz);
      this.window(b, dx + 1.5, 1.05, dz, 0.55, 0.55);
      b.cyl(0.32, 0.32, 0.5, PAL.white, { p: [0.9, H + 0.3, -0.8] });
      b.box(0.5, 0.06, 0.5, PAL.woodDark, { p: [-0.6, H + 0.06, -0.6] });
      for (let i = 0; i < 4; i++) b.box(0.4, 0.04, 0.04, PAL.wood, { p: [-0.6, H + 0.1 + i * 0.001, -0.75 + i * 0.12] });
      b.add(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 6), PAL.woodDark, { p: [bw / 2 - 0.25, H + 0.4, bd / 2 - 0.3] });
    }
    if (kind === 'house-bakery') {
      const H = 2.5, bw = w - 0.2, bd = d - 0.3;
      b.box(bw, H, bd, PAL.adobe, { p: [0, H / 2, -0.05] });
      b.box(bw + 0.06, 0.12, bd + 0.06, PAL.adobeDark, { p: [0, 0.06, -0.05] });
      b.box(bw - 0.1, 0.06, bd - 0.1, PAL.adobeTop, { p: [0, H + 0.02, -0.05] });
      this.crenels(b, bw, bd, H + 0.12, PAL.adobe);
      // upper room with arched windows
      b.box(3.2, 1.3, 2.4, PAL.adobe, { p: [1.6, H + 0.65, -1.4] });
      this.crenels(b, 3.2, 2.4, H + 1.42, PAL.adobe);
      for (let i = 0; i < 4; i++) this.window(b, 0.45 + i * 0.68, H + 0.65, -1.4 + 1.2, 0.3, 0.42, PAL.adobeDark);
      b.box(0.5, 1.0, 0.5, PAL.adobeDark, { p: [-2.6, H + 0.5, -1.6] });
      b.box(0.62, 0.1, 0.62, PAL.adobeTop, { p: [-2.6, H + 1.02, -1.6] });
      // front arcade: big double doors and a striped awning
      const fz = bd / 2 - 0.05;
      for (const dd of o.doors) {
        const [dx] = door(dd);
        if (dd.locked) this.door(b, dx, fz, 0.7, 1.15, PAL.woodDark);
        else {
          this.door(b, dx, fz, 1.15, 1.6, PAL.wood);
          b.box(0.03, 1.1, 0.02, PAL.woodDark, { p: [dx, 0.55, fz + 0.08] });
          for (let i = 0; i < 6; i++) b.box(0.27, 0.05, 1.0, i % 2 ? PAL.white : PAL.orange, { p: [dx - 0.68 + i * 0.27, 2.0, fz + 0.45], r: [0.42, 0, 0] });
          b.box(1.1, 0.42, 0.06, PAL.woodLight, { p: [dx, 2.3, fz + 0.05] });
          b.ball(0.13, PAL.bread, { p: [dx - 0.18, 2.3, fz + 0.12], s: [1.3, 0.8, 0.6] });
          b.ball(0.13, PAL.bread, { p: [dx + 0.18, 2.3, fz + 0.12], s: [1.3, 0.8, 0.6] });
        }
      }
      this.window(b, -2.4, 1.2, fz, 0.5, 0.55, PAL.adobeDark);
      // a bread shelf on the wall beside the doors
      b.box(0.95, 0.06, 0.25, PAL.woodLight, { p: [0.6, 1.0, fz + 0.12] });
      for (let i = 0; i < 4; i++) b.ball(0.1, PAL.bread, { p: [0.27 + i * 0.22, 1.08, fz + 0.12], s: [1.2, 0.7, 1] }, 8);
    }
    if (kind === 'house-neighbour') {
      const H = 3.3, bw = w - 0.3, bd = d - 0.6;
      b.box(bw, H, bd, PAL.plaster, { p: [0, H / 2, -0.05] });
      b.box(bw + 0.06, 0.12, bd + 0.06, PAL.plasterShade, { p: [0, 0.06, -0.05] });
      b.box(bw + 0.03, 0.1, bd + 0.03, PAL.trimGreen, { p: [0, 1.65, -0.05] });
      b.box(bw - 0.1, 0.06, bd - 0.1, PAL.adobeTop, { p: [0, H + 0.02, -0.05] });
      this.crenels(b, bw, bd, H + 0.12, PAL.plaster);
      const [dx, dz] = door(o.doors[0]);
      this.door(b, dx, dz, 0.7, 1.15, PAL.trimGreen);
      this.window(b, dx + 1.4, 1.0, dz, 0.5, 0.5, PAL.trimGreen);
      this.window(b, dx + 2.6, 1.0, dz, 0.5, 0.5, PAL.trimGreen);
      for (let i = 0; i < 3; i++) this.window(b, dx + 0.6 + i * 1.1, 2.5, dz, 0.42, 0.5, PAL.trimGreen);
      // laundry line on the roof
      b.cyl(0.03, 0.03, 0.8, PAL.woodDark, { p: [-1.4, H + 0.4, -1.6] }, 5);
      b.cyl(0.03, 0.03, 0.8, PAL.woodDark, { p: [1.4, H + 0.4, -1.6] }, 5);
      for (let i = 0; i < 4; i++) b.box(0.45, 0.42, 0.02, [PAL.red, PAL.cream, PAL.trimBlue, PAL.gold][i], { p: [-1.0 + i * 0.66, H + 0.55, -1.6] });
      b.cyl(0.2, 0.15, 0.3, PAL.clay, { p: [1.6, H + 0.15, 1.0] });
      b.ball(0.24, PAL.leaf, { p: [1.6, H + 0.42, 1.0] });
    }
    const g = this.mesh(b);
    g.position.set(cx, 0, cz);
    return g;
  }
  stall() {
    const b = this.P();
    b.box(2.7, 0.75, 0.75, PAL.wood, { p: [0, 0.375, 0.05] });
    b.box(2.75, 0.06, 0.8, PAL.woodLight, { p: [0, 0.77, 0.05] });
    b.box(2.6, 0.5, 0.02, PAL.red, { p: [0, 0.45, 0.43] });
    for (const x of [-1.3, 1.3]) for (const z of [-0.35, 0.4]) b.cyl(0.04, 0.04, 1.9, PAL.woodDark, { p: [x, 0.95, z] }, 6);
    for (let i = 0; i < 10; i++) b.box(0.29, 0.05, 1.25, i % 2 ? PAL.white : PAL.orange, { p: [-1.3 + i * 0.29 + 0.145, 1.92, 0.1], r: [0.25, 0, 0] });
    b.lathe([[0, 0], [0.12, 0.02], [0.16, 0.12], [0.08, 0.26], [0.09, 0.3]], PAL.clay, { p: [-0.9, 0.8, 0] });
    b.lathe([[0, 0], [0.1, 0.02], [0.13, 0.1], [0.06, 0.2], [0.07, 0.24]], PAL.trimBlue, { p: [-0.55, 0.8, 0.1] });
    for (let i = 0; i < 4; i++) b.ball(0.06, PAL.gold, { p: [0.0 + i * 0.16, 0.86, 0.15] }, 8);
    for (let i = 0; i < 3; i++) b.cyl(0.08, 0.08, 0.5, [PAL.rugRed, PAL.rugBlue, PAL.gold][i], { p: [0.85, 0.88 + i * 0.0, -0.15 + i * 0.17], r: [0, 0, Math.PI / 2] }, 8);
    return this.mesh(b);
  }
  jars() {
    const b = this.P();
    b.lathe([[0, 0], [0.16, 0.02], [0.22, 0.2], [0.12, 0.42], [0.13, 0.48]], PAL.clay, { p: [-0.15, 0, 0] });
    b.lathe([[0, 0], [0.12, 0.02], [0.17, 0.15], [0.09, 0.32], [0.1, 0.36]], PAL.clayDark, { p: [0.2, 0, 0.1] });
    return this.mesh(b);
  }
  well() {
    const b = this.P();
    b.add(new THREE.CylinderGeometry(0.62, 0.66, 0.6, this.seg * 1.5 | 0, 1, true), PAL.stone, { p: [0, 0.3, 0] });
    b.add(new THREE.CylinderGeometry(0.5, 0.5, 0.6, this.seg * 1.5 | 0, 1, true), PAL.stoneDark, { p: [0, 0.3, 0] });
    b.torus(0.57, 0.08, PAL.stoneDark, { p: [0, 0.6, 0], r: [Math.PI / 2, 0, 0] }, this.seg * 1.5 | 0);
    b.cyl(0.5, 0.5, 0.02, '#2a6f80', { p: [0, 0.35, 0] });
    for (const x of [-0.62, 0.62]) b.box(0.1, 1.5, 0.1, PAL.wood, { p: [x, 0.75, 0] });
    b.box(1.5, 0.06, 0.6, PAL.woodDark, { p: [0, 1.6, -0.22], r: [0.55, 0, 0] });
    b.box(1.5, 0.06, 0.6, PAL.wood, { p: [0, 1.6, 0.22], r: [-0.55, 0, 0] });
    b.cyl(0.04, 0.04, 1.24, PAL.woodDark, { p: [0, 1.25, 0], r: [0, 0, Math.PI / 2] }, 6);
    b.cyl(0.01, 0.01, 0.5, PAL.dark, { p: [0.1, 1.0, 0] }, 4);
    b.cyl(0.11, 0.09, 0.16, PAL.stoneDark, { p: [0.1, 0.72, 0] }, 8);
    return this.mesh(b);
  }
  camel() {
    const b = this.P(), c1 = '#e3b47e', c2 = '#c8955c';
    for (const [x, z] of [[-0.35, 0.3], [0.35, 0.3], [-0.35, -0.3], [0.35, -0.3]]) b.box(0.42, 0.12, 0.16, c2, { p: [x, 0.06, z] });
    b.ball(0.5, c1, { p: [0.05, 0.36, 0], s: [1.25, 0.62, 0.72] });
    b.ball(0.26, c1, { p: [0.12, 0.68, 0], s: [1.1, 0.95, 0.9] });
    b.box(0.62, 0.05, 0.86, PAL.red, { p: [0.1, 0.62, 0], r: [0, 0, 0.05] });
    for (let i = 0; i < 5; i++) b.ball(0.035, PAL.gold, { p: [-0.18 + i * 0.13, 0.36, 0.44] }, 5);
    b.cyl(0.11, 0.14, 0.42, c1, { p: [-0.58, 0.5, 0], r: [0, 0, 0.9] });
    b.cyl(0.09, 0.11, 0.45, c1, { p: [-0.78, 0.82, 0], r: [0, 0, 0.15] });
    b.ball(0.13, c1, { p: [-0.88, 1.05, 0], s: [1.6, 0.9, 0.85] });
    b.ball(0.08, c2, { p: [-1.06, 1.0, 0], s: [1.2, 0.9, 1] }, 8);
    for (const z of [-0.07, 0.07]) b.cone(0.035, 0.1, c2, { p: [-0.8, 1.16, z] }, 5);
    b.cyl(0.025, 0.015, 0.32, c2, { p: [0.66, 0.36, 0], r: [0, 0, 0.6] }, 5);
    return this.mesh(b);
  }
  signpost() {
    const b = this.P();
    b.cyl(0.05, 0.06, 1.2, PAL.woodDark, { p: [0, 0.6, 0] }, 6);
    b.box(0.62, 0.16, 0.05, PAL.woodLight, { p: [0.2, 1.05, 0], r: [0, 0, 0.06] });
    b.box(0.55, 0.15, 0.05, PAL.wood, { p: [-0.15, 0.8, 0.02], r: [0, 0, -0.05] });
    b.cone(0.1, 0.16, PAL.woodLight, { p: [0.56, 1.07, 0], r: [0, 0, -Math.PI / 2] }, 4);
    return this.mesh(b);
  }
  oven() {
    const b = this.P();
    b.box(1.0, 0.3, 1.0, PAL.stoneDark, { p: [0, 0.15, 0] });
    b.add(new THREE.SphereGeometry(0.5, this.seg, this.seg, 0, Math.PI * 2, 0, Math.PI / 2), '#d49a6c', { p: [0, 0.3, 0] });
    b.cyl(0.11, 0.13, 0.5, PAL.clayDark, { p: [0.2, 0.85, -0.2] });
    b.box(0.42, 0.34, 0.12, PAL.dark, { p: [0, 0.45, 0.45] });
    b.torus(0.24, 0.05, PAL.clayDark, { p: [0, 0.48, 0.46] }, this.seg);
    for (let i = 0; i < 3; i++) b.cyl(0.04, 0.04, 0.5, PAL.woodDark, { p: [0.6, 0.06 + i * 0.08, 0.3 - i * 0.02], r: [Math.PI / 2, 0, 0.1 * i] }, 5);
    const g = this.mesh(b);
    const fire = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), this.emissive('#ffb040'));
    fire.position.set(0, 0.4, 0.4); fire.scale.set(1.3, 0.8, 0.4);
    g.add(fire);
    g.userData.fire = fire;
    return g;
  }

  // ---------------------------------------------------------- inside
  bed() {
    const b = this.P();
    b.box(0.9, 0.3, 1.9, PAL.wood, { p: [0, 0.2, 0] });
    b.box(0.95, 0.75, 0.1, PAL.woodDark, { p: [0, 0.4, -0.92] });
    b.box(0.84, 0.14, 1.8, PAL.white, { p: [0, 0.4, 0] });
    b.box(0.88, 0.1, 1.15, '#2f8a92', { p: [0, 0.5, 0.3] });
    b.box(0.6, 0.12, 0.3, PAL.cream, { p: [0, 0.53, -0.62] });
    return this.mesh(b);
  }
  bookshelf() {
    const b = this.P(), cols = [PAL.red, PAL.trimBlue, PAL.gold, PAL.trimGreen, PAL.cream];
    b.box(0.9, 1.8, 0.4, PAL.wood, { p: [0, 0.9, 0] });
    for (let i = 0; i < 4; i++) {
      b.box(0.78, 0.36, 0.3, PAL.woodDark, { p: [0, 0.3 + i * 0.42, 0.06] });
      for (let k = 0; k < 6; k++) b.box(0.1, 0.26 + (k % 3) * 0.03, 0.24, cols[(i + k) % 5], { p: [-0.3 + k * 0.12, 0.27 + i * 0.42, 0.1] });
    }
    return this.mesh(b);
  }
  wardrobe() {
    const b = this.P();
    b.box(0.92, 1.25, 0.5, PAL.wood, { p: [0, 0.625, 0] });
    b.box(0.02, 1.1, 0.02, PAL.woodDark, { p: [0, 0.65, 0.26] });
    for (const x of [-0.08, 0.08]) b.ball(0.035, PAL.gold, { p: [x, 0.7, 0.27] }, 6);
    b.box(1.0, 0.06, 0.56, PAL.woodDark, { p: [0, 1.27, 0] });
    return this.mesh(b);
  }
  lamp() {
    const b = this.P();
    b.box(0.5, 0.5, 0.4, PAL.wood, { p: [0, 0.25, 0] });
    b.lathe([[0, 0], [0.09, 0], [0.1, 0.06], [0.05, 0.14], [0.03, 0.2]], PAL.gold, { p: [0, 0.5, 0] });
    const g = this.mesh(b);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), this.emissive('#ffd070'));
    flame.position.set(0, 0.76, 0); flame.scale.set(0.8, 1.4, 0.8);
    g.add(flame); g.userData.flame = flame;
    return g;
  }
  plant() {
    const b = this.P();
    b.lathe([[0, 0], [0.18, 0], [0.24, 0.35], [0.26, 0.38]], PAL.clay, {});
    for (let i = 0; i < 5; i++) b.add(new THREE.IcosahedronGeometry(0.2, 1), i % 2 ? PAL.leaf : PAL.leafDark, { p: [Math.cos(i * 1.3) * 0.12, 0.55 + (i % 3) * 0.12, Math.sin(i * 1.3) * 0.12] });
    return this.mesh(b);
  }
  table(w = 2) {
    const b = this.P();
    b.box(w - 0.15, 0.08, 0.85, PAL.woodLight, { p: [0, 0.42, 0] });
    for (const x of [-(w - 0.3) / 2, (w - 0.3) / 2]) for (const z of [-0.32, 0.32]) b.box(0.08, 0.4, 0.08, PAL.woodDark, { p: [x, 0.2, z] });
    b.box(0.5, 0.1, 0.5, PAL.rugRed, { p: [-0.4, 0.05, 0.75] });
    b.box(0.5, 0.1, 0.5, PAL.gold, { p: [0.4, 0.05, 0.75] });
    return this.mesh(b);
  }
  dates() {
    const b = this.P();
    b.lathe([[0, 0], [0.16, 0.01], [0.22, 0.1], [0.23, 0.11]], PAL.trimBlue, {});
    for (let i = 0; i < 9; i++) b.ball(0.05, PAL.date, { p: [Math.cos(i * 2.1) * 0.1 * (i % 3), 0.11 + (i % 2) * 0.03, Math.sin(i * 2.1) * 0.1 * (i % 3)], s: [1.5, 1, 1] }, 6);
    return this.mesh(b);
  }
  raisins() {
    const b = this.P();
    b.lathe([[0, 0], [0.13, 0.01], [0.18, 0.08], [0.19, 0.09]], PAL.wood, {});
    for (let i = 0; i < 16; i++) b.ball(0.032, i % 3 ? PAL.raisin : PAL.raisinLight, { p: [Math.cos(i * 2.4) * 0.11 * ((i % 4) / 3), 0.085 + (i % 3) * 0.018, Math.sin(i * 2.4) * 0.11 * ((i % 4) / 3)] }, 6);
    return this.mesh(b);
  }
  wallSign() {
    const b = this.P();
    b.box(0.62, 0.44, 0.06, PAL.woodDark, { p: [0, 0, 0] });
    b.box(0.52, 0.32, 0.02, PAL.cream, { p: [0, 0, 0.035] });
    b.box(0.34, 0.03, 0.01, PAL.ink, { p: [0, -0.01, 0.05] });
    for (const x of [-0.12, -0.04, 0.04, 0.14]) b.box(0.025, 0.06, 0.01, PAL.ink, { p: [x, 0.025, 0.05] });
    for (const [x, y] of [[0.0, 0.1], [0.04, 0.1], [0.08, -0.08], [-0.14, -0.08], [-0.1, -0.08]]) b.box(0.025, 0.025, 0.01, PAL.ink, { p: [x, y, 0.05] });
    return this.mesh(b);
  }
  dresserJars(w = 2) {
    const b = this.P();
    b.box(w - 0.2, 0.8, 0.5, PAL.wood, { p: [0, 0.4, 0] });
    for (let i = 0; i < 4; i++) b.box(0.38, 0.28, 0.02, PAL.woodDark, { p: [-0.6 + i * 0.4, 0.42, 0.26] });
    b.lathe([[0, 0], [0.14, 0.02], [0.18, 0.18], [0.09, 0.34], [0.1, 0.38]], PAL.clay, { p: [-0.45, 0.8, 0] });
    b.lathe([[0, 0], [0.1, 0.02], [0.13, 0.12], [0.06, 0.24], [0.07, 0.27]], PAL.trimBlue, { p: [0.0, 0.8, 0.05] });
    b.cyl(0.1, 0.1, 0.22, PAL.cream, { p: [0.45, 0.91, 0] });
    b.cyl(0.11, 0.11, 0.04, PAL.red, { p: [0.45, 1.03, 0] });
    return this.mesh(b);
  }
  waterjar() {
    const b = this.P();
    b.lathe([[0, 0], [0.18, 0.02], [0.3, 0.3], [0.24, 0.6], [0.13, 0.72], [0.15, 0.78]], PAL.clay, {});
    b.cyl(0.16, 0.16, 0.04, PAL.woodDark, { p: [0, 0.8, 0] });
    b.box(0.6, 0.05, 0.6, PAL.stoneDark, { p: [0, 0.02, 0] });
    return this.mesh(b);
  }
  sacks(n = 1) {
    const b = this.P();
    for (let i = 0; i < n * 2; i++) {
      const x = (i - n + 0.5) * 0.45, h = i % 2 ? 0.26 : 0.3;
      b.ball(0.26, i % 2 ? '#efe2c4' : '#e0cfa8', { p: [x, h, (i % 2) * 0.12 - 0.05], s: [1, 1.2, 0.85] });
      b.cyl(0.07, 0.11, 0.12, i % 2 ? '#d8c6a0' : '#cbb68e', { p: [x, h * 2 + 0.02, (i % 2) * 0.12 - 0.05] }, 8);
    }
    return this.mesh(b);
  }
  counter(w) {
    const b = this.P();
    b.box(w - 0.1, 0.8, 0.8, PAL.wood, { p: [0, 0.4, 0] });
    b.box(w, 0.08, 0.9, PAL.woodLight, { p: [0, 0.84, 0] });
    for (let x = -w / 2 + 0.5; x < w / 2; x += 1) b.box(0.04, 0.66, 0.02, PAL.woodDark, { p: [x, 0.38, 0.41] });
    b.box(w - 0.4, 0.04, 0.02, PAL.gold, { p: [0, 0.74, 0.41] });
    return this.mesh(b);
  }
  bread(n = 3) {
    const b = this.P();
    b.lathe([[0, 0], [0.3, 0], [0.38, 0.08], [0.4, 0.1]], PAL.woodLight, {});
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      b.ball(0.15, PAL.bread, { p: [Math.cos(a) * 0.15, 0.13, Math.sin(a) * 0.15], s: [1.2, 0.65, 1.2] });
      b.box(0.18, 0.012, 0.03, PAL.breadDark, { p: [Math.cos(a) * 0.15, 0.22, Math.sin(a) * 0.15], r: [0, a, 0] });
    }
    return this.mesh(b);
  }
  loaf() {
    const b = this.P();
    b.ball(0.16, PAL.bread, { p: [0, 0, 0], s: [1.25, 0.7, 1.25] });
    b.box(0.2, 0.015, 0.03, PAL.breadDark, { p: [0, 0.1, 0] });
    b.box(0.03, 0.015, 0.2, PAL.breadDark, { p: [0, 0.1, 0] });
    return this.mesh(b, { cast: false });
  }
  rack() {
    const b = this.P();
    for (const x of [-0.42, 0.42]) b.box(0.06, 1.7, 0.45, PAL.woodDark, { p: [x, 0.85, 0] });
    for (let i = 0; i < 4; i++) {
      b.box(0.84, 0.05, 0.45, PAL.wood, { p: [0, 0.25 + i * 0.42, 0] });
      for (let k = 0; k < 3; k++) b.ball(0.11, PAL.bread, { p: [-0.25 + k * 0.25, 0.32 + i * 0.42, 0.02], s: [1.2, 0.7, 1.1] }, 8);
    }
    return this.mesh(b);
  }
  bigOven() {
    const b = this.P();
    b.box(1.9, 0.5, 1.6, PAL.stoneDark, { p: [0, 0.25, 0] });
    b.add(new THREE.SphereGeometry(0.85, this.seg, this.seg, 0, Math.PI * 2, 0, Math.PI / 2), PAL.clay, { p: [0, 0.5, 0], s: [1, 1.05, 0.85] });
    b.cyl(0.18, 0.22, 1.4, PAL.clayDark, { p: [0.35, 1.5, -0.4] });
    b.box(0.6, 0.45, 0.2, PAL.dark, { p: [0, 0.75, 0.66] });
    b.torus(0.34, 0.06, PAL.clayDark, { p: [0, 0.8, 0.68] }, this.seg);
    b.box(0.22, 0.04, 1.2, PAL.woodLight, { p: [0.75, 0.55, 0.9], r: [0.2, 0.4, 0] });
    const g = this.mesh(b);
    const fire = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), this.emissive('#ffa030'));
    fire.position.set(0, 0.7, 0.6); fire.scale.set(1.2, 0.8, 0.5);
    g.add(fire); g.userData.fire = fire;
    return g;
  }
  stairs(down) {
    const b = this.P();
    if (down) {
      b.box(0.98, 0.04, 0.98, PAL.dark, { p: [0, 0.0, 0] });
      for (let i = 0; i < 4; i++) b.box(0.9, 0.06, 0.22, i % 2 ? PAL.wood : PAL.woodDark, { p: [0, -0.02 - i * 0.03, -0.35 + i * 0.24] });
      b.box(0.08, 0.3, 1.0, PAL.woodDark, { p: [-0.48, 0.15, 0] });
      b.box(0.08, 0.3, 1.0, PAL.woodDark, { p: [0.48, 0.15, 0] });
    } else {
      for (let i = 0; i < 5; i++) b.box(0.9, 0.18 + i * 0.18, 0.2, i % 2 ? PAL.wood : PAL.woodLight, { p: [0, (0.18 + i * 0.18) / 2, 0.4 - i * 0.2] });
      b.box(0.06, 1.2, 1.0, PAL.woodDark, { p: [0.47, 0.6, 0] });
    }
    return this.mesh(b);
  }
  doormat() {
    const b = this.P();
    b.box(1.6, 0.03, 0.55, PAL.rugRed, { p: [0, 0.015, 0] });
    b.box(1.4, 0.035, 0.12, PAL.gold, { p: [0, 0.018, 0] });
    return this.mesh(b, { cast: false, outline: false });
  }
  rug(w, h, colour) {
    const c = document.createElement('canvas'); c.width = 96; c.height = 64;
    const k = c.getContext('2d');
    const base = { red: PAL.rugRed, green: PAL.rugGreen, blue: PAL.rugBlue }[colour] || PAL.rugRed;
    k.fillStyle = base; k.fillRect(0, 0, 96, 64);
    k.strokeStyle = PAL.cream; k.lineWidth = 4; k.strokeRect(6, 6, 84, 52);
    k.strokeStyle = PAL.gold; k.lineWidth = 2; k.strokeRect(12, 12, 72, 40);
    k.fillStyle = PAL.cream; k.beginPath(); k.ellipse(48, 32, 16, 11, 0, 0, Math.PI * 2); k.fill();
    k.fillStyle = base; k.beginPath(); k.ellipse(48, 32, 9, 6, 0, 0, Math.PI * 2); k.fill();
    k.fillStyle = PAL.gold; for (const x of [22, 74]) { k.beginPath(); k.arc(x, 32, 4, 0, Math.PI * 2); k.fill(); }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92 + 0.6, 0.03, h * 0.92 + 0.3), this.material(false, tex));
    m.receiveShadow = true;
    const g = new THREE.Group(); g.add(m); m.position.y = 0.015;
    return g;
  }
  wallWindow() {
    const b = this.P();
    b.box(0.95, 1.05, 0.08, PAL.woodDark, { p: [0, 0, 0] });
    b.box(0.95 + 0.2, 0.08, 0.2, PAL.woodLight, { p: [0, -0.56, 0.06] });
    const g = this.mesh(b);
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.85), this.emissive('#bfe8ff'));
    pane.position.z = 0.05; g.add(pane);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.85, 0.02), this.material(false));
    bar.material.color = C(PAL.woodDark); bar.position.z = 0.07; g.add(bar);
    return g;
  }
}

// ------------------------------------------------------------ people
const LOOKS = {
  amal: { head: 'hijab', h: '#2f7f86', H: '#1c585f', g: '#c46a4a', G: '#8f4632', p: '#d4a843', skin: '#f6ca9f', child: true, belt: true },
  umm: { head: 'khimar', h: '#6b3f5e', H: '#4a2a41', g: '#463d4e', G: '#2e2734', skin: '#f6ca9f' },
  fatima: { head: 'shayla', h: '#d4a843', H: '#a07a28', g: '#477947', G: '#335a33', skin: '#966240' },
  tariq: { head: 'imamah', h: '#f5f0e3', H: '#cdc4b0', g: '#efe8da', G: '#6a3d2e', skin: '#e0ac7a', bisht: true },
  hassan: { head: 'shemagh', h: '#efe8da', H: '#c4b8a0', g: '#d8c7a3', G: '#aa9670', p: '#b03030', skin: '#c68c5c' },
  layla: { head: 'sport', h: '#de7c96', H: '#b05870', g: '#9678be', G: '#70569a', skin: '#e0ac7a', child: true },
  noor: { head: 'hijab', h: '#be6040', H: '#8e422a', g: '#debe8c', G: '#b69668', p: '#f5dea0', skin: '#c68c5c', pattern: true },
  jaddah: { head: 'khimar', h: '#b0aaa4', H: '#847e78', g: '#2c262c', G: '#1c181c', skin: '#c68c5c', elder: true },
};

function patternTexture(base, dot) {
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const k = c.getContext('2d'); k.fillStyle = base; k.fillRect(0, 0, 32, 32); k.fillStyle = dot;
  for (let y = 0; y < 32; y += 8) for (let x = 0; x < 32; x += 8) { k.fillRect(x, y, 4, 4); k.fillRect(x + 4, y + 4, 2, 2); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildPerson(kit, look) {
  const L = LOOKS[look];
  const seg = Math.max(8, kit.seg + 2);
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const child = L.child ? 0.82 : 1, elder = L.elder ? 0.94 : 1;
  const sh = 0.74 * child * elder;
  const parts = (fn, opts) => { const p = new Parts(seg); fn(p); return kit.mesh(p, opts); };
  // robe
  const robe = parts((p) => {
    p.lathe([[0.001, 0], [0.33, 0.02], [0.31, 0.12], [0.26, sh * 0.5], [0.23, sh * 0.8], [0.21, sh * 0.95], [0.12, sh + 0.04], [0.001, sh + 0.06]], L.g, {}, seg);
    p.lathe([[0.302, 0.0], [0.305, 0.06]], L.G, {}, seg);
    if (L.bisht) p.add(new THREE.LatheGeometry([[0.33, 0.04], [0.3, 0.2], [0.26, sh * 0.8], [0.23, sh]].map(([x, y]) => new THREE.Vector2(x, y)), seg, Math.PI * 0.2, Math.PI * 1.6), L.G, {});
    if (L.belt) p.torus(0.235, 0.03, L.p, { p: [0, sh * 0.5, 0], r: [Math.PI / 2, 0, 0] }, seg);
  });
  body.add(robe);
  // head and its covering, no face
  const hy = sh + 0.24;
  const head = new THREE.Group(); head.position.y = hy; body.add(head);
  const skin = parts((p) => p.ball(0.245, L.skin, { s: [1, 1.02, 0.98] }, seg));
  head.add(skin);
  const cover = new Parts(seg);
  // a covering with an opening only where the face is: a full cap on top, and the sides around the face
  const open = (r, cover2, colour, theta = 0.86) => {
    cover2.add(new THREE.SphereGeometry(r, seg, seg, 0, Math.PI * 2, 0, Math.PI * 0.36), colour, {});
    cover2.add(new THREE.SphereGeometry(r, seg, seg, Math.PI / 2 + 0.78, Math.PI * 2 - 1.56, Math.PI * 0.36 - 0.01, Math.PI * (theta - 0.36)), colour, {});
  };
  if (['hijab', 'khimar', 'shayla', 'sport'].includes(L.head)) {
    open(0.268, cover, L.h, L.head === 'sport' ? 0.72 : 0.92);
    if (L.head !== 'sport') cover.cone(L.head === 'khimar' ? 0.34 : 0.29, L.head === 'khimar' ? 0.46 : 0.28, L.H, { p: [0, -0.27 - (L.head === 'khimar' ? 0.11 : 0), -0.01] }, seg);
    if (L.head === 'shayla') cover.box(0.08, 0.4, 0.06, L.H, { p: [0.22, -0.26, 0.08], r: [0, 0, 0.12] });
  }
  if (L.head === 'imamah') {
    cover.ball(0.25, L.h, { p: [0, 0.07, -0.01], s: [1, 0.7, 1] }, seg);
    cover.torus(0.23, 0.065, L.h, { p: [0, 0.08, 0], r: [Math.PI / 2, 0, 0] }, seg);
    cover.torus(0.21, 0.055, L.H, { p: [0, 0.15, 0], r: [Math.PI / 2, 0, 0.1] }, seg);
    cover.box(0.08, 0.34, 0.05, L.h, { p: [0, -0.12, -0.25], r: [0.2, 0, 0] });
  }
  if (L.head === 'shemagh') {
    open(0.27, cover, L.h, 0.7);
    cover.cone(0.28, 0.42, L.h, { p: [0, -0.23, -0.06] }, seg);
    cover.torus(0.21, 0.032, PAL.dark, { p: [0, 0.15, 0], r: [Math.PI / 2, 0, 0] }, seg);
    cover.torus(0.21, 0.032, PAL.dark, { p: [0, 0.19, 0], r: [Math.PI / 2, 0, 0] }, seg);
  }
  const coverMesh = kit.mesh(cover);
  if (L.head === 'shemagh' || L.pattern) {
    const tex = patternTexture(L.h, L.p);
    coverMesh.children[0].material = kit.material(false, tex);
  }
  head.add(coverMesh);
  // arms and hands
  const arm = (side) => {
    const g = new THREE.Group(); g.position.set(side * 0.25, sh - 0.05, 0);
    const p = new Parts(seg);
    p.add(new THREE.CapsuleGeometry(0.07, 0.26, 4, seg), L.g, { p: [0, -0.18, 0] });
    p.ball(0.065, L.skin, { p: [0, -0.36, 0] }, seg);
    g.add(kit.mesh(p)); body.add(g); return g;
  };
  const armL = arm(-1), armR = arm(1);
  const foot = (side) => { const p = new Parts(seg); p.ball(0.08, PAL.dark, { s: [1, 0.6, 1.4] }, seg); const m = kit.mesh(p); m.position.set(side * 0.11, 0.04, 0.12); root.add(m); return m; };
  const footL = foot(-1), footR = foot(1);
  const loaf = kit.loaf(); loaf.visible = false; loaf.position.set(0, sh * 0.55, 0.3); body.add(loaf);
  return {
    root, height: hy + 0.3,
    update(n, dt, t) {
      const walking = n.moving || n.bump > 0;
      const ph = n.phase * Math.PI;
      const s = walking ? Math.sin(ph) : 0;
      body.position.y = walking ? Math.abs(Math.sin(ph)) * 0.05 : Math.sin(t * 2 + hy * 9) * 0.006;
      body.rotation.z = s * 0.05;
      body.rotation.x = walking ? 0.06 : 0;
      footL.position.z = 0.12 + s * 0.12; footR.position.z = 0.12 - s * 0.12;
      footL.position.y = 0.04 + Math.max(0, s) * 0.05; footR.position.y = 0.04 + Math.max(0, -s) * 0.05;
      const carrying = !!n.carrying;
      loaf.visible = carrying;
      if (carrying) { armL.rotation.x = armR.rotation.x = -1.1; armL.rotation.z = 0.3; armR.rotation.z = -0.3; }
      else { armL.rotation.x = s * 0.6; armR.rotation.x = -s * 0.6; armL.rotation.z = 0.1; armR.rotation.z = -0.1; }
      head.rotation.z = walking ? -s * 0.04 : Math.sin(t * 0.7 + hy * 5) * 0.03;
      const target = n.angle ?? 0;
      let d = target - root.rotation.y;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      root.rotation.y += d * Math.min(1, dt * 14);
    },
  };
}

// ------------------------------------------------------------ balloons as camera-facing sprites
export function balloonTexture(kind, style = 'toon') {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const k = c.getContext('2d');
  k.lineWidth = 7; k.strokeStyle = PAL.ink; k.fillStyle = '#fffaf0';
  k.beginPath(); k.ellipse(64, 54, 50, 42, 0, 0, Math.PI * 2); k.fill(); k.stroke();
  k.beginPath(); k.moveTo(52, 92); k.lineTo(60, 116); k.lineTo(76, 90); k.fill(); k.stroke();
  k.fillStyle = '#fffaf0'; k.fillRect(52, 84, 26, 10);
  k.fillStyle = kind === 'heart' ? PAL.red : PAL.ink;
  k.font = 'bold 60px system-ui, sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle';
  if (kind === 'heart') { k.beginPath(); k.moveTo(64, 78); k.bezierCurveTo(20, 50, 40, 18, 64, 40); k.bezierCurveTo(88, 18, 108, 50, 64, 78); k.fill(); }
  else if (kind === '...') { for (const x of [40, 64, 88]) { k.beginPath(); k.arc(x, 56, 7, 0, Math.PI * 2); k.fill(); } }
  else if (kind === 'bread') { k.fillStyle = PAL.bread; k.beginPath(); k.ellipse(64, 56, 30, 20, 0, 0, Math.PI * 2); k.fill(); k.strokeStyle = PAL.breadDark; k.lineWidth = 4; k.stroke(); k.beginPath(); k.moveTo(48, 50); k.lineTo(80, 50); k.moveTo(50, 60); k.lineTo(78, 60); k.stroke(); }
  else k.fillText(kind, 64, 58);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  if (style === 'chunky') { t.magFilter = THREE.NearestFilter; }
  return t;
}

// ------------------------------------------------------------ ground painting
export function paintGround(sp, { px = 32, soft = true } = {}) {
  const c = document.createElement('canvas'); c.width = sp.w * px; c.height = sp.h * px;
  const k = c.getContext('2d');
  const r = rnd(11);
  k.fillStyle = PAL.sand; k.fillRect(0, 0, c.width, c.height);
  for (let y = 0; y < sp.h; y++) for (let x = 0; x < sp.w; x++) {
    const g = sp.ground[y][x];
    if (g === 'B') { k.fillStyle = PAL.fence; k.fillRect(x * px, y * px, px, px); }
    if (!soft && g === '.' && (x + y) % 2) { k.fillStyle = 'rgba(0,0,0,.025)'; k.fillRect(x * px, y * px, px, px); }
  }
  if (soft) for (let i = 0; i < sp.w * sp.h * 1.4; i++) {
    const x = r() * c.width, y = r() * c.height, s = 4 + r() * 16;
    k.fillStyle = r() < 0.5 ? 'rgba(200,140,80,.10)' : 'rgba(255,240,210,.10)';
    k.beginPath(); k.ellipse(x, y, s * 1.6, s, 0, 0, Math.PI * 2); k.fill();
  }
  // paths with soft edges
  k.fillStyle = PAL.path;
  for (let y = 0; y < sp.h; y++) for (let x = 0; x < sp.w; x++) {
    if (sp.ground[y][x] !== '=') continue;
    if (soft) { k.beginPath(); k.roundRect(x * px - 2, y * px - 2, px + 4, px + 4, px * 0.3); k.fill(); } else k.fillRect(x * px, y * px, px, px);
  }
  if (soft) {
    k.fillStyle = 'rgba(180,120,70,.18)';
    for (let i = 0; i < sp.w * sp.h * 0.5; i++) { const x = r() * c.width, y = r() * c.height; k.fillRect(x, y, 2, 2); }
    // grass by the water
    for (let y = 0; y < sp.h; y++) for (let x = 0; x < sp.w; x++) {
      if (sp.ground[y][x] !== '.') continue;
      const nearWater = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(([dx, dy]) => sp.ground[y + dy]?.[x + dx] === '~');
      if (nearWater) { k.fillStyle = 'rgba(120,170,80,.55)'; k.beginPath(); k.ellipse(x * px + px / 2, y * px + px / 2, px * 0.7, px * 0.6, 0, 0, Math.PI * 2); k.fill(); }
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (!soft) { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; }
  return t;
}
export function paintFloor(sp, kind, { px = 32, soft = true } = {}) {
  const w = sp.w, h = sp.h - 2;
  const c = document.createElement('canvas'); c.width = w * px; c.height = h * px;
  const k = c.getContext('2d');
  if (kind === 'tile') {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      k.fillStyle = (x + y) % 2 ? '#d98e5a' : '#cf8150'; k.fillRect(x * px, y * px, px, px);
      k.strokeStyle = '#a8603a'; k.lineWidth = 2; k.strokeRect(x * px + 1, y * px + 1, px - 2, px - 2);
    }
  } else {
    for (let y = 0; y < h * 2; y++) {
      const row = y * px / 2;
      for (let x = -(y % 3) * px * 0.7; x < w * px; x += px * 2.1) {
        k.fillStyle = ['#b9784a', '#c4835a', '#ad6d42'][(y + Math.floor(x)) % 3];
        k.fillRect(x, row, px * 2.1, px / 2);
        k.fillStyle = '#8d5634'; k.fillRect(x, row, 2, px / 2);
      }
      k.fillStyle = '#8d5634'; k.fillRect(0, row, w * px, 1.5);
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  if (!soft) { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; }
  return t;
}

// ------------------------------------------------------------ placing a whole space
export function buildSpace(kit, sp, { soft = true, px = 32 } = {}) {
  const root = new THREE.Group();
  const anim = [];
  const put = (g, x, z, ry = 0) => { g.position.set(x, g.position.y, z); g.rotation.y = ry; root.add(g); return g; };
  const lights = [];
  if (sp.interior) {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(sp.w, sp.h - 2), kit.material(false, paintFloor(sp, sp.floor, { px, soft })));
    floor.rotation.x = -Math.PI / 2; floor.position.set(sp.w / 2, 0, 2 + (sp.h - 2) / 2); floor.receiveShadow = true;
    root.add(floor);
    const wb = new Parts(kit.seg);
    wb.box(sp.w + 0.4, 2.6, 0.3, PAL.plaster, { p: [sp.w / 2, 1.3, 1.85] });
    wb.box(sp.w + 0.4, 0.22, 0.34, PAL.wood, { p: [sp.w / 2, 0.11, 1.87] });
    wb.box(sp.w + 0.4, 0.1, 0.34, PAL.woodDark, { p: [sp.w / 2, 2.15, 1.87] });
    for (const x of [-0.15, sp.w + 0.15]) {
      wb.box(0.3, 2.6, sp.h - 1.7, PAL.plasterShade, { p: [x, 1.3, 2 + (sp.h - 2) / 2 - 0.15] });
      wb.box(0.34, 0.22, sp.h - 1.7, PAL.wood, { p: [x, 0.11, 2 + (sp.h - 2) / 2 - 0.15] });
    }
    wb.box(sp.w + 0.6, 0.25, 0.3, PAL.woodDark, { p: [sp.w / 2, 0.12, sp.h + 0.15] });
    root.add(kit.mesh(wb, { outline: true }));
  } else {
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(sp.w, sp.h), kit.material(false, paintGround(sp, { px, soft })));
    ground.rotation.x = -Math.PI / 2; ground.position.set(sp.w / 2, 0, sp.h / 2); ground.receiveShadow = true;
    root.add(ground);
    const skirt = new THREE.Mesh(new THREE.PlaneGeometry(sp.w + 60, sp.h + 60), kit.material(false));
    skirt.material.color = C(PAL.fence);
    skirt.rotation.x = -Math.PI / 2; skirt.position.set(sp.w / 2, -0.01, sp.h / 2); skirt.receiveShadow = true;
    root.add(skirt);
    // the palm fence: palms and bushes on every fence square, and more beyond the edge
    const r = rnd(5);
    let seed = 1;
    for (let y = -3; y < sp.h + 3; y++) for (let x = -3; x < sp.w + 3; x++) {
      const inside = x >= 0 && y >= 0 && x < sp.w && y < sp.h;
      if (inside && sp.ground[y][x] !== 'B') continue;
      if (inside && x >= 10 && x <= 13 && y <= 1) continue;
      const v = r();
      const px_ = x + 0.5 + (r() - 0.5) * 0.5, pz = y + 0.5 + (r() - 0.5) * 0.5;
      if (v < (inside ? 0.42 : 0.3)) put(kit.palm(seed++, 2.5 + r() * 1.2), px_, pz);
      else if (v < 0.75) put(kit.bush(seed++, 0.9 + r() * 0.6), px_, pz);
      else if (v < 0.85 && inside) put(kit.rock(seed++, 0.9), px_, pz);
    }
  }
  for (const o of sp.objects) {
    const w = o.w || 1, h = o.h || 1, cx = o.x + w / 2, cz = o.y + h / 2;
    let g = null;
    switch (o.kind) {
      case 'house-home': case 'house-bakery': case 'house-neighbour': root.add(kit.house(o.kind, o)); break;
      case 'stall': g = put(kit.stall(), cx, cz); break;
      case 'jars-out': g = put(kit.jars(), cx, cz); break;
      case 'well': g = put(kit.well(), cx, cz); break;
      case 'oven-out': g = put(kit.oven(), cx, cz + 0.1, 0); anim.push((t) => { const f = g.userData.fire; f.scale.y = 0.8 + Math.sin(t * 12) * 0.12; }); lights.push({ x: cx + 0.6, y: 0.5, z: cz + 0.4, color: '#ff9040', i: 0.7, d: 2.5 }); break;
      case 'signpost': g = put(kit.signpost(), cx, cz); break;
      case 'camel': g = put(kit.camel(), cx, cz, 0.15); anim.push((t) => { g.children[0].rotation.z = Math.sin(t * 0.8) * 0.01; }); break;
      case 'palm': g = put(kit.palm(o.x * 7 + o.y, 3.1), cx, cz); break;
      case 'rock': g = put(kit.rock(o.x + o.y, 1.1), cx, cz); break;
      case 'flowers': g = put(kit.flowers(o.x * 3 + o.y), cx, cz); break;
      case 'pond': {
        const rim = new Parts(kit.seg);
        for (let x = o.x; x < o.x + w; x += 0.5) { rim.box(0.48, 0.16, 0.3, (x * 2) % 2 ? PAL.stone : PAL.stoneDark, { p: [x + 0.25, 0.08, o.y - 0.1] }); rim.box(0.48, 0.16, 0.3, (x * 2) % 2 ? PAL.stoneDark : PAL.stone, { p: [x + 0.25, 0.08, o.y + h + 0.1] }); }
        for (let z = o.y; z < o.y + h; z += 0.5) { rim.box(0.3, 0.16, 0.48, PAL.stone, { p: [o.x - 0.1, 0.08, z + 0.25] }); rim.box(0.3, 0.16, 0.48, PAL.stoneDark, { p: [o.x + w + 0.1, 0.08, z + 0.25] }); }
        for (let i = 0; i < 6; i++) rim.cyl(0.02, 0.02, 0.6, PAL.leafDark, { p: [o.x + 0.2 + i * 0.12, 0.3, o.y + 0.25], r: [0.1 * (i - 3), 0, 0.1 * (i - 2)] }, 4);
        root.add(kit.mesh(rim));
        const water = new THREE.ShaderMaterial({
          uniforms: { time: { value: 0 }, soft: { value: soft ? 1 : 0 } },
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
          fragmentShader: `uniform float time; uniform float soft; varying vec2 vUv;
            void main(){ vec2 p = vUv * vec2(${w}.0, ${h}.0) * 2.;
              float wv = sin(p.x * 1.3 + time * 1.2 + sin(p.y * 2. + time * .8)) * sin(p.y * 1.7 - time);
              float band = soft > .5 ? smoothstep(.55, .7, wv) : step(.6, wv);
              float edge = min(min(vUv.x, 1. - vUv.x) * ${w}.0, min(vUv.y, 1. - vUv.y) * ${h}.0);
              vec3 deep = vec3(.12, .55, .68), shallow = vec3(.32, .8, .86);
              vec3 c = mix(shallow, deep, smoothstep(0., 1.2, edge));
              c = mix(c, vec3(.93, 1., 1.), band * .55);
              c = mix(vec3(.95, 1., .98), c, smoothstep(.04, .14, edge));
              gl_FragColor = vec4(c, 1.); }` });
        const wm = new THREE.Mesh(new THREE.PlaneGeometry(w, h), water);
        wm.rotation.x = -Math.PI / 2; wm.position.set(cx, 0.03, cz); root.add(wm);
        anim.push((t) => { water.uniforms.time.value = t; });
        // lily pads
        for (let i = 0; i < 4; i++) { const pad = new THREE.Mesh(new THREE.CircleGeometry(0.16, 10), kit.material(false)); pad.material.color = C(PAL.leaf); pad.rotation.x = -Math.PI / 2; pad.position.set(o.x + 0.8 + i * 1.3, 0.05, o.y + 0.9 + (i % 2) * 1.7); root.add(pad); }
        break;
      }
      case 'bed': g = put(kit.bed(), cx, cz + 0.05); break;
      case 'bookshelf': g = put(kit.bookshelf(), cx, o.y + 0.25); break;
      case 'wardrobe': g = put(kit.wardrobe(), cx, o.y + 0.3); break;
      case 'lamp': g = put(kit.lamp(), cx, o.y + 0.3); lights.push({ x: cx, y: 0.9, z: o.y + 0.5, color: '#ffc880', i: 1.6, d: 5 }); anim.push((t) => { g.userData.flame.scale.y = 1.4 + Math.sin(t * 10) * 0.15; }); break;
      case 'plant': g = put(kit.plant(), cx, cz); break;
      case 'table': g = put(kit.table(w), cx, cz); break;
      case 'dates': g = put(kit.dates(), cx - 0.1, cz); g.position.y = 0.46; break;
      case 'jars': g = put(kit.dresserJars(w), cx, o.y + 0.3); break;
      case 'waterjar': g = put(kit.waterjar(), cx, cz - 0.1); break;
      case 'sacks': g = put(kit.sacks(w), cx, o.y + 0.35); break;
      case 'counter': g = put(kit.counter(w), cx, cz); break;
      case 'bread': g = put(kit.bread(3), cx, cz); g.position.y = 0.88; break;
      case 'breadrack': g = put(kit.rack(), cx, o.y + 0.28); break;
      case 'oven': g = put(kit.bigOven(), cx, cz - 0.1); lights.push({ x: cx, y: 0.8, z: cz + 0.9, color: '#ff8a3c', i: 2.4, d: 6 }); anim.push((t) => { g.userData.fire.scale.y = 0.8 + Math.sin(t * 11) * 0.1; }); break;
      case 'stairs-down': case 'stairs-up': g = put(kit.stairs(o.kind === 'stairs-down'), cx, cz); break;
      case 'doormat': g = put(kit.doormat(), cx, cz + 0.2); break;
      case 'rug': g = put(kit.rug(w, h, o.colour), cx, cz); break;
      case 'window': g = put(kit.wallWindow(), o.x + 0.5, 2.02); g.position.y = 1.35; lights.push({ window: true, x: o.x + 0.5, z: 2.1 }); break;
      case 'mumsign': g = put(kit.wallSign(), o.x + 0.5, 2.03); g.position.y = 1.25; break;
      case 'raisins': g = put(kit.raisins(), cx, cz - 0.2); g.position.y = 0.8; break;
      default: break;
    }
  }
  return { root, anim, lights };
}

// ------------------------------------------------------------ icons for the word cards
export function iconMaker(kit) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(160, 160); r.outputColorSpace = THREE.SRGBColorSpace;
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  const cache = new Map();
  const build = {
    bed: () => kit.bed(), bookshelf: () => kit.bookshelf(), window: () => kit.wallWindow(), lamp: () => kit.lamp(), wardrobe: () => kit.wardrobe(),
    plant: () => kit.plant(), table: () => kit.table(2), dates: () => kit.dates(), jars: () => kit.waterjar(),
    // water is shown as a bowl of water; the jar picture belongs to the word for jar
    waterjar: () => { const p = kit.P(); p.lathe([[0, 0], [0.3, 0.02], [0.42, 0.2], [0.44, 0.22]], PAL.cream, {}); p.cyl(0.4, 0.4, 0.02, PAL.water, { p: [0, 0.19, 0] }); return kit.mesh(p); },
    house: () => kit.house('house-home', { x: -2, y: -2, w: 4, h: 4, doors: [{ x: -2, y: 1 }] }), door: () => { const g = new THREE.Group(); const p = kit.P(); p.box(1.3, 1.5, 0.2, PAL.adobe, { p: [0, 0.75, -0.1] }); kit.door(p, 0, 0); g.add(kit.mesh(p)); return g; },
    well: () => kit.well(), palm: () => kit.palm(3, 2.6), pond: () => { const p = kit.P(); p.cyl(0.8, 0.8, 0.12, PAL.stone, { p: [0, 0.06, 0] }); p.cyl(0.66, 0.66, 0.13, '#3cc4d4', { p: [0, 0.07, 0] }); return kit.mesh(p); },
    flowers: () => kit.flowers(2), camel: () => kit.camel(), rock: () => kit.rock(2, 1.2), oven: () => kit.oven(), sacks: () => kit.sacks(1), bread: () => kit.bread(3),
    raisins: () => kit.raisins(), mumsign: () => kit.wallSign(),
  };
  return (kind) => {
    if (cache.has(kind)) return cache.get(kind);
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight('#fff6e8', '#b08060', 1.4));
    const d = new THREE.DirectionalLight('#ffffff', 1.8); d.position.set(-2, 4, 3); scene.add(d);
    const g = (build[kind] || build.rock)();
    scene.add(g);
    const box = new THREE.Box3().setFromObject(g), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const rad = Math.max(size.x, size.y, size.z) * 0.62;
    cam.position.set(c.x + rad * 1.2, c.y + rad * 1.4, c.z + rad * 2.6); cam.lookAt(c);
    r.render(scene, cam);
    const out = document.createElement('canvas'); out.width = out.height = 160;
    out.getContext('2d').drawImage(r.domElement, 0, 0);
    cache.set(kind, out);
    return out;
  };
}
