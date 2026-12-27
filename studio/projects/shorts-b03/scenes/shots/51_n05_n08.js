// shots/51_n05_n08.js — Shorts batch 03: N05 where did the year go, N06 fresh start, N07 don't announce it, N08 if-then trick (9:16).
import { E, V, S, registerShot, mood, layer, backdrop, ease, prog, clamp, lerp, shake, seg, circle, ring, rr, poly, glow, alpha, shade, mix, text, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { thoughtCloud, popIn } from '../sets/motifs.js';
import { memoryFrame } from '../sets/memory.js';
import { wt, titleBackdrop, brainIcon, heartIcon } from '../sets/kit2.js';
import { hook, label, pill, say, bigMilo, shareShot, milo, extra, rim, pop, voidStage, camOn, stamp, CY } from '../sets/vkit.js';
import { photo, xmasRoom, calPage, fireworks, curve, GYr } from '../sets/b3kit.js';

const dark = (g, t) => { backdrop(g, ['#05080f', '#0b1424', '#101c30']); FX.dust(g, t, { count: 40, color: '#9fd8ff', a: 0.18 }); };
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
function clock(g, x, y, r, t, spin = 1) { ring(g, x, y, r, 10, S().ui.cream); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; seg(g, [[x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82], [x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92]], 6, S().ui.cream); }
  const a1 = t * spin * 6 - 1.57, a2 = t * spin * 0.5 - 1.57; seg(g, [[x, y], [x + Math.cos(a1) * r * 0.75, y + Math.sin(a1) * r * 0.75]], 8, S().ui.gold); seg(g, [[x, y], [x + Math.cos(a2) * r * 0.5, y + Math.sin(a2) * r * 0.5]], 12, S().ui.cream); circle(g, x, y, 14, S().ui.gold); }

// ---------- N05 WHERE DID THE YEAR GO? ----------
registerShot('e1', { draw(g, t, info) { dark(g, t); const m = Math.min(11, Math.floor(ease.in(clamp(t / 1.4)) * 11.99)); calPage(g, E.W / 2, 900, 1.6, MONTHS[m], m === 11 ? 31 : 1 + (m * 3) % 28);
  if (t > wt('year', info, 2.4)) label(g, t, wt('year', info, 2.4), 'WHERE DID IT GO?', 470, { size: 66, color: S().ui.accent }); hook(g, info); } });
registerShot('e2', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1100, 290, 'thinking'); label(g, t, 0.1, 'ONE IDEA:', 520, { size: 80 }); hook(g, info); } });
registerShot('e3', { draw(g, t, info) { UI.blueprint(g); brainIcon(g, E.W / 2, 800, 180, UI.bpStroke(), 7); for (let i = 0; i < 4; i++) photo(g, E.W / 2 + (i - 1.5) * 220, 1150, 170 * pop(t, 0.5 + i * 0.25), 110, i % 3, t, (i % 2 ? 1 : -1) * 0.06);
  label(g, t, wt('memories', info, 2.2), 'TIME = NEW MEMORIES', 470, { size: 58 }); hook(g, info); } });
registerShot('e4', { draw(g, t, info) { UI.blueprint(g); for (let i = 0; i < 10; i++) { const x = E.W / 2 + (i - 4.5) * 92, a = 0.5 + 0.2 * Math.sin(t * 3 + i); rr(g, x - 40, 840, 80, 60, 6); g.fillStyle = alpha(S().ui.blueprint, a * 0.4); g.fill(); text(g, 'SAME', x, 872, { size: 18, color: alpha(S().ui.cream, a), font: FONTS.ui, weight: 900 }); }
  label(g, t, 0.1, 'ROUTINE WEEKS', 470, { size: 66 }); label(g, t, wt('blur', info, 1.6), 'BLUR TOGETHER', 1150, { size: 66, color: S().ui.accent }); hook(g, info); } });
