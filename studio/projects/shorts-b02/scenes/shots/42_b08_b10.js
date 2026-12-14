// shots/42_b08_b10.js — Shorts batch 02: B08 the shaky voice, B09 your own face, B10 the yawn (native 9:16).
import { E, V, S, registerShot, mood, layer, backdrop, ease, prog, clamp, lerp, shake, seg, circle, ring, rr, poly, glow, alpha, shade, mix, text, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { cafe, cafeGround } from '../sets/cafe.js';
import { thoughtCloud, popIn } from '../sets/motifs.js';
import { wt, titleBackdrop, heartIcon } from '../sets/kit2.js';
import { drawChar, faceAcc } from '../accessories.js';
import { YOU, MACC, MCOL } from '../cast.js';
import { hook, label, pill, say, bigMilo, shareShot, milo, extra, rim, pop, voidStage, camOn, stamp, CY } from '../sets/vkit.js';
import { podium, podiumFront, callGrid, GYd } from '../sets/b2kit.js';

const dark = (g, t) => { backdrop(g, ['#05080f', '#0b1424', '#101c30']); FX.dust(g, t, { count: 40, color: '#9fd8ff', a: 0.18 }); };
const YAWN = { ...POSES.stand, eF: [30, -200], hF: [10, -236], eB: [-26, -200], hB: [-8, -238] };

// ---------- B08 THE SHAKY VOICE ----------
function speaker(g, t, o = {}) { const cam = camOn(E.W / 2, 1150, (o.z || 1.15) + 0.03 * t); const { GY } = podium(g, t, cam);
  const [sx, sy] = o.shake ? shake(t, 3, 24) : [0, 0]; layer(g, cam, 1, (g) => { milo(g, { x: E.W / 2 + sx, y: GY - 170, s: 1.45, facing: 1, pose: breathe(o.pose || POSES.holdFront, t), expr: o.me || 'nervous', talk: o.talk || 0, rim: rim('#fff3d6') }); podiumFront(g); }); }
registerShot('k1', { draw(g, t, info) { speaker(g, t); label(g, t, 0.3, 'YOUR TURN.', 470, { size: 72 }); hook(g, info); } });
registerShot('k2', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1160, 250, 'scared', { face: { brows: 'angry' } });
  g.strokeStyle = S().ui.accent; g.lineWidth = 8; g.beginPath(); for (let i = 0; i <= 120; i++) { const x = i / 120 * E.W, ph = (i / 120 * 6 - t * 4) % 1, y = 640 - (ph > 0.45 && ph < 0.55 ? Math.sin((ph - 0.45) * 31.4) * 170 : 0); g.lineTo(x, y); } g.stroke();
  label(g, t, 0.2, 'HEART: RACING', 470, { size: 58, color: S().ui.accent }); hook(g, info); } });
registerShot('k3', { draw(g, t, info) { speaker(g, t, { shake: true, talk: 0.6, z: 1.45 }); g.strokeStyle = S().ui.cream; g.lineWidth = 6; g.beginPath(); for (let i = 0; i <= 80; i++) { const x = 140 + i * 10, y = 560 + Math.sin(i * 0.9 + t * 30) * 30 * Math.sin(i / 80 * Math.PI); g.lineTo(x, y); } g.stroke();
  label(g, t, 0.3, 'V-V-VOICE SHAKING', 470, { size: 58 }); hook(g, info); } });
registerShot('k4', { draw(g, t, info) { titleBackdrop(g, t, info, 'night'); label(g, t, 0.15, 'A STRANGE', 880, { size: 80, color: S().ui.cream }); label(g, t, 0.35, 'TRICK', 990, { size: 110 }); hook(g, info); } });
registerShot('k5', { draw(g, t, info) { UI.blueprint(g); const te = wt('excited', info, 2.4), tc = wt('calm', info, 6.6); pill(g, t, 0.1, E.W / 2, 460, 'ONE SET OF STUDIES', { size: 40, line: S().ui.gold });
  [[700, '"I AM EXCITED"', 0.82, te, S().ui.gold], [1020, '"CALM DOWN"', 0.55, tc, S().ui.accent]].forEach(([y, l, v, at, c]) => { if (t < at - 0.1) return; text(g, l, E.W / 2, y, { size: 50, color: c, weight: 700 });
    rr(g, 140, y + 60, 800, 50, 25); g.fillStyle = alpha('#ffffff', 0.1); g.fill(); rr(g, 140, y + 60, 800 * v * ease.out(prog(t, at, at + 0.8)), 50, 25); g.fillStyle = c; g.fill(); text(g, 'PERFORMANCE', 150, y + 160, { size: 32, color: alpha(S().ui.cream, 0.7), font: FONTS.ui, weight: 900, align: 'left' }); });
  hook(g, info); } });
