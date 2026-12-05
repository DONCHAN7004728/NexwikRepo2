// Nexwik 3D objects, built in code (no model files): the counter tools a Nexwik retailer works with.
// Used live in the hero (Micro ATM, AePS scanner) and rendered once to images for the cards (studio.html).
import * as THREE from './vendor/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';

const FONT = '"Inter Tight", Inter, system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

// A crisp canvas texture.
function tex(w, h, draw, { srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// Materials shared by the devices.
export function materials() {
  return {
    body: new THREE.MeshPhysicalMaterial({ color: 0x1a2142, roughness: 0.42, metalness: 0.15, clearcoat: 0.7, clearcoatRoughness: 0.25 }),
    graphite: new THREE.MeshPhysicalMaterial({ color: 0x141826, roughness: 0.38, metalness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.2 }),
    gloss: new THREE.MeshPhysicalMaterial({ color: 0x05070d, roughness: 0.08, metalness: 0.1, clearcoat: 1 }),
    key: new THREE.MeshPhysicalMaterial({ color: 0x2a3462, roughness: 0.5, metalness: 0.05, clearcoat: 0.4 }),
    steel: new THREE.MeshPhysicalMaterial({ color: 0xc9d0e6, roughness: 0.28, metalness: 1 }),
    brass: new THREE.MeshPhysicalMaterial({ color: 0xd8b26a, roughness: 0.3, metalness: 1 }),
    paper: new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.9, side: THREE.DoubleSide }),
  };
}