registerShot('e5', { draw(g, t, info) { dark(g, t); const w = lerp(840, 300, ease.inOut(prog(t, 0.3, 1.8))); rr(g, E.W / 2 - w / 2, 880, w, 70, 35); g.fillStyle = S().ui.accent; g.fill(); text(g, '2026', E.W / 2, 917, { size: 46, color: '#06121a', font: FONTS.ui, weight: 900 });
  label(g, t, wt('short', info, 2.4), 'THE YEAR FEELS SHORT', 470, { size: 58 }); hook(g, info); } });
registerShot('e6', { draw(g, t, info) { dark(g, t); const w = lerp(300, 880, ease.inOut(prog(t, 0.3, 2.0))); rr(g, E.W / 2 - w / 2, 880, w, 70, 35); g.fillStyle = S().ui.gold; g.fill();
  for (let i = 0; i < 5; i++) { const p = pop(t, 0.6 + i * 0.3); if (p > 0) { FX.sparkle(g, E.W / 2 + (i - 2) * 170, 1050, 26 * p, S().ui.gold); text(g, 'FIRST', E.W / 2 + (i - 2) * 170, 1110, { size: 24, color: S().ui.gold, font: FONTS.ui, weight: 900 }); } }
  label(g, t, wt('longer', info, 2.0), 'NEW = LONGER', 470, { size: 74 }); hook(g, info); } });
