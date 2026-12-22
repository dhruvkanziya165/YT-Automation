// generic scene builder: window.EPISODE -> SHOTS
const EP = window.EPISODE;
const BG = { space:['#0b0b2e','#2b1d5c'], night:['#101a44','#3b4a8c'], sky:['#3ea6ee','#c9ecfb'], sunset:['#ff7a45','#ffd59a'], ice:['#5d8fc4','#e8f6ff'], sea:['#0d7fa6','#04263f'] };
function stars(ctx, t, n = 110) { const R = rng(7); for (let i = 0; i < n; i++) { const x = R() * 1080, y = R() * 1500, r = 1.5 + R() * 3.5; ctx.globalAlpha = .45 + .5 * Math.sin(t * 2 + i); circle(ctx, x, y, r); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.globalAlpha = 1; }
function planet(ctx, x, y, r, col, ring) { circle(ctx, x, y, r); fillStroke(ctx, col, 9); ctx.save(); circle(ctx, x, y, r); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.22)'; circle(ctx, x + r * .45, y + r * .2, r); ctx.fill(); ctx.restore();
  if (ring) { ctx.save(); ctx.translate(x, y); ctx.rotate(-.3); ctx.beginPath(); ctx.ellipse(0, 0, r * 1.7, r * .42, 0, -.25, Math.PI + .25); ctx.lineWidth = r * .14; ctx.strokeStyle = '#e9cf8e'; ctx.stroke(); ctx.restore(); } }