// ---------------------------------------------------------------- Micro ATM (handheld card terminal)
export function microATM(M = materials()) {
  const g = new THREE.Group(); g.name = 'Micro ATM';
  const body = new THREE.Mesh(new RoundedBoxGeometry(1.15, 2.2, 0.26, 6, 0.13), M.body); g.add(body);
  // A slightly raised grip at the bottom (like a real terminal's battery bulge).
  const grip = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.9, 0.16, 6, 0.08), M.body); grip.position.set(0, -0.55, -0.12); g.add(grip);
  // Screen in a gloss bezel.
  const bezel = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.98, 0.03, 4, 0.06), M.gloss); bezel.position.set(0, 0.5, 0.125); g.add(bezel);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.88), new THREE.MeshBasicMaterial({ map: tex(640, 626, drawATMScreen), toneMapped: false }));
  screen.position.set(0, 0.5, 0.142); g.add(screen);
  // Keypad: 4 x 3 number keys and a row of cancel / clear / enter.
  const keyGeo = new RoundedBoxGeometry(0.25, 0.135, 0.05, 3, 0.03);
  const fn = [new THREE.MeshPhysicalMaterial({ color: 0xd9434b, roughness: 0.45, clearcoat: 0.5 }), new THREE.MeshPhysicalMaterial({ color: 0xe8a93a, roughness: 0.45, clearcoat: 0.5 }), new THREE.MeshPhysicalMaterial({ color: 0x2f9a63, roughness: 0.45, clearcoat: 0.5 })];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) {
    const k = new THREE.Mesh(keyGeo, r === 4 ? fn[c] : M.key);
    k.position.set((c - 1) * 0.3, -0.18 - r * 0.175, 0.14); g.add(k);
  }
  const labels = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.875), new THREE.MeshBasicMaterial({ map: tex(512, 498, drawKeyLabels), transparent: true, toneMapped: false }));
  labels.position.set(0, -0.53, 0.1665); g.add(labels);
  // Card slot at the top and the printed receipt coming out of it.
  const slot = new THREE.Mesh(new RoundedBoxGeometry(0.86, 0.06, 0.12, 2, 0.02), M.gloss); slot.position.set(0, 1.1, 0.02); g.add(slot);
  const receiptGeo = new THREE.PlaneGeometry(0.72, 0.62, 1, 24);
  const pos = receiptGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) + 0.31; pos.setZ(i, -0.55 * y * y); }
  receiptGeo.computeVertexNormals();
  const receipt = new THREE.Mesh(receiptGeo, new THREE.MeshStandardMaterial({ map: tex(360, 310, drawReceipt), roughness: 0.92, side: THREE.DoubleSide }));
  receipt.position.set(0, 1.42, 0.02); g.add(receipt);
  // Steel ring around the bezel edge.
  const rim = new THREE.Mesh(new RoundedBoxGeometry(1.03, 1.01, 0.02, 4, 0.07), M.steel); rim.position.set(0, 0.5, 0.113); g.add(rim);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.userData.screen = screen;
  return g;
}
function drawATMScreen(g, w, h) {
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#0d1536'); bg.addColorStop(1, '#070b1f'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = '#8fa2ff'; g.font = `500 26px ${MONO}`; g.fillText('NEXWIK  mATM', 40, 62);
  g.fillStyle = '#6f7fb8'; g.font = `400 24px ${MONO}`; g.textAlign = 'right'; g.fillText('10:42', w - 40, 62); g.textAlign = 'left';
  g.strokeStyle = 'rgba(143,162,255,.22)'; g.lineWidth = 2; g.beginPath(); g.moveTo(40, 90); g.lineTo(w - 40, 90); g.stroke();
  g.fillStyle = '#c9d3ff'; g.font = `500 34px ${FONT}`; g.fillText('Cash withdrawal', 40, 160);
  g.fillStyle = '#ffffff'; g.font = `600 112px ${FONT}`; g.fillText('₹2,500', 36, 290);
  // approved pill
  rr(g, 40, 330, 250, 64, 32); g.fillStyle = 'rgba(52,199,123,.16)'; g.fill();
  g.beginPath(); g.arc(78, 362, 16, 0, 7); g.fillStyle = '#34c77b'; g.fill();
  g.strokeStyle = '#06210f'; g.lineWidth = 5; g.beginPath(); g.moveTo(70, 362); g.lineTo(77, 369); g.lineTo(88, 355); g.stroke();
  g.fillStyle = '#7ee2a8'; g.font = `500 30px ${FONT}`; g.fillText('Approved', 108, 373);
  g.fillStyle = '#6f7fb8'; g.font = `400 26px ${MONO}`; g.fillText('RuPay  ····  4821', 40, 470);
  g.fillText('Ref  NX 2041 7738', 40, 515);
  g.fillStyle = 'rgba(143,162,255,.12)'; rr(g, 40, 548, w - 80, 46, 12); g.fill();
  g.fillStyle = '#c9d3ff'; g.font = `500 24px ${FONT}`; g.textAlign = 'center'; g.fillText('Printing receipt', w / 2, 580); g.textAlign = 'left';
}
function drawKeyLabels(g, w, h) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  g.fillStyle = '#dfe5ff'; g.font = `500 44px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const cx = (c) => w / 2 + (c - 1) * (0.3 / 0.9) * w, cy = (r) => ((0.0875 + r * 0.175) / 0.875) * h;
  keys.forEach((k, i) => g.fillText(k, cx(i % 3), cy(Math.floor(i / 3))));
  g.font = `600 30px ${FONT}`; ['✕', '←', 'OK'].forEach((k, i) => { g.fillStyle = '#fff'; g.fillText(k, cx(i), cy(4)); });
}
function drawReceipt(g, w, h) {
  g.fillStyle = '#f6f3ec'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#3c4258'; g.font = `600 22px ${MONO}`; g.textAlign = 'center'; g.fillText('NEXWIK', w / 2, 42);
  g.font = `400 16px ${MONO}`; g.fillText('CASH WITHDRAWAL', w / 2, 70);
  g.textAlign = 'left'; g.font = `400 16px ${MONO}`;
  [['AMOUNT', '₹2,500.00'], ['CARD', '···· 4821'], ['STATUS', 'APPROVED']].forEach(([k, v], i) => { g.fillText(k, 30, 120 + i * 34); g.textAlign = 'right'; g.fillText(v, w - 30, 120 + i * 34); g.textAlign = 'left'; });
  g.strokeStyle = '#9aa0b4'; g.setLineDash([4, 5]); g.beginPath(); g.moveTo(26, 240); g.lineTo(w - 26, 240); g.stroke();
}

// ---------------------------------------------------------------- AePS fingerprint scanner
export function scanner(M = materials()) {
  const g = new THREE.Group(); g.name = 'AePS scanner';
  const base = new THREE.Mesh(new RoundedBoxGeometry(1.7, 0.42, 1.12, 8, 0.2), M.graphite); g.add(base);
  // Top housing, slightly narrower, gives the device its stepped silhouette.
  const top = new THREE.Mesh(new RoundedBoxGeometry(1.42, 0.16, 0.92, 8, 0.07), M.body); top.position.y = 0.25; g.add(top);
  // LED ring + glass sensor window with a fingerprint.
  const ring = new THREE.Mesh(new RoundedBoxGeometry(0.86, 0.03, 0.66, 4, 0.06), new THREE.MeshBasicMaterial({ color: 0x7d8cff, toneMapped: false }));
  ring.position.y = 0.33; g.add(ring);
  const fp = tex(512, 400, drawFingerprint);
  const print = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.58), new THREE.MeshBasicMaterial({ map: fp, toneMapped: false }));
  print.rotation.x = -Math.PI / 2; print.position.y = 0.348; g.add(print);
  const glass = new THREE.Mesh(new RoundedBoxGeometry(0.8, 0.02, 0.6, 4, 0.05), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transmission: 1, thickness: 0.05, transparent: true, opacity: 0.18, clearcoat: 1 }));
  glass.position.y = 0.36; g.add(glass);
  // The scan line that sweeps over the window.
  const line = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.035), new THREE.MeshBasicMaterial({ color: 0xbfc8ff, transparent: true, opacity: 0.85, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false }));
  line.rotation.x = -Math.PI / 2; line.position.y = 0.372; g.add(line);
  // Status LED and the steel name plate on the front.
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshBasicMaterial({ color: 0x34c77b, toneMapped: false })); led.position.set(0.6, 0.05, 0.565); g.add(led);
  const plate = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.1, 0.02, 2, 0.02), M.steel); plate.position.set(-0.3, 0.02, 0.565); g.add(plate);
  // USB cable leaving the back and falling off the edge.
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, -0.02, -0.56), new THREE.Vector3(0.05, -0.05, -0.95), new THREE.Vector3(0.35, -0.22, -1.2), new THREE.Vector3(0.9, -0.26, -1.15), new THREE.Vector3(1.35, -0.26, -0.7)]);
  const cable = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.035, 12), M.graphite); g.add(cable);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.userData.tick = (t) => { const k = (Math.sin(t * 1.6) + 1) / 2; line.position.z = -0.26 + k * 0.52; line.material.opacity = 0.35 + 0.55 * Math.sin(k * Math.PI); };
  return g;
}
function drawFingerprint(g, w, h) {
  g.fillStyle = '#070b22'; g.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2 + 10;
  g.strokeStyle = 'rgba(170,185,255,1)'; g.lineCap = 'round'; g.shadowColor = 'rgba(120,140,255,.9)'; g.shadowBlur = 8;
  let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let i = 1; i < 17; i++) {
    const rx = i * 9.5, ry = i * 12;
    g.lineWidth = 3.2;
    // each ridge is an ellipse broken into a few arcs
    let a = -Math.PI * 0.95 + rnd() * 0.4;
    while (a < Math.PI * 0.95) {
      const len = 0.5 + rnd() * 1.4; const end = Math.min(a + len, Math.PI * 0.95);
      g.beginPath(); g.ellipse(cx + Math.sin(i) * 3, cy, rx, ry, 0.12, a - Math.PI / 2, end - Math.PI / 2); g.stroke();
      a = end + 0.08 + rnd() * 0.18;
    }
  }
  const v = g.createRadialGradient(cx, cy, 120, cx, cy, 300); v.addColorStop(0, 'rgba(7,11,34,0)'); v.addColorStop(1, 'rgba(7,11,34,.9)'); g.fillStyle = v; g.fillRect(0, 0, w, h);
}

// ---------------------------------------------------------------- Electricity meter (utility payments)
export function meter(M = materials()) {
  const g = new THREE.Group(); g.name = 'Meter';
  const bez = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.04, 0.3, 96), M.steel); bez.rotation.x = Math.PI / 2; g.add(bez);
  const inner = new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.05, 20, 96), M.brass); inner.position.z = 0.15; g.add(inner);
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.92, 96), new THREE.MeshStandardMaterial({ map: tex(1024, 1024, drawDial), roughness: 0.6 })); face.position.z = 0.152; g.add(face);
  const needle = new THREE.Mesh(new RoundedBoxGeometry(0.035, 0.72, 0.02, 2, 0.01), new THREE.MeshStandardMaterial({ color: 0x5b72ff, roughness: 0.3, metalness: 0.3 }));
  needle.geometry.translate(0, 0.3, 0); needle.position.z = 0.18; needle.rotation.z = -0.9; g.add(needle);
  const pivot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 24, 16), M.brass); pivot.position.z = 0.19; g.add(pivot);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.98, 64, 24, 0, Math.PI * 2, 0, 0.5), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transmission: 1, thickness: 0.2, transparent: true, opacity: 0.25 }));
  dome.rotation.x = Math.PI / 2; dome.position.z = -0.6; g.add(dome);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function drawDial(g, w, h) {
  const c = w / 2; const bg = g.createRadialGradient(c, c * 0.8, 50, c, c, c); bg.addColorStop(0, '#d9dce6'); bg.addColorStop(1, '#9aa0b5'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.translate(c, c); g.strokeStyle = '#2a2f45'; g.fillStyle = '#2a2f45';
  for (let i = 0; i <= 60; i++) {
    const a = -Math.PI * 0.75 + (i / 60) * Math.PI * 1.5; const long = i % 5 === 0;
    g.lineWidth = long ? 6 : 3; g.beginPath(); g.moveTo(Math.sin(a) * 400, -Math.cos(a) * 400); g.lineTo(Math.sin(a) * (long ? 350 : 375), -Math.cos(a) * (long ? 350 : 375)); g.stroke();
    if (long) { g.font = `500 44px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i / 5 * 0.5), Math.sin(a) * 300, -Math.cos(a) * 300); }
  }
  g.font = `500 34px ${MONO}`; g.fillText('kWh', 0, 170);
  g.fillStyle = '#5b72ff'; g.globalAlpha = 0.85; g.lineWidth = 16; g.strokeStyle = '#5b72ff'; g.beginPath(); g.arc(0, 0, 410, -Math.PI * 0.75 - Math.PI / 2 + Math.PI * 1.1, -Math.PI * 0.75 - Math.PI / 2 + Math.PI * 1.5); g.stroke(); g.globalAlpha = 1;
}