registerShot('k6', { draw(g, t, info) { dark(g, t); [[-1, 'NERVES', S().ui.accent], [1, 'EXCITEMENT', S().ui.gold]].forEach(([s, l, c], i) => { const x = E.W / 2 + s * 230; milo(g, { x, y: 1300, s: 1.3, facing: -s, pose: breathe(POSES.stand, t, 1, i), expr: i ? 'happy' : 'nervous', rim: rim(c) });
    heartIcon(g, x + 6, 1300 - 150 * 1.3, 26 * (1 + 0.15 * Math.sin(t * 14)), c, 8); text(g, l, x, 780, { size: 52, color: c, weight: 700 }); });
  label(g, t, 0.4, '≈ SAME FEELING', 560, { size: 62 }); hook(g, info); } });
registerShot('k7', { draw(g, t, info) { dark(g, t); const tr = wt('rename', info, 1.6), f = ease.inOut(prog(t, tr - 0.2, tr + 0.4));
  pill(g, t, 0.1, E.W / 2, 600, 'CALM DOWN', { size: 54, cross: prog(t, 0.5, 0.9) }); g.save(); g.translate(E.W / 2, 900); g.scale(1, Math.max(0.05, Math.abs(Math.cos(f * Math.PI))));
  text(g, f < 0.5 ? 'NERVOUS' : 'EXCITED', 0, 0, { size: 120, color: f < 0.5 ? S().ui.accent : S().ui.gold, weight: 700, glow: 20, glowColor: alpha(S().ui.gold, 0.4) }); g.restore();
  label(g, t, tr, 'JUST RENAME IT', 1200, { size: 64, color: S().ui.cream }); hook(g, info); } });
registerShot('k8', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WITH', 'A PRESENTATION', 'TOMORROW']); hook(g, info); } });
registerShot('k9', { draw(g, t, info) { speaker(g, t, { me: 'determined', pose: POSES.explain, talk: 0.5 }); say(g, t, wt('excited', info, 1.2), E.W / 2, 520, '"I AM EXCITED…"', { size: 58 }); hook(g, info); } });

// ---------- B09 YOUR OWN FACE ----------
const tileWho = [['#c0563f', 'ponytail'], ['#3a6ea5', 'cap'], ['#4a5066', 'none']];
function call(g, t, o = {}) { dark(g, t); callGrid(g, t, 4, (g, i, x, y, w, h) => { const cx = x + w / 2, cy = y + h * 0.95;
    if (i === 3) { drawChar(g, { x: cx, y: cy + 60, s: 1.2, facing: 1, outfit: YOU, pose: POSES.stand, expr: o.me || 'neutral', look: [0, 0], rim: rim() }, MACC, MCOL); text(g, 'YOU', x + 50, y + 34, { size: 26, color: S().ui.gold, font: FONTS.ui, weight: 900 }); }
    else { const [c, hd] = tileWho[i]; extra(g, { x: cx, y: cy + 60, s: 1.2, facing: 1, pose: POSES.stand, expr: 'smile', talk: i === 0 ? 0.6 : 0, rim: rim() }, c, hd); } }, { hl: o.hl, y: o.y });
  if (o.hide) { const x = E.W / 2 + 15, y = (o.y ?? 420) + 350; rr(g, x, y, 440, 320, 14); g.fillStyle = '#0c1018'; g.fill(); text(g, 'SELF-VIEW HIDDEN', x + 220, y + 160, { size: 30, color: alpha(S().ui.cream, 0.7), font: FONTS.ui, weight: 900 }); } }
registerShot('f1', { draw(g, t, info) { call(g, t, { hl: wt('talking', info, 1.0) < t ? 3 : null }); label(g, t, 0.2, 'SOMEONE\'S TALKING…', 1210, { size: 54, color: S().ui.cream }); hook(g, info); } });
registerShot('f2', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1000, 330 * (1 + 0.05 * t), 'neutral', { look: [0, 0] }); rr(g, 80, 600, E.W - 160, 800, 30); g.strokeStyle = S().ui.gold; g.lineWidth = 8; g.stroke();
  label(g, t, wt('own', info, 1.0), '…STARING AT YOURSELF', 470, { size: 54 }); hook(g, info); } });