registerShot('e7', { draw(g, t, info) { dark(g, t); fireworks(g, t, { n: 3 }); label(g, t, wt('firsts', info, 1.9), 'ADD MORE FIRSTS', 1150, { size: 78 }); hook(g, info); } });
registerShot('e8', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO SAYS', '"IT\'S ALREADY', 'DECEMBER?"']); hook(g, info); } });
registerShot('e9', { draw(g, t, info) { dark(g, t); for (let i = 0; i < 3; i++) photo(g, E.W / 2 + (i - 1) * 30, 740 + i * 210, 500 * pop(t, 0.1 + i * 0.25), 240, i, t, (i - 1) * 0.05); label(g, t, 0.3, 'HOW MANY FIRSTS?', 470, { size: 66 }); hook(g, info); } });

// ---------- N06 THE FRESH START ----------
registerShot('f1', { draw(g, t, info) { dark(g, t); fireworks(g, t, { n: 4 }); milo(g, { x: E.W / 2, y: 1420, s: 1.5, facing: 1, pose: breathe(POSES.cheer, t), expr: 'joy', rim: rim('#ffd84a') });
  pill(g, t, 0.2, E.W / 2, 900, 'NEW YEAR, NEW ME', { size: 56, line: S().ui.gold }); label(g, t, wt('sound', info, 3.2), 'SOUND FAMILIAR?', 1060, { size: 54, color: S().ui.cream }); hook(g, info); } });
registerShot('f2', { draw(g, t, info) { titleBackdrop(g, t, info, 'night'); const tf = wt('fresh', info, 1.6); label(g, t, 0.1, 'PSYCHOLOGISTS CALL IT', 760, { size: 46, color: S().ui.cream });
  if (t > tf) { label(g, t, tf, 'THE FRESH', 900, { size: 92 }); label(g, t, tf + 0.12, 'START EFFECT', 1010, { size: 92 }); } hook(g, info); } });
registerShot('f3', { draw(g, t, info) { UI.blueprint(g); const td = wt('diet', info, 1.5), ty = wt('year', info, 5.0), tm = wt('month', info, 6.2), tmo = wt('monday', info, 7.4);
  rr(g, 120, 440, 840, 90, 45); g.fillStyle = '#f2efe8'; g.fill(); text(g, t > td ? 'diet' : '|', 190, 487, { size: 44, color: '#1a1420', font: FONTS.ui, weight: 900, align: 'left' }); circle(g, 900, 485, 20, '#9aa8c0');
  const spikes = [[0.08, ty, 'NEW YEAR'], [0.45, tm, 'NEW MONTH'], [0.8, tmo, 'MONDAY']]; seg(g, [[120, 1200], [960, 1200]], 4, alpha(S().ui.blueprint, 0.6));
  g.strokeStyle = S().ui.gold; g.lineWidth = 8; g.beginPath(); for (let i = 0; i <= 120; i++) { const u = i / 120; let h = 60 + 20 * Math.sin(u * 30); spikes.forEach(([c, at]) => { if (t > at - 0.1) h += 420 * Math.exp(-Math.pow((u - c) / 0.03, 2)) * ease.out(prog(t, at - 0.1, at + 0.3)); }); g.lineTo(120 + u * 840, 1200 - h); } g.stroke();
  spikes.forEach(([c, at, l]) => { if (t > at) text(g, l, 120 + c * 840, 1260, { size: 30, color: S().ui.gold, font: FONTS.ui, weight: 900 }); }); text(g, 'GYM VISITS & SEARCHES', E.W / 2, 1340, { size: 32, color: alpha(S().ui.cream, 0.7), font: FONTS.ui, weight: 900 }); hook(g, info); } });
registerShot('f4', { draw(g, t, info) { dark(g, t); const p = ease.inOut(prog(t, 0.2, 1.6)); rr(g, E.W / 2 - 300, 640, 600, 780, 16); g.fillStyle = '#f2efe8'; g.fill();
  g.save(); g.translate(E.W / 2 - 300, 640); g.transform(1, 0, 0, 1, 0, 0); g.globalAlpha *= 1 - p; for (let i = 0; i < 8; i++) { g.fillStyle = '#9aa8c0'; g.fillRect(60, 80 + i * 80, 400 + (i % 3) * 40, 14); } g.restore();
  label(g, t, wt('clean', info, 1.6), 'A CLEAN PAGE', 470, { size: 74 }); hook(g, info); } });
registerShot('f5', { draw(g, t, info) { dark(g, t); calPage(g, E.W / 2 - 220, 900, 1.0, 'JAN', 1); calPage(g, E.W / 2 + 220, 900, 1.0, 'TODAY', 'GO', { head: '#2f8a6a' }); label(g, t, 0.1, 'USE IT.', 470, { size: 90 }); label(g, t, wt('wait', info, 1.8), "DON'T WAIT", 1240, { size: 70, color: S().ui.accent }); hook(g, info); } });
registerShot('f6', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'STARTS EVERY MONDAY']); hook(g, info); } });
registerShot('f7', { draw(g, t, info) { dark(g, t); fireworks(g, t, { n: 3 }); calPage(g, E.W / 2, 980, 1.5, 'JAN', 1, { circle: prog(t, 0.4, 1.2) }); label(g, t, 0.3, 'WHEN DOES YOURS BEGIN?', 470, { size: 54 }); hook(g, info); } });

// ---------- N07 DON'T ANNOUNCE IT ----------
function friends(g, t, o = {}) { const cam = camOn(E.W / 2, 1100, (o.z || 1.2) + 0.03 * t); const { GY } = xmasRoom(g, t, cam);
  layer(g, cam, 1, (g) => { [[160, '#c0563f', 'curly'], [380, '#3a8a6a', 'cap']].forEach(([dx, c, hd], i) => extra(g, { x: E.W / 2 + dx, y: GY, s: 1.3, facing: -1, pose: breathe(o.cheer ? POSES.cheer : POSES.relaxed, t, 1, i), expr: o.cheer ? 'joy' : 'smile', rim: rim('#ffb070', [-1, -0.4]) }, c, hd));
    milo(g, { x: E.W / 2 - 220, y: GY, s: 1.4, facing: 1, pose: breathe(o.mp || POSES.explain, t), expr: o.me || 'happy', talk: o.talk || 0, rim: rim('#ffb070', [1, -0.4]) }); }); }