// ---------------------------------------------------------------- PAN card
export function panCard() {
  const g = new THREE.Group(); g.name = 'PAN card';
  const card = new THREE.Mesh(new RoundedBoxGeometry(1.9, 1.2, 0.025, 4, 0.06), [
    new THREE.MeshPhysicalMaterial({ color: 0xdfe6f5, roughness: 0.3, clearcoat: 1 }), new THREE.MeshPhysicalMaterial({ color: 0xdfe6f5, roughness: 0.3, clearcoat: 1 }),
    new THREE.MeshPhysicalMaterial({ color: 0xdfe6f5, roughness: 0.3, clearcoat: 1 }), new THREE.MeshPhysicalMaterial({ color: 0xdfe6f5, roughness: 0.3, clearcoat: 1 }),
    new THREE.MeshPhysicalMaterial({ map: tex(1024, 646, drawPan), roughness: 0.25, clearcoat: 1, iridescence: 0.6, iridescenceIOR: 1.3 }),
    new THREE.MeshPhysicalMaterial({ color: 0xc8d2ea, roughness: 0.4 }),
  ]);
  g.add(card); card.castShadow = true;
  return g;
}
function drawPan(g, w, h) {
  const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, '#cfe0ff'); bg.addColorStop(0.55, '#e9eefb'); bg.addColorStop(1, '#ffe7c7'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(40,70,160,.08)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(w * 0.75, h * 0.45, 30 + i * 12, 0, 7); g.lineWidth = 1.5; g.strokeStyle = 'rgba(40,70,160,.07)'; g.stroke(); }
  g.fillStyle = '#1f2a55'; g.font = `600 40px ${FONT}`; g.fillText('Permanent Account Number Card', 56, 92);
  rr(g, 56, 150, 200, 240, 18); g.fillStyle = '#b9c6e6'; g.fill();
  g.fillStyle = '#8796bd'; g.beginPath(); g.arc(156, 240, 52, 0, 7); g.fill(); g.beginPath(); g.ellipse(156, 380, 88, 70, 0, Math.PI, 0); g.fill();
  g.fillStyle = '#5a6488'; g.font = `500 26px ${MONO}`; g.fillText('PERMANENT ACCOUNT NUMBER', 300, 190);
  g.fillStyle = '#111a3d'; g.font = `600 64px ${MONO}`; g.fillText('ABCPN4521K', 300, 262);
  g.fillStyle = '#5a6488'; g.font = `500 26px ${MONO}`; g.fillText('NAME', 300, 330); g.fillStyle = '#111a3d'; g.font = `600 38px ${FONT}`; g.fillText('Ravi Kumar', 300, 372);
  g.fillStyle = '#5a6488'; g.font = `500 26px ${MONO}`; g.fillText('DATE OF BIRTH', 300, 430); g.fillStyle = '#111a3d'; g.font = `600 34px ${MONO}`; g.fillText('14/08/1991', 300, 470);
  g.fillStyle = 'rgba(31,42,85,.85)'; for (let i = 0; i < 26; i++) { const x = 760 + (i % 13) * 14; const y = 520 + Math.floor(i / 13) * 14; if ((i * 7) % 3) g.fillRect(x, y, 10, 10); }
}