registerShot('f3', { draw(g, t, info) { dark(g, t); pill(g, t, 0.1, E.W / 2, 800, 'VAIN', { size: 80, cross: prog(t, 0.5, 0.9) }); label(g, t, 0.2, 'YOU\'RE NOT', 600, { size: 70, color: S().ui.cream }); hook(g, info); } });
registerShot('f4', { draw(g, t, info) { const cam = camOn(E.W / 2, 1150, 1.05 + 0.03 * t); voidStage(g, t, cam, { spotC: '#bfefff' }); const x = E.W / 2 - 120 + Math.sin(t * 0.8) * 40;
  milo(g, { x, y: 1400, s: 1.4, facing: 1, pose: breathe(POSES.stand, t), expr: 'nervous', look: [1, 0], rim: rim() });
  const mx = x + 300, my = 1080; rr(g, mx - 90, my - 160, 180, 300, 90); g.fillStyle = '#c9e6ff'; g.fill(); rr(g, mx - 76, my - 146, 152, 272, 76); g.fillStyle = '#1a2a40'; g.fill(); bigFace(g, mx, my - 20, 60, { outfit: YOU, expr: 'nervous', rimColor: '#bfefff', rimSide: -1 });
  label(g, t, wt('mirror', info, 5.4), 'FOLLOWED BY A MIRROR', 470, { size: 56 }); pill(g, t, wt('fatigue', info, 1.6), E.W / 2, 600, 'VIDEO-CALL FATIGUE', { size: 40, line: S().ui.gold }); hook(g, info); } });
registerShot('f5', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2 - 160, 1060, 220, 'nervous', { look: [1, 0] }); const tt = wt('tiring', info, 2.6), lv = 1 - 0.75 * ease.inOut(prog(t, 0.3, tt + 0.4));
  rr(g, E.W / 2 + 200, 760, 120, 520, 20); g.strokeStyle = S().ui.cream; g.lineWidth = 6; g.stroke(); rr(g, E.W / 2 + 212, 772 + 496 * (1 - lv), 96, 496 * lv, 14); g.fillStyle = mix(S().ui.accent, S().ui.good || S().ui.gold, lv); g.fill();
  text(g, 'ENERGY', E.W / 2 + 260, 1340, { size: 32, color: S().ui.cream, font: FONTS.ui, weight: 900 }); label(g, t, 0.1, 'CHECK. CHECK. CHECK.', 470, { size: 56, color: S().ui.cream }); hook(g, info); } });
registerShot('f6', { draw(g, t, info) { const th = wt('hiding', info, 0.6); call(g, t, { hide: t > th + 0.3 }); pill(g, t, th, E.W / 2, 1240, 'HIDE SELF-VIEW', { size: 50, line: S().ui.good || S().ui.gold }); hook(g, info); } });
registerShot('f7', { draw(g, t, info) { call(g, t, { hide: true }); label(g, t, wt('judging', info, 1.6), 'STOP JUDGING IT', 1240, { size: 64, color: S().ui.good || S().ui.gold }); hook(g, info); } });
registerShot('f8', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'FIXES THEIR HAIR', 'ON EVERY CALL']); hook(g, info); } });
registerShot('f9', { draw(g, t, info) { call(g, t, { hl: 3 }); label(g, t, 0.3, 'NEXT CALL…', 1240, { size: 64, color: S().ui.cream }); hook(g, info); } });