function earth(ctx, x, y, r, t) { planet(ctx, x, y, r, '#2f8fe0'); ctx.save(); circle(ctx, x, y, r - 5); ctx.clip(); ctx.fillStyle = '#4cbb63'; const R = rng(3); for (let i = 0; i < 9; i++) { const px = ((R() * r * 4 + t * 45) % (r * 4)) - r * 2; ellipse(ctx, x + px, y + (R() - .5) * r * 1.6, r * (.15 + R() * .22), r * (.1 + R() * .15), R()); ctx.fill(); } ctx.restore(); }
const PROPS = {
  sun: (c, t, k) => drawSun(c, 540, 700, 150 * k, t),
  nosun: (c, t, k) => { c.setLineDash([26, 22]); circle(c, 540, 700, 190 * k); c.lineWidth = 9; c.strokeStyle = '#ffd23a'; c.stroke(); c.setLineDash([]); text(c, '?', 540, 705, 220 * k, '#ffd23a', INK, 14); },
  earth: (c, t, k) => earth(c, 540, 710, 230 * k, t),
  moon: (c, t, k) => { planet(c, 540, 700, 200 * k, '#d9d9de'); [[-60,-50,42],[55,30,55],[-30,80,26]].forEach(([a,b,r]) => { circle(c, 540 + a * k, 700 + b * k, r * k); c.fillStyle = '#b4b4bd'; c.fill(); }); },
  saturn: (c, t, k) => planet(c, 540, 700 + Math.sin(t * 2) * 15, 190 * k, '#e7b96a', true),
  jupiter: (c, t, k) => { planet(c, 540, 700, 260 * k, '#d99a66'); c.save(); circle(c, 540, 700, 252 * k); c.clip(); c.fillStyle = 'rgba(255,240,215,.55)'; [-150,-50,70,160].forEach(d => c.fillRect(200, 700 + d * k, 700, 32)); c.restore(); },
  venus: (c, t, k) => planet(c, 540, 700, 220 * k, '#e8b85c'),
  star: (c, t, k) => { burst(c, 540, 700, 230 * k * (1 + .06 * Math.sin(t * 14)), 14, '#bfe6ff', 4, .5); circle(c, 540, 700, 105 * k); fillStroke(c, '#fff', 8); },
  bolt: (c, t, k) => { c.save(); c.translate(540, 700); c.scale(k, k); path(c, [[40,-300],[-110,40],[-5,40],[-70,300],[140,-60],[30,-60],[120,-300]]); fillStroke(c, Math.sin(t * 20) > 0 ? '#ffe14d' : '#fff', 12); c.restore(); },
  mountain: (c, t, k) => { c.save(); c.translate(540, 920); c.scale(k, k); path(c, [[-400,0],[-80,-470],[20,-340],[110,-430],[400,0]]); fillStroke(c, '#8a7b92', 11); path(c, [[-165,-345],[-80,-470],[20,-340],[110,-430],[175,-333],[60,-300],[-40,-350],[-90,-300]]); fillStroke(c, '#fff', 8); c.restore(); },
  octopus: (c, t, k) => { c.save(); c.translate(540, 660); c.scale(k, k); for (let i = 0; i < 6; i++) { const x = -150 + i * 60; c.beginPath(); c.moveTo(x * .7, 60); c.quadraticCurveTo(x + Math.sin(t * 5 + i) * 60, 190, x * 1.5, 280); c.lineWidth = 46; c.strokeStyle = '#c9508f'; c.lineCap = 'round'; c.stroke(); } ellipse(c, 0, -40, 180, 170); fillStroke(c, '#e0659f', 10); for (const s of [-1, 1]) { circle(c, s * 65, -30, 38); fillStroke(c, '#fff', 7); circle(c, s * 65, -25, 16); c.fillStyle = INK; c.fill(); } c.restore(); },
  hearts: (c, t, k) => [-240, 0, 240].forEach((dx, i) => { const s = 100 * k * (1 + .12 * Math.max(0, Math.sin(t * 8 + i))); c.beginPath(); c.moveTo(540 + dx, 700 + s); c.bezierCurveTo(540 + dx - s * 1.6, 700 - s * .2, 540 + dx - s * .6, 700 - s * 1.3, 540 + dx, 700 - s * .45); c.bezierCurveTo(540 + dx + s * .6, 700 - s * 1.3, 540 + dx + s * 1.6, 700 - s * .2, 540 + dx, 700 + s); fillStroke(c, '#ff4d6d', 9); }),
  foot: (c, t, k) => { c.save(); c.translate(540, 710); c.scale(k, k); c.rotate(-.2); ellipse(c, 0, 30, 120, 210); fillStroke(c, '#8d8d98', 10); for (let i = 0; i < 6; i++) { line(c, -85, -90 + i * 52, 85, -90 + i * 52, 18, '#6b6b75'); } c.restore(); },
  sound: (c, t, k) => { for (let i = 0; i < 4; i++) { const r = (60 + ((t * 160 + i * 90) % 360)) * k; c.globalAlpha = 1 - r / 450; circle(c, 540, 700, r); c.lineWidth = 16; c.strokeStyle = '#fff'; c.stroke(); } c.globalAlpha = 1; line(c, 370, 530, 710, 870, 34, '#ff4d4d'); },
  none: () => {},
};
SHOTS = EP.shots.map((s, i) => ({ start: s.start, end: s.end, tr: i % 2 ? 'whip' : 'cut', draw(ctx, lt, t) {
  const cam = { x: 540 + shake(t * .35, 8, 1, 2)[0] , y: 960, z: 1.02 + lt * .018 };
  if (!Number.isFinite(cam.x)) cam.x = 540 + Math.sin(t) * 6;
  applyCam(ctx, cam, .25); const [a, b] = BG[s.bg] || BG.space; drawSky(ctx, a, b, 0, 1500);
  if (s.bg === 'space' || s.bg === 'night') stars(ctx, t);
  applyCam(ctx, cam, .6); const k = backOut(clamp(lt / .35)); (PROPS[s.prop] || PROPS.none)(ctx, t, i === 0 ? .85 + .15 * k : k);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = s.bg === 'ice' ? '#f4fbff' : s.bg === 'space' ? '#6d6a80' : s.bg === 'sea' ? '#c9a86a' : '#57b368';
  ellipse(ctx, 540, 1850, 1100, 420); fillStroke(ctx, ctx.fillStyle, 10);
  const scared = s.mood === 'scared', pose = scared ? POSE.handsUp : s.mood === 'think' ? POSE.hips : POSE.idle;
  const x = i % 2 ? 800 : 280;
  drawStick(ctx, { x, y: 1660 + Math.sin(t * 6) * 6, s: 440, cols: PAL.red, arms: pose.arms, legs: pose.legs, lean: Math.sin(t * 3) * .04,
    face: { eyes: 'normal', mouth: scared ? 'o' : 'smile', eyeR: scared ? .052 : .042, look: [i % 2 ? -.4 : .4, -.5] } });
  applyCam(ctx, { x: 540, y: 960, z: 1 }, 1);
  const p = backOut(clamp((lt + (i === 0 ? .3 : 0)) / .3)); ctx.save(); ctx.translate(540, 320); ctx.scale(p, p);
  let size = 108; ctx.font = `700 ${size}px Poppins`; while (ctx.measureText(s.head).width > 840) ctx.font = `700 ${--size}px Poppins`;
  text(ctx, s.head, 0, 0, size, '#ffe14d', INK, 22); ctx.restore();
}}));