// ---------------------------------------------------------------- Smartphone with a recharge screen
export function phone(M = materials()) {
  const g = new THREE.Group(); g.name = 'Phone';
  g.add(new THREE.Mesh(new RoundedBoxGeometry(1.05, 2.1, 0.11, 8, 0.14), M.steel));
  const glass = new THREE.Mesh(new RoundedBoxGeometry(1.0, 2.05, 0.02, 6, 0.12), M.gloss); glass.position.z = 0.05; g.add(glass);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.94), new THREE.MeshBasicMaterial({ map: tex(450, 970, drawRecharge), toneMapped: false })); screen.position.z = 0.062; g.add(screen);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function drawRecharge(g, w, h) {
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#111a3f'); bg.addColorStop(1, '#070b1f'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = '#05070d'; rr(g, w / 2 - 50, 22, 100, 26, 13); g.fill();
  g.fillStyle = '#8fa2ff'; g.font = `500 20px ${MONO}`; g.fillText('MOBILE RECHARGE', 32, 110);
  g.fillStyle = '#fff'; g.font = `600 40px ${FONT}`; g.fillText('98••• ••210', 32, 165);
  [['₹199', '28 days'], ['₹299', '28 days · 2GB/day'], ['₹719', '84 days']].forEach(([p, d], i) => {
    const y = 210 + i * 130; rr(g, 32, y, w - 64, 110, 20); g.fillStyle = i === 1 ? 'rgba(111,134,255,.25)' : 'rgba(255,255,255,.06)'; g.fill();
    if (i === 1) { g.strokeStyle = '#7d8cff'; g.lineWidth = 3; g.stroke(); }
    g.fillStyle = '#fff'; g.font = `600 40px ${FONT}`; g.fillText(p, 58, y + 52); g.fillStyle = '#9aa6d6'; g.font = `400 22px ${FONT}`; g.fillText(d, 58, y + 88);
  });
  rr(g, 32, 640, w - 64, 86, 43); g.fillStyle = '#5b72ff'; g.fill(); g.fillStyle = '#fff'; g.font = `600 30px ${FONT}`; g.textAlign = 'center'; g.fillText('Recharge ₹299', w / 2, 694);
  g.fillStyle = '#7ee2a8'; g.font = `500 24px ${FONT}`; g.fillText('✓  Last recharge successful', w / 2, 790); g.textAlign = 'left';
}