registerShot('g1', { draw(g, t, info) { friends(g, t, { talk: 0.6 }); say(g, t, 0.1, E.W / 2 - 120, 520, '"I\'M RUNNING A MARATHON!"', { size: 46 }); hook(g, info); } });
registerShot('g2', { draw(g, t, info) { friends(g, t, { cheer: true, mp: POSES.cheer, me: 'joy' }); say(g, t, wt('amazing', info, 0.9), E.W / 2 + 200, 520, '"THAT\'S AMAZING!"', { size: 52, side: -1 }); hook(g, info); } });
registerShot('g3', { draw(g, t, info) { dark(g, t); milo(g, { x: E.W / 2, y: 1420, s: 1.5, facing: 1, pose: breathe(POSES.cheer, t), expr: 'joy', rim: rim('#ffd84a') }); const p = pop(t, 0.3);
  if (p > 0) { seg(g, [[E.W / 2 - 50, 1420 - 175 * 1.5], [E.W / 2, 1420 - 120 * 1.5], [E.W / 2 + 50, 1420 - 175 * 1.5]], 8, '#c0392b'); circle(g, E.W / 2, 1420 - 110 * 1.5, 34 * p, '#ffd84a'); }
  label(g, t, wt('already', info, 1.4), 'FEELS ALREADY DONE', 470, { size: 60 }); hook(g, info); } });
registerShot('g4', { draw(g, t, info) { UI.blueprint(g); const tp = wt('progress', info, 3.6); pill(g, t, 0.05, E.W / 2, 460, 'SOME RESEARCH SUGGESTS', { size: 40, line: S().ui.gold });
  text(g, 'SENSE OF PROGRESS', E.W / 2, 760, { size: 46, color: S().ui.cream, weight: 700 }); rr(g, 140, 820, 800, 60, 30); g.fillStyle = alpha('#ffffff', 0.1); g.fill(); rr(g, 140, 820, 800 * 0.8 * ease.out(prog(t, tp - 0.5, tp + 0.6)), 60, 30); g.fillStyle = S().ui.gold; g.fill();
  text(g, 'ACTUAL PROGRESS', E.W / 2, 1020, { size: 46, color: S().ui.cream, weight: 700 }); rr(g, 140, 1080, 800, 60, 30); g.fillStyle = alpha('#ffffff', 0.1); g.fill(); rr(g, 140, 1080, 36, 60, 18); g.fillStyle = S().ui.accent; g.fill(); hook(g, info); } });
registerShot('g5', { draw(g, t, info) { dark(g, t); heartIcon(g, E.W / 2 - 200, 900, 80, S().ui.accent, 10); text(g, 'PRAISE', E.W / 2 - 200, 1040, { size: 42, color: S().ui.cream, font: FONTS.ui, weight: 900 }); text(g, '=', E.W / 2, 920, { size: 110, color: S().ui.cream, weight: 700 });
  circle(g, E.W / 2 + 200, 900, 70 * pop(t, 0.6), '#ffd84a'); text(g, 'REWARD', E.W / 2 + 200, 1040, { size: 42, color: S().ui.gold, font: FONTS.ui, weight: 900 }); label(g, t, 0.2, 'THE PRAISE FEELS LIKE', 470, { size: 54, color: S().ui.cream }); hook(g, info); } });
registerShot('g6', { draw(g, t, info) { friends(g, t, { mp: { ...POSES.stand, eF: [20, -190], hF: [8, -206] }, me: 'smirk' }); label(g, t, wt('quiet', info, 1.8), 'SHHH… KEEP IT QUIET', 470, { size: 58 }); hook(g, info); } });
registerShot('g7', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'ANNOUNCED THEIR', 'RESOLUTION']); hook(g, info); } });
registerShot('g8', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1100, 280, 'smirk'); label(g, t, 0.2, 'OR… DON\'T.', 520, { size: 90 }); hook(g, info); } });

