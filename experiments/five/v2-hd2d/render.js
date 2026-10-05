// Variation 2 · Diorama (HD-2D). The same owned pixel art and cast, standing as upright cut-outs in a
// real lit 3D space: sun and shadows, depth-of-field blur at the edges, warm interiors, moving water.
import * as THREE from '../vendor/three.module.js';
import { PixelRenderer } from '../v1-pixel/render.js';

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const POST = `
uniform sampler2D tScene; uniform vec2 res; uniform float focus; uniform float band; uniform float time; uniform float warmth;
varying vec2 vUv;
vec3 tap(vec2 uv){ return texture2D(tScene, uv).rgb; }
void main(){
  float d = abs(vUv.y - focus);
  float blur = smoothstep(band, band + 0.35, d) * 2.2;
  vec3 c = tap(vUv);
  if (blur > 0.05) {
    vec3 acc = c; float w = 1.;
    for (int i = 0; i < 12; i++) {
      float a = float(i) * 2.39996; float r = sqrt(float(i) + .5) / 3.5;
      vec2 o = vec2(cos(a), sin(a)) * r * blur / res * 2.4;
      acc += tap(vUv + o); w += 1.;
    }
    c = acc / w;
  }
  // soft bloom from bright pixels
  vec3 glow = vec3(0.);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * .785; vec2 o = vec2(cos(a), sin(a)) * 6. / res;
    vec3 s = tap(vUv + o); glow += max(s - .72, 0.);
  }
  c += glow * .22;
  c = mix(c, c * vec3(1.04, 1.0, .94), warmth);
  float v = smoothstep(1.3, .4, length((vUv - .5) * vec2(1.2, 1.)));
  c *= mix(.78, 1., v);
  gl_FragColor = linearToOutputTexel(vec4(c, 1.));
}`;

