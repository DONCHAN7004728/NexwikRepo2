// The hero's one live 3D scene: a Nexwik counter tool on a lit stone plinth. Drag to turn it; ‹ › switches tools.
import * as THREE from './vendor/three.module.min.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { materials, microATM, scanner } from './objects.js';

export function mountHero(canvas, { onReady, reduced = false } = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { return null; }
  const small = matchMedia('(max-width: 760px)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !small; renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 1.55, 8.2); camera.lookAt(0, 0.9, 0);

  // Light: a cool key from the upper left (the beam), a periwinkle rim from behind, a low fill.
  const key = new THREE.SpotLight(0xdfe6ff, 140, 30, 0.42, 0.6, 1.6);
  key.position.set(-4.2, 7.5, 3.2); key.target.position.set(0, 0.6, 0); key.castShadow = !small;
  key.shadow.mapSize.set(small ? 512 : 1024, small ? 512 : 1024); key.shadow.bias = -0.0004;
  scene.add(key, key.target);
  const rim = new THREE.PointLight(0x6f7dff, 26, 12); rim.position.set(2.4, 2.6, -2.6); scene.add(rim);
  const fill = new THREE.HemisphereLight(0x8ea0ff, 0x05060c, 0.55); scene.add(fill);

  // Plinth: dark stone with a ring of light dots round its top edge and a glow on the ground.
  const stone = new THREE.MeshPhysicalMaterial({ color: 0x10142a, roughness: 0.78, metalness: 0.05, clearcoat: 0.15 });
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.6, 0.55, 96, 1), stone);
  plinth.position.y = -0.275; plinth.receiveShadow = true; scene.add(plinth);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.008, 8, 160), new THREE.MeshBasicMaterial({ color: 0x8d9bff, transparent: true, opacity: 0.55, toneMapped: false }));
  lip.rotation.x = Math.PI / 2; lip.position.y = 0.002; scene.add(lip);
  const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0075, 8, 6), new THREE.MeshBasicMaterial({ color: 0xb7c1ff, transparent: true, opacity: 0.7, toneMapped: false }), 180);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < 180; i++) { const a = (i / 180) * Math.PI * 2; m4.makeTranslation(Math.cos(a) * 1.535, -0.16 - (i % 2) * 0.16, Math.sin(a) * 1.535); dots.setMatrixAt(i, m4); }
  scene.add(dots);
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(120,138,255,.55)'); r.addColorStop(0.45, 'rgba(90,105,240,.16)'); r.addColorStop(1, 'rgba(60,70,200,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 7.5), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  pool.rotation.x = -Math.PI / 2; pool.position.y = -0.548; scene.add(pool);

  // The light beam falling on the plinth, and dust drifting through it.
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uColor: { value: new THREE.Color(0x9fb0ff) }, uStrength: { value: 0.09 } },
    vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 uColor; uniform float uStrength; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(vN, vV)), 1.8); float a = uStrength * edge * smoothstep(0.0, 0.35, vY) * (0.35 + 0.65 * vY); gl_FragColor = vec4(uColor, a); }',
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 2.2, 10, 48, 1, true), beamMat);
  beam.geometry.translate(0, -5, 0); beam.position.copy(key.position); beam.lookAt(0, 0.4, 0); beam.rotateX(-Math.PI / 2); scene.add(beam);
  const N = small ? 120 : 220, pp = new Float32Array(N * 3), speed = new Float32Array(N);
  for (let i = 0; i < N; i++) { pp[i * 3] = (Math.random() - 0.5) * 7; pp[i * 3 + 1] = Math.random() * 5 - 0.4; pp[i * 3 + 2] = (Math.random() - 0.5) * 5; speed[i] = 0.02 + Math.random() * 0.06; }
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xc8d0ff, size: 0.022, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(dust);

  // The tools. Each stands on the plinth at its own pose.
  const M = materials();
  const tools = [
    { obj: microATM(M), pose: (o) => { o.position.set(0, 1.02, 0.1); o.rotation.set(-0.12, -0.42, 0.04); o.scale.setScalar(0.84); } },
    { obj: scanner(M), pose: (o) => { o.position.set(-0.05, 0.19, 0.05); o.rotation.set(0.08, -0.55, 0); o.scale.setScalar(0.82); } },
  ];
  const stage = new THREE.Group(); scene.add(stage);
  // Everything sits a little left of the frame's centre, leaving the right side to the reading cards.
  const shift = small ? 0 : -0.75; [plinth, lip, dots, pool, stage].forEach((o) => (o.position.x += shift));
  tools.forEach((t) => { t.pose(t.obj); t.base = t.obj.scale.x; t.obj.visible = false; stage.add(t.obj); });
  let cur = 0; tools[0].obj.visible = true;
  let swap = null; // { from, to, t0 }

  // Drag to turn (horizontal only, so a vertical swipe still scrolls the page).
  let yaw = 0, yawTarget = 0, dragging = false, lastX = 0;
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); canvas.classList.add('h-grabbing'); });
  canvas.addEventListener('pointermove', (e) => { if (!dragging) return; yawTarget += (e.clientX - lastX) * 0.01; lastX = e.clientX; wake(); });
  const up = () => { dragging = false; canvas.classList.remove('h-grabbing'); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);

  function resize() {
    if (dead) return;
    const r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return;
    renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height;
    // keep the plinth whole in narrow frames
    camera.position.z = camera.aspect < 0.9 ? 10.5 : 8.9; camera.updateProjectionMatrix(); camera.lookAt(0, 0.8, 0);
    wake();
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas);

  let paused = reduced, visible = true, raf = 0, last = performance.now(), t = 0, dead = false, slowFrames = 0, downgraded = false;
  const ease = (x) => 1 - Math.pow(2, -10 * x);
  let skip = false;
  function lowerQuality() {
    if (downgraded) return;
    downgraded = true;
    renderer.setPixelRatio(1);
    renderer.shadowMap.enabled = false;
    key.castShadow = false;
    resize();
  }
  function frame(now) {
    raf = 0;
    if (dead) return;
    const busy = dragging || swap || Math.abs(yawTarget - yaw) > 0.002;
    if (!busy && !paused && (skip = !skip)) { if (visible) raf = requestAnimationFrame(frame); return; }
    const frameMs = now - last;
    const dt = Math.min(0.05, frameMs / 1000);
    last = now;
    if (!paused && frameMs > 45) slowFrames++;
    else slowFrames = Math.max(0, slowFrames - 1);
    if (slowFrames >= 8) lowerQuality();
    if (!paused) t += dt;
    yaw += (yawTarget - yaw) * 0.08;
    stage.rotation.y = yaw + (paused ? 0 : Math.sin(t * 0.25) * 0.12);
    stage.position.y = paused ? 0 : Math.sin(t * 0.9) * 0.035;
    tools.forEach((x) => x.obj.userData.tick && x.obj.userData.tick(t));
    if (!paused) { const p = dustGeo.attributes.position; for (let i = 0; i < N; i++) { let y = p.getY(i) + speed[i] * dt; if (y > 4.6) y = -0.4; p.setY(i, y); } p.needsUpdate = true; }
    if (swap) {
      const k = Math.min(1, (now - swap.t0) / 650), a = tools[swap.from], b = tools[swap.to];
      a.obj.scale.setScalar(a.base * (1 - ease(k)) + 0.0001); b.obj.visible = true; b.obj.scale.setScalar(b.base * ease(k) + 0.0001);
      if (k >= 1) { a.obj.visible = false; a.obj.scale.setScalar(a.base); swap = null; }
    }
    renderer.render(scene, camera);
    const moving = !paused || swap || Math.abs(yawTarget - yaw) > 0.0005;
    if (visible && moving && !raf) raf = requestAnimationFrame(frame);
  }
  function wake() { if (!dead && !raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }); io.observe(canvas);
  const onVis = () => { visible = !document.hidden; if (visible) wake(); };
  document.addEventListener('visibilitychange', onVis);

  resize();
  requestAnimationFrame((n) => { frame(n); canvas.classList.add('h-ready'); onReady && onReady(); });

  const go = (to) => { if (to === cur || swap) return; swap = { from: cur, to, t0: performance.now() }; cur = to; wake(); return tools[cur].obj.name; };
  return {
    names: tools.map((x) => x.obj.name),
    show: (i) => go(((i % tools.length) + tools.length) % tools.length),
    next: () => go((cur + 1) % tools.length),
    prev: () => go((cur - 1 + tools.length) % tools.length),
    get index() { return cur; },
    pause: (p) => { paused = p; wake(); },
    get paused() { return paused; },
    destroy: () => { dead = true; visible = false; if (raf) cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis); renderer.dispose(); renderer.forceContextLoss(); },
  };
}