// ---------- N08 THE IF-THEN TRICK ----------
registerShot('h1', { draw(g, t, info) { dark(g, t); const tf = wt('february', info, 3.0), fade = ease.inOut(prog(t, tf - 0.2, tf + 0.8)); calPage(g, E.W / 2, 1000, 1.5, t < tf ? 'JAN' : 'FEB', t < tf ? 1 : 14, { head: t < tf ? '#c0392b' : '#3a6ea5' });
  g.save(); g.globalAlpha *= 1 - fade; pill(g, t, 0.1, E.W / 2, 560, 'RESOLUTION: EXERCISE', { size: 44, line: S().ui.gold }); g.restore(); if (t > tf) label(g, t, tf, '…GONE.', 560, { size: 84, color: S().ui.accent }); hook(g, info); } });
registerShot('h2', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1100, 290, 'smirk'); label(g, t, 0.1, 'A TRICK WITH', 480, { size: 62, color: S().ui.cream }); label(g, t, 0.3, 'REAL RESEARCH', 580, { size: 74 }); hook(g, info); } });
registerShot('h3', { draw(g, t, info) { dark(g, t); pill(g, t, 0.1, E.W / 2, 860, '"I\'LL EXERCISE MORE"', { size: 52, cross: prog(t, 1.2, 1.7) }); label(g, t, 0.2, "DON'T JUST SAY:", 600, { size: 62, color: S().ui.cream }); hook(g, info); } });
registerShot('h4', { draw(g, t, info) { dark(g, t); const tt = wt('then', info, 1.8); pill(g, t, 0.15, E.W / 2, 720, 'IF: MONDAY, 7 AM', { size: 56, line: S().ui.gold }); if (t > tt - 0.1) { seg(g, [[E.W / 2, 800], [E.W / 2, 900]], 10, S().ui.cream); poly(g, [[E.W / 2, 930], [E.W / 2 - 30, 890], [E.W / 2 + 30, 890]], S().ui.cream); pill(g, t, tt, E.W / 2, 1010, 'THEN: GO FOR A WALK', { size: 56, line: S().ui.good || S().ui.gold }); }
  label(g, t, 0.05, 'SAY:', 520, { size: 80 }); hook(g, info); } });
registerShot('h5', { draw(g, t, info) { titleBackdrop(g, t, info, 'night'); const ti = wt('if-then', info, 1.6); label(g, t, 0.1, 'PSYCHOLOGISTS CALL THESE', 780, { size: 44, color: S().ui.cream }); if (t > ti - 0.1) label(g, t, ti - 0.1, 'IF-THEN PLANS', 920, { size: 96 }); hook(g, info); } });
registerShot('h6', { draw(g, t, info) { UI.blueprint(g); clock(g, E.W / 2 - 200, 900, 150, t, 0.3); const p = ease.inOut(prog(t, 0.6, 1.6)); g.setLineDash([16, 12]); seg(g, [[E.W / 2 - 40, 900], [lerp(E.W / 2 - 40, E.W / 2 + 120, p), 900]], 8, S().ui.gold); g.setLineDash([]);
  if (p > 0.95) { milo(g, { x: E.W / 2 + 250, y: 1150, s: 1.1, facing: 1, pose: POSES.stand, expr: 'determined', rim: rim() }); text(g, 'ACT', E.W / 2 + 250, 1220, { size: 40, color: S().ui.gold, font: FONTS.ui, weight: 900 }); }
  label(g, t, 0.1, 'GOAL → A MOMENT', 470, { size: 66 }); label(g, t, wt('exactly', info, 2.6), 'BRAIN KNOWS WHEN', 1330, { size: 58, color: S().ui.good || S().ui.gold }); hook(g, info); } });
registerShot('h7', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND MAKING', 'RESOLUTIONS TONIGHT']); hook(g, info); } });
registerShot('h8', { draw(g, t, info) { dark(g, t); fireworks(g, t, { n: 3 }); pill(g, t, 0.15, E.W / 2, 760, 'IF: YOU WATCHED THIS FAR', { size: 46, line: S().ui.gold }); pill(g, t, wt('follow', info, 1.8), E.W / 2, 960, 'THEN: FOLLOW', { size: 60, line: S().ui.good || S().ui.gold }); hook(g, info); } });