export class DioramaRenderer {
  constructor(mount, { title = 'Variation 2 · Diorama' } = {}) {
    this.title = title;
    this.px = new PixelRenderer(document.createElement('div'), { base: '../v1-pixel/assets/' });
    this.renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.canvas = this.renderer.domElement;
    mount.appendChild(this.canvas);
    this.touch = matchMedia('(pointer: coarse)').matches;
    this.camera = new THREE.PerspectiveCamera(26, 1, 0.5, 200);
    this.post = new THREE.Scene();
    this.postCam = new THREE.Camera();
    this.postMat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: POST, uniforms: { tScene: { value: null }, res: { value: new THREE.Vector2() }, focus: { value: 0.45 }, band: { value: 0.16 }, time: { value: 0 }, warmth: { value: 0.5 } } });
    this.post.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.postMat));
    this.ray = new THREE.Raycaster();
    this.tex = new Map();
    addEventListener('resize', () => this.resize());
  }
  async load() { await this.px.load(); this.resize(); }
  resize() {
    const w = innerWidth, h = innerHeight;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const pr = this.renderer.getPixelRatio();
    this.target?.dispose();
    this.target = new THREE.WebGLRenderTarget(w * pr, h * pr, { samples: 4 });
    this.postMat.uniforms.tScene.value = this.target.texture;
    this.postMat.uniforms.res.value.set(w * pr, h * pr);
  }
  texture(img) {
    if (this.tex.has(img)) return this.tex.get(img);
    const t = new THREE.Texture(img);
    t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
    t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    this.tex.set(img, t);
    return t;
  }
  card(tex, w, h, { shadow = true, depth } = {}) {
    const m = new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide });
    const geo = new THREE.PlaneGeometry(w, h);
    geo.translate(0, h / 2, 0);
    const mesh = new THREE.Mesh(geo, m);
    mesh.castShadow = shadow;
    mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
    return mesh;
  }

  setSpace(sp, game) {
    this.game = game; this.sp = sp;
    this.px.game = game;
    this.px.setSpace(sp, game);
    const scene = this.scene = new THREE.Scene();
    const inside = sp.interior;
    scene.background = new THREE.Color(inside ? 0x0c0910 : 0xe8c79a);
    scene.fog = inside ? null : new THREE.Fog(0xe8c79a, 30, 60);
    // ground: the pixel ground, laid flat
    const g = this.px.ground;
    const gt = new THREE.CanvasTexture(g);
    Object.assign(gt, { magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter, generateMipmaps: false, colorSpace: THREE.SRGBColorSpace });
    if (inside) {
      // floor from row 2 down; the back wall stands up
      const floorH = sp.h - 2;
      const fc = document.createElement('canvas'); fc.width = g.width; fc.height = floorH * 16;
      fc.getContext('2d').drawImage(g, 0, 32, g.width, floorH * 16, 0, 0, g.width, floorH * 16);
      const ft = new THREE.CanvasTexture(fc); Object.assign(ft, { magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter, generateMipmaps: false, colorSpace: THREE.SRGBColorSpace });
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(sp.w, floorH), new THREE.MeshLambertMaterial({ map: ft }));
      floor.rotation.x = -Math.PI / 2; floor.position.set(sp.w / 2, 0, 2 + floorH / 2); floor.receiveShadow = true;
      scene.add(floor);
      const wc = document.createElement('canvas'); wc.width = g.width; wc.height = 32;
      wc.getContext('2d').drawImage(g, 0, 0, g.width, 32, 0, 0, g.width, 32);
      const wt = new THREE.CanvasTexture(wc); Object.assign(wt, { magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter, generateMipmaps: false, colorSpace: THREE.SRGBColorSpace });
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(sp.w, 2.6), new THREE.MeshLambertMaterial({ map: wt }));
      wall.position.set(sp.w / 2, 1.3, 2); wall.receiveShadow = true;
      scene.add(wall);
      const sideMat = new THREE.MeshLambertMaterial({ color: 0x6a4434 });
      for (const x of [0, sp.w]) {
        const side = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.6, floorH + 0.25), sideMat);
        side.position.set(x + (x ? 0.125 : -0.125), 1.3, 2 + floorH / 2); side.receiveShadow = true; side.castShadow = true;
        scene.add(side);
      }
      const front = new THREE.Mesh(new THREE.BoxGeometry(sp.w + 0.5, 0.3, 0.25), sideMat);
      front.position.set(sp.w / 2, 0.15, sp.h + 0.125); scene.add(front);
    } else {
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(sp.w, sp.h), new THREE.MeshLambertMaterial({ map: gt }));
      ground.rotation.x = -Math.PI / 2; ground.position.set(sp.w / 2, 0, sp.h / 2); ground.receiveShadow = true;
      scene.add(ground);
      const skirt = new THREE.Mesh(new THREE.PlaneGeometry(sp.w + 40, sp.h + 40), new THREE.MeshLambertMaterial({ color: 0xc98652 }));
      skirt.rotation.x = -Math.PI / 2; skirt.position.set(sp.w / 2, -0.02, sp.h / 2); skirt.receiveShadow = true;
      scene.add(skirt);
      // moving water over the pond squares
      const pond = sp.objects.find((o) => o.kind === 'pond');
      if (pond) {
        this.water = new THREE.ShaderMaterial({
          transparent: true, uniforms: { time: { value: 0 } },
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
          fragmentShader: `uniform float time; varying vec2 vUv;
            void main(){ vec2 p = vUv * vec2(24., 16.);
              float w = sin(p.x * .9 + time * 1.3 + sin(p.y * 1.7 + time)) * sin(p.y * 1.1 - time * .9);
              float glint = step(.92, w);
              float edge = min(min(vUv.x, 1. - vUv.x) * 6., min(vUv.y, 1. - vUv.y) * 4.);
              vec3 c = mix(vec3(.0, .62, .72), vec3(.2, .86, .92), .5 + .5 * w);
              gl_FragColor = vec4(c + glint * .5, .38 * smoothstep(0., .25, edge)); }` });
        const wm = new THREE.Mesh(new THREE.PlaneGeometry(pond.w - 0.5, pond.h - 0.6), this.water);
        wm.rotation.x = -Math.PI / 2; wm.position.set(pond.x + pond.w / 2, 0.02, pond.y + pond.h / 2 + 0.1);
        scene.add(wm);
      }
    }
    // every placed piece from the pixel layout becomes an upright cut-out
    this.anims = [];
    for (const s of this.px.sorted) {
      const img = s.img, fw = s.frames ? img.width / s.frames : img.width;
      let tex = this.texture(img);
      if (s.frames) { tex = tex.clone(); tex.needsUpdate = true; tex.repeat.set(1 / s.frames, 1); this.anims.push({ tex, frames: s.frames }); }
      const mesh = this.card(tex, fw / 16, img.height / 16);
      const lift = Math.max(0, (s.key - (s.y + img.height)) / 16);
      mesh.position.set((s.x + fw / 2) / 16, lift, s.key / 16 - (lift ? 0 : 0.02) + (lift ? 0.04 : 0));
      if (s.x + fw < -8 || s.key < -8) mesh.castShadow = true;
      scene.add(mesh);
    }
    // the people
    this.people = new Map();
    const sheet = this.px.img.people;
    const rows = this.px.atlas.people.rows;
    const add = (n) => {
      const c = document.createElement('canvas'); c.width = 256; c.height = 24;
      c.getContext('2d').drawImage(sheet, 0, rows.indexOf(n.look) * 24, 256, 24, 0, 0, 256, 24);
      const tex = this.texture(c).clone(); tex.needsUpdate = true; tex.repeat.set(1 / 16, 1);
      const mesh = this.card(tex, 1, 1.5);
      const blob = new THREE.Mesh(new THREE.CircleGeometry(0.34, 20), new THREE.MeshBasicMaterial({ color: 0x3c1e14, transparent: true, opacity: 0.28, depthWrite: false }));
      blob.rotation.x = -Math.PI / 2; blob.scale.y = 0.55;
      const balloon = this.card(this.texture(this.px.img['emote-bang']), 11 / 16, 12 / 16, { shadow: false });
      const carry = this.card(this.texture(this.px.img.bread), 10 / 16, 8 / 16, { shadow: false });
      scene.add(mesh, blob, balloon, carry);
      this.people.set(n, { mesh, tex, blob, balloon, carry });
    };
    game.npcs.forEach(add); add(game.player);
    // light
    const hemi = new THREE.HemisphereLight(inside ? 0xffe8cc : 0xfff4e4, inside ? 0x5a3a2a : 0xc08a60, inside ? 0.55 : 0.6);
    scene.add(hemi);
    const sun = this.sun = new THREE.DirectionalLight(inside ? 0xffe0b0 : 0xfff2dc, inside ? 0.55 : 0.95);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const r = Math.max(sp.w, sp.h);
    Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 120 });
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
    sun.position.set(sp.w / 2 - 14, 22, sp.h / 2 + 16);
    sun.target.position.set(sp.w / 2, 0, sp.h / 2);
    scene.add(sun, sun.target);
    if (inside) {
      for (const o of sp.objects) {
        if (o.kind === 'lamp' || o.kind === 'oven') {
          const l = new THREE.PointLight(o.kind === 'oven' ? 0xff9a50 : 0xffc890, o.kind === 'oven' ? 2.2 : 1.4, 6, 1.8);
          l.position.set(o.x + (o.w || 1) / 2, o.kind === 'oven' ? 1.0 : 1.6, o.y + (o.h || 1) + 0.3);
          scene.add(l);
          if (o.kind === 'oven') this.flicker = l;
        }
        if (o.kind === 'window') {
          this.beamTex ||= (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 64; const k = c.getContext('2d'); const gr = k.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = gr; k.fillRect(0, 0, 4, 64); return new THREE.CanvasTexture(c); })();
          const beam = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 3.4), new THREE.MeshBasicMaterial({ color: 0xffe2a8, map: this.beamTex, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
          beam.position.set(o.x + 0.5, 1.2, 3.1); beam.rotation.x = -0.75;
        }
      }
    }
    // dust in the air
    const n = 140, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = Math.random() * sp.w; pos[i * 3 + 1] = Math.random() * 3; pos[i * 3 + 2] = Math.random() * sp.h; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.dust = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xfff1cf, size: 0.05, transparent: true, opacity: 0.7, depthWrite: false }));
    scene.add(this.dust);
    this.postMat.uniforms.warmth.value = inside ? 0.8 : 0.45;
  }

  draw(dt, game) {
    this.t = (this.t || 0) + dt;
    const sp = this.sp, p = game.player;
    for (const a of this.anims) a.tex.offset.x = (Math.floor(this.t * 8) % a.frames) / a.frames;
    if (this.water) this.water.uniforms.time.value = this.t;
    if (this.flicker) this.flicker.intensity = 2.2 + Math.sin(this.t * 13) * 0.25 + Math.sin(this.t * 7.3) * 0.2;
    const d = this.dust.geometry.attributes.position;
    for (let i = 0; i < d.count; i++) { d.array[i * 3 + 1] += dt * 0.05; if (d.array[i * 3 + 1] > 3) d.array[i * 3 + 1] = 0; d.array[i * 3] += Math.sin(this.t + i) * dt * 0.03; }
    d.needsUpdate = true;
    const I = this.px.img;
    for (const [n, v] of this.people) {
      const { sx, bob } = this.px.personFrame(n);
      v.tex.offset.x = sx / 256;
      const x = n.fx + 0.5, z = n.fy + 1;
      v.mesh.position.set(x, bob / 16, z - 0.05);
      v.blob.position.set(x, 0.015, z - 0.15);
      const kind = n === p ? null : game.npcBalloon(n), item = game.items.get(n.id);
      const bimg = item ? I['item-balloon'] : kind ? I[{ '!': 'emote-bang', '?': 'emote-ask', '...': 'emote-dots', heart: 'emote-heart' }[kind]] : null;
      v.balloon.visible = !!bimg;
      if (bimg) {
        const t = this.texture(bimg);
        if (v.balloon.material.map !== t) { v.balloon.material.map = t; v.balloon.customDepthMaterial.map = t; v.balloon.scale.set(bimg.width / 11, bimg.height / 12, 1); }
        v.balloon.position.set(x, 1.55 + (Math.floor(this.t * 2) % 2) / 16, z + 0.02);
      }
      v.carry.visible = !!n.carrying || !!item;
      if (item) v.carry.position.set(x, 1.85, z + 0.05);
      else if (n.carrying) {
        const off = { down: [0, 0.05], up: [0, -0.1], left: [-0.32, 0.05], right: [0.32, 0.05] }[n.dir];
        v.carry.position.set(x + off[0], 0.5 + bob / 16, z + off[1]);
      }
    }
    // camera: a gentle follow, looking down at the diorama
    const tx = sp.interior ? sp.w / 2 : Math.max(8, Math.min(sp.w - 8, p.fx + 0.5));
    const tz = sp.interior ? sp.h / 2 + 0.2 : Math.max(5, Math.min(sp.h - 3, p.fy + 0.5));
    const dist = sp.interior ? 18 + Math.max(0, 1.6 - this.camera.aspect) * 9 : 20, pitch = 0.82;
    this.look ||= new THREE.Vector3(tx, 0, tz);
    this.look.lerp(new THREE.Vector3(tx, 0, tz + (game.ui.active ? 1.2 : 0)), 1 - Math.exp(-dt * 6));
    this.camera.position.set(this.look.x, Math.sin(pitch) * dist, this.look.z + Math.cos(pitch) * dist);
    this.camera.lookAt(this.look);
    const sv = new THREE.Vector3(p.fx + 0.5, 0.7, p.fy + 1).project(this.camera);
    this.postMat.uniforms.focus.value = THREE.MathUtils.lerp(this.postMat.uniforms.focus.value, sv.y * 0.5 + 0.5, 0.2);
    this.postMat.uniforms.band.value = sp.interior ? 0.34 : 0.26;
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
    const x = Math.floor(hit.x), y = Math.floor(hit.z - 0.3);
    if (x < 0 || y < 0 || x >= this.sp.w || y >= this.sp.h) return null;
    return { x, y };
  }
  icon(kind) { return this.px.icon(kind); }
}