// ---------- B10 THE YAWN ----------
function room(g, t, yawners, o = {}) { const GY = cafeGround(), cam = camOn(E.W / 2, GY - 230, (o.z || 1.45) + 0.03 * t); const { M } = cafe(g, t, cam);
  const P = [[-330, '#c0563f', 'ponytail'], [-110, null], [110, '#3a8a6a', 'cap'], [330, '#4a5066', 'none']];
  layer(g, cam, 1, (g) => P.forEach(([dx, c, hd], i) => { const y = yawners.includes(i), x = E.W / 2 + dx;
    if (c === null) milo(g, { x, y: GY, s: 1.25, facing: 1, pose: breathe(y ? YAWN : POSES.relaxed, t), expr: y ? 'surprised' : 'smile', blink: y, rim: rim(M.practical) });
    else extra(g, { x, y: GY, s: 1.25, facing: dx < 0 ? 1 : -1, pose: breathe(y ? YAWN : POSES.relaxed, t, 1, i), expr: y ? 'surprised' : 'smile', blink: y, rim: rim(M.practical) }, c, hd);
    if (y) text(g, 'YAWN', x + 10, GY - 330 - ((t * 30) % 30), { size: 36, color: S().ui.gold, font: FONTS.ui, weight: 900 }); })); }
registerShot('y1', { draw(g, t, info) { room(g, t, [2]); hook(g, info); } });
registerShot('y2', { draw(g, t, info) { room(g, t, [2, 1], { z: 1.7 }); hook(g, info); } });
registerShot('y3', { draw(g, t, info) { room(g, t, [2, 1, 0], { z: 1.4 }); label(g, t, wt('next', info, 1.2), 'IT SPREADS', 470, { size: 70 }); hook(g, info); } });
registerShot('y4', { draw(g, t, info) { voidStage(g, t, camOn(E.W / 2, 1100, 1), { spot: false }); bigMilo(g, t, E.W / 2, 1100, 290, 'surprised'); label(g, t, 0.2, 'WHY ARE YAWNS', 480, { size: 62, color: S().ui.cream }); label(g, t, 0.4, 'CONTAGIOUS?', 570, { size: 76 }); hook(g, info); } });
registerShot('y5', { draw(g, t, info) { UI.blueprint(g); const tf = wt('family', info, 4.8), ts = wt('strangers', info, 6.4); pill(g, t, 0.1, E.W / 2, 460, 'SOME RESEARCH SUGGESTS', { size: 40, line: S().ui.gold });
  [[700, 'FAMILY & FRIENDS', 0.8, tf, S().ui.gold], [1020, 'STRANGERS', 0.35, ts, S().ui.accent]].forEach(([y, l, v, at, c]) => { if (t < at - 0.1) return; text(g, l, E.W / 2, y, { size: 50, color: c, weight: 700 });
    rr(g, 140, y + 60, 800, 50, 25); g.fillStyle = alpha('#ffffff', 0.1); g.fill(); rr(g, 140, y + 60, 800 * v * ease.out(prog(t, at, at + 0.8)), 50, 25); g.fillStyle = c; g.fill(); text(g, 'CATCHING YAWNS', 150, y + 160, { size: 32, color: alpha(S().ui.cream, 0.7), font: FONTS.ui, weight: 900, align: 'left' }); });
  hook(g, info); } });
registerShot('y6', { draw(g, t, info) { room(g, t, [1, 2], { z: 1.7 }); const tc = wt('connection', info, 2.4); if (t > tc) { const p = pop(t, tc); heartIcon(g, E.W / 2, 700, 70 * p, S().ui.accent, 10); glow(g, E.W / 2, 700, 160, S().ui.accent, 0.3 * p); }
  label(g, t, tc, 'A SIGN OF CONNECTION', 470, { size: 56 }); hook(g, info); } });
registerShot('y7', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND YOU', 'ALWAYS YAWN WITH']); hook(g, info); } });
registerShot('y8', { draw(g, t, info) { voidStage(g, t, camOn(E.W / 2, 1100, 1), { spot: false }); const yw = t > 0.4; bigFace(g, E.W / 2, 1100, 300, { outfit: YOU, expr: yw ? 'surprised' : 'smile', blink: yw, rimColor: mood('night').rim, rimSide: 1 }); faceAcc(g, E.W / 2, 1100, 300, MACC, MCOL);
  label(g, t, 0.2, 'DID YOU', 480, { size: 70, color: S().ui.cream }); label(g, t, 0.4, 'JUST YAWN?', 580, { size: 84 }); hook(g, info); } });