// ---------------------------------------------------------------- A Nexwik counter (a retailer outlet)
export function counter(M = materials()) {
  const g = new THREE.Group(); g.name = 'Counter';
  const desk = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.9, 0.9, 4, 0.06), new THREE.MeshPhysicalMaterial({ color: 0x1d2547, roughness: 0.5, clearcoat: 0.5 })); desk.position.y = 0.45; g.add(desk);
  const topSlab = new THREE.Mesh(new RoundedBoxGeometry(2.35, 0.07, 1.0, 3, 0.03), M.steel); topSlab.position.y = 0.93; g.add(topSlab);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.3), new THREE.MeshBasicMaterial({ map: tex(700, 150, (c, w, h) => { c.fillStyle = '#0c1230'; c.fillRect(0, 0, w, h); c.fillStyle = '#c9d3ff'; c.font = `600 64px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NEXWIK POINT', w / 2, h / 2 + 4); }), toneMapped: false }));
  sign.position.set(0, 0.48, 0.452); g.add(sign);
  // Awning: alternating stripes.
  for (let i = 0; i < 9; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.03, 0.75), new THREE.MeshPhysicalMaterial({ color: i % 2 ? 0xeef1fb : 0x5b72ff, roughness: 0.6 }));
    s.position.set(-1.08 + i * 0.27, 2.05, 0.15); s.rotation.x = 0.42; g.add(s);
  }
  for (const x of [-1.1, 1.1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 12), M.steel); p.position.set(x, 1.55, -0.25); g.add(p); }
  const back = new THREE.Mesh(new RoundedBoxGeometry(2.3, 1.2, 0.05, 2, 0.02), new THREE.MeshPhysicalMaterial({ color: 0x141a34, roughness: 0.7 })); back.position.set(0, 1.55, -0.3); g.add(back);
  const term = microATM(M); term.scale.setScalar(0.28); term.position.set(0.55, 1.28, 0.1); term.rotation.x = -0.3; g.add(term);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// ---------------------------------------------------------------- A stack of rupee coins
export function coins(M = materials()) {
  const g = new THREE.Group(); g.name = 'Coins';
  const coinFace = (mirror) => tex(512, 512, (c, w, h) => {
    const bg = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); bg.addColorStop(0, '#f1d48a'); bg.addColorStop(1, '#b8893a'); c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(90,60,10,.55)'; c.lineWidth = 10; c.beginPath(); c.arc(w / 2, h / 2, 222, 0, 7); c.stroke();
    c.save(); c.translate(w / 2, h / 2); if (mirror) c.scale(-1, 1); c.rotate(Math.PI / 2);
    c.fillStyle = 'rgba(90,60,10,.7)'; c.font = `600 260px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₹', 0, 10); c.restore();
  });
  const gold = new THREE.MeshPhysicalMaterial({ color: 0xd9ac55, roughness: 0.28, metalness: 1 });
  const faceMat = new THREE.MeshPhysicalMaterial({ map: coinFace(true), roughness: 0.3, metalness: 1, color: 0xffffff });
  const flatMat = new THREE.MeshPhysicalMaterial({ map: coinFace(false), roughness: 0.3, metalness: 1, color: 0xffffff });
  for (let i = 0; i < 7; i++) {
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.11, 80), [gold, flatMat, gold]);
    coin.position.set(Math.sin(i * 1.7) * 0.03, 0.06 + i * 0.12, Math.cos(i * 2.3) * 0.03); coin.rotation.y = i === 6 ? 3.1416 : i; g.add(coin);
  }
  const lean = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.11, 80), [gold, faceMat, gold]);
  lean.position.set(0.95, 0.58, 0.2); lean.rotation.set(Math.PI / 2 - 0.25, 0, -0.35); g.add(lean);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
