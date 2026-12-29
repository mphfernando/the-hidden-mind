// shots/61_c05_c08.js — Shorts batch 04: C05 photo smile, C06 earworm, C07 tickle, C08 house smell (9:16).
import { E, S, registerShot, layer, backdrop, ease, prog, clamp, lerp, seg, circle, ring, rr, poly, glow, alpha, shade, text, FONTS } from '/engine/core.js';
import { POSES, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { wt, titleBackdrop, brainIcon } from '../sets/kit2.js';
import { hook, label, pill, say, bigMilo, shareShot, milo, extra, rim, pop, camOn } from '../sets/vkit.js';
import { doorSet } from '../sets/b2kit.js';
import { meeting, hand, feather, note, nose, smell } from '../sets/b4kit.js';

const dark = (g, t) => { backdrop(g, ['#05080f', '#0b1424', '#101c30']); FX.dust(g, t, { count: 40, color: '#9fd8ff', a: 0.18 }); };
const REAL = { eyes: 'happy', brows: 'raised', mouth: 'grin' }, POLITE = { eyes: 'dot', brows: null, mouth: 'grin' };

// ---------- C05 THE FAKE PHOTO SMILE ----------
function photo(g, t, o = {}) { meeting(g, t, camOn(E.W / 2, 1200, 1.45), [{ x: 300, c: '#c0563f', hd: 'curly', expr: 'happy' }, { x: 540, milo: true, expr: o.me || 'smile', pose: POSES.stand }, { x: 780, c: '#3a8a6a', hd: 'cap', expr: 'happy' }]);
  if (o.flash) { const f = clamp(1 - Math.abs(t - o.flash) / 0.25); g.fillStyle = alpha('#ffffff', 0.85 * f); g.fillRect(0, 0, E.W, E.H); } }
registerShot('m1', { draw(g, t, info) { photo(g, t); say(g, t, 0.1, E.W / 2, 560, '"SAY CHEESE!"', { size: 64 }); hook(g, info); } });
registerShot('m2', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1120, 290, 'smile', { face: { ...POLITE, sweat: true } }); label(g, t, wt('freezes', info, 1.0), 'A SMILE YOU DON\'T FEEL', 500, { size: 58 }); hook(g, info); } });
function pair(g, t, info, o = {}) { [[REAL, 'REAL', -240, S().ui.gold], [POLITE, 'POLITE', 240, S().ui.accent]].forEach(([f, l, dx, c], i) => { bigMilo(g, t, E.W / 2 + dx, 1000, 190, 'smile', { face: f });
  text(g, l, E.W / 2 + dx, 1290, { size: 44, color: c, weight: 700 }); if (o.ring && i === 0) { ring(g, E.W / 2 + dx, 960, 150 * pop(t, o.ring), 8, S().ui.gold); glow(g, E.W / 2 + dx, 960, 200, S().ui.gold, 0.2 * prog(t, o.ring, o.ring + 0.3)); } }); }
registerShot('m3', { draw(g, t, info) { dark(g, t); pair(g, t, info); label(g, t, 0.1, 'CAN PEOPLE TELL?', 500, { size: 76 }); hook(g, info); } });
registerShot('m4', { draw(g, t, info) { dark(g, t); const te = wt('eyes', info, 3.6); pair(g, t, info, { ring: te - 0.2 }); pill(g, t, 0.05, E.W / 2, 460, 'RESEARCHERS SAY', { size: 40, line: S().ui.gold }); label(g, t, te - 0.2, 'REAL ONES REACH THE EYES', 590, { size: 54 }); hook(g, info); } });
registerShot('m5', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1050, 300, 'smile', { face: REAL }); const tl = wt('lift', info, 2.6);
  pill(g, t, 0.4, E.W / 2 - 230, 700, 'SQUEEZE', { size: 40, line: S().ui.gold }); if (t > tl - 0.2) pill(g, t, tl - 0.2, E.W / 2 + 240, 1330, 'CHEEKS LIFT', { size: 40, line: S().ui.gold }); label(g, t, 0.1, 'THE EYES SQUEEZE', 500, { size: 62 }); hook(g, info); } });
registerShot('m6', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1050, 300, 'smile', { face: POLITE }); g.setLineDash([18, 14]); ring(g, E.W / 2, 1160, 170 * pop(t, 0.8), 7, S().ui.accent); g.setLineDash([]); label(g, t, 0.1, 'POLITE SMILE:', 470, { size: 60 }); label(g, t, wt('mouth', info, 1.8), 'JUST THE MOUTH', 570, { size: 66, color: S().ui.accent }); hook(g, info); } });
registerShot('m7', { draw(g, t, info) { dark(g, t); const tf = wt('funny', info, 2.6); bigMilo(g, t, E.W / 2, 1120, 270, t > tf - 0.3 ? 'joy' : 'smile', { face: t > tf - 0.3 ? REAL : POLITE });
  pill(g, t, 0.1, E.W / 2, 480, 'SMILE HARDER', { size: 54, cross: prog(t, 0.9, 1.3) }); if (t > tf - 0.3) label(g, t, tf - 0.3, 'THINK OF SOMETHING FUNNY', 630, { size: 52, color: S().ui.gold }); hook(g, info); } });
registerShot('m8', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WITH', 'THE PHOTO SMILE']); hook(g, info); } });
registerShot('m9', { draw(g, t, info) { photo(g, t, { me: 'happy', flash: wt('cheese', info, 1.2) + 0.3 }); say(g, t, wt('cheese', info, 1.0), E.W / 2, 560, '"NOW SAY CHEESE!"', { size: 60 }); hook(g, info); } });

// ---------- C06 THE SONG STUCK IN YOUR HEAD ----------
function notes(g, t, n = 6, a = 1) { for (let i = 0; i < n; i++) { const ang = t * 1.2 + i / n * Math.PI * 2, x = E.W / 2 + Math.cos(ang) * 380, y = 1000 + Math.sin(ang) * 230 - 120;
  g.save(); g.globalAlpha *= a; note(g, x, y, 0.9 + 0.2 * Math.sin(t * 3 + i), ['#ffd84a', '#3de0ff', '#ff6f61', '#c9b2ff'][i % 4]); g.restore(); } }
registerShot('o1', { draw(g, t, info) { dark(g, t); const tr = wt('repeat', info, 5.0); bigMilo(g, t, E.W / 2, 1100, 260, t > 1.4 ? 'worried' : 'neutral', { face: t > 1.4 ? { brows: 'angry' } : undefined }); notes(g, t, t > 1.4 ? 6 : 0);
  label(g, t, 0.1, 'CHRISTMAS IS OVER', 470, { size: 62, color: S().ui.cream }); if (t > 1.4) label(g, t, 1.4, '…THE SONG ISN\'T', 570, { size: 62, color: S().ui.gold }); if (t > tr) pill(g, t, tr, E.W / 2, 1420 - 30, 'ON REPEAT', { size: 44, line: S().ui.accent }); hook(g, info); } });
registerShot('o2', { draw(g, t, info) { titleBackdrop(g, t, info, 'night'); label(g, t, 0.1, 'PSYCHOLOGISTS CALL IT', 780, { size: 46, color: S().ui.cream }); label(g, t, wt('earworm', info, 1.5) - 0.1, 'AN EARWORM', 910, { size: 100 }); hook(g, info); } });
registerShot('o3', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1100, 240, 'smirk'); notes(g, t, 4); label(g, t, 0.1, 'MOST PEOPLE GET THEM', 470, { size: 56 }); label(g, t, wt('rid', info, 1.6), "BUT YOU CAN FIGHT BACK", 570, { size: 52, color: S().ui.gold }); hook(g, info); } });
registerShot('o4', { draw(g, t, info) { dark(g, t); const tg = wt('gum', info, 1.0), fade = 1 - 0.85 * ease.inOut(prog(t, tg + 0.5, tg + 2.5)); notes(g, t, 6, fade);
  rr(g, E.W / 2 - 170, 900, 340, 200, 22); g.fillStyle = '#ff8fb8'; g.fill(); rr(g, E.W / 2 - 170, 950, 340, 70, 0); g.fillStyle = '#ffffff'; g.fill(); text(g, 'GUM', E.W / 2, 988, { size: 50, color: '#c0306a', font: FONTS.ui, weight: 900 });
  pill(g, t, 0.05, E.W / 2, 460, 'ONE STUDY', { size: 40, line: S().ui.gold }); label(g, t, tg, 'CHEWING GUM', 600, { size: 76 }); label(g, t, tg + 1.0, 'FEWER EARWORMS', 700, { size: 56, color: S().ui.gold }); hook(g, info); } });
registerShot('o5', { draw(g, t, info) { UI.blueprint(g); const A = 'WARMEOR', B = 'EARWORM', p = ease.inOut(prog(t, 1.4, 2.6));
  for (let i = 0; i < 7; i++) { const ch = p > 0.5 ? B[i] : A[i], x = E.W / 2 + (i - 3) * 128, y = 900 - Math.sin(p * Math.PI) * 60; rr(g, x - 54, y - 64, 108, 128, 14); g.fillStyle = p > 0.95 ? S().ui.gold : '#f2efe8'; g.fill(); text(g, ch, x, y + 4, { size: 70, color: '#1a1420', weight: 700 }); }
  pill(g, t, 0.05, E.W / 2, 460, 'ANOTHER FOUND', { size: 40, line: S().ui.gold }); label(g, t, wt('anagram', info, 1.6), 'A PUZZLE CAN HELP', 620, { size: 64 }); label(g, t, wt('hard', info, 4.6), '(NOT TOO HARD)', 1130, { size: 56, color: S().ui.accent }); hook(g, info); } });
registerShot('o6', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND SINGING', 'THAT SONG RIGHT NOW']); hook(g, info); } });
registerShot('o7', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1100, 260, 'smirk'); notes(g, t, 6); label(g, t, 0.1, 'SORRY…', 470, { size: 80 }); label(g, t, wt('head', info, 0.9), "IT'S IN YOUR HEAD NOW", 570, { size: 56, color: S().ui.gold }); hook(g, info); } });

// ---------- C07 YOU CAN'T TICKLE YOURSELF ----------
function tickle(g, t, other = false, wig = 0) { const fx = E.W / 2 + 40 + Math.sin(t * 14) * 30; hand(g, E.W / 2, 1180, 1.6, '#e0b896', wig); feather(g, fx, 900, 1.1, -0.5 + Math.sin(t * 14) * 0.1);
  text(g, other ? 'SOMEONE ELSE' : 'YOU', fx + 160, 700, { size: 40, color: other ? S().ui.gold : S().ui.cream, font: FONTS.ui, weight: 900 }); }
registerShot('q1', { draw(g, t, info) { dark(g, t); tickle(g, t); label(g, t, 0.1, 'TRY IT.', 470, { size: 90 }); label(g, t, wt('tickle', info, 1.0), 'TICKLE YOUR OWN HAND', 570, { size: 56, color: S().ui.gold }); hook(g, info); } });
registerShot('q2', { draw(g, t, info) { dark(g, t); tickle(g, t); label(g, t, 0.1, 'NOTHING.', 470, { size: 90, color: S().ui.cream }); label(g, t, wt('why', info, 1.0), 'WHY?', 590, { size: 100, color: S().ui.gold }); hook(g, info); } });
function meter(g, t, x, y, v, c, l) { text(g, l, x, y - 40, { size: 34, color: c, font: FONTS.ui, weight: 900 }); rr(g, x - 60, y, 120, 360, 20); g.fillStyle = alpha('#ffffff', 0.1); g.fill(); rr(g, x - 60, y + 360 * (1 - v), 120, 360 * v, 20); g.fillStyle = c; g.fill(); }
registerShot('q3', { draw(g, t, info) { UI.blueprint(g); brainIcon(g, E.W / 2 - 200, 820, 150, UI.bpStroke(), 7); const tp = wt('predicts', info, 1.4), td = wt('down', info, 5.0);
  if (t > tp) pill(g, t, tp, E.W / 2 - 200, 1060, 'PREDICTS IT', { size: 40, line: S().ui.gold }); meter(g, t, E.W / 2 + 230, 700, lerp(0.9, 0.2, ease.inOut(prog(t, td - 0.8, td + 0.4))), S().ui.accent, 'FEELING');
  pill(g, t, 0.05, E.W / 2, 460, 'RESEARCHERS FOUND', { size: 40, line: S().ui.gold }); if (t > td) label(g, t, td, 'TURNS IT DOWN', 1250, { size: 66 }); hook(g, info); } });
registerShot('q4', { draw(g, t, info) { UI.blueprint(g); meter(g, t, E.W / 2 - 220, 700, 0.2, S().ui.cream, 'YOU'); meter(g, t, E.W / 2 + 220, 700, lerp(0.2, 0.95, ease.out(prog(t, 0.6, 1.6))), S().ui.gold, 'SOMEONE ELSE');
  label(g, t, 0.1, "BRAIN CAN'T PREDICT IT", 480, { size: 56 }); label(g, t, wt('stronger', info, 3.4), 'MUCH STRONGER', 1250, { size: 70, color: S().ui.gold }); hook(g, info); } });
registerShot('q5', { draw(g, t, info) { dark(g, t); const tt = wt('tap', info, 1.6), j = t > tt + 0.2; milo(g, { x: E.W / 2 - 80, y: 1400 - (j ? 60 * Math.sin(Math.min(1, (t - tt - 0.2) / 0.4) * Math.PI) : 0), s: 1.5, facing: 1, pose: j ? POSES.handsOnHead : POSES.stand, expr: j ? 'shocked' : 'neutral', rim: rim() });
  extra(g, { x: E.W / 2 + 200, y: 1400, s: 1.5, facing: -1, pose: t > tt ? POSES.reach : POSES.stand, expr: 'smirk', rim: rim() }, '#3a8a6a', 'cap'); if (j) text(g, '!', E.W / 2 - 80, 820, { size: 140, color: S().ui.gold, weight: 700 });
  label(g, t, 0.2, 'SAME REASON YOU JUMP', 480, { size: 56 }); hook(g, info); } });
registerShot('q6', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO\'S', 'WAY TOO TICKLISH']); hook(g, info); } });
registerShot('q7', { draw(g, t, info) { dark(g, t); tickle(g, t); label(g, t, 0.1, 'TRY IT AGAIN…', 470, { size: 70 }); label(g, t, wt('still', info, 1.2), 'STILL NOTHING?', 1420 - 20, { size: 66, color: S().ui.gold }); hook(g, info); } });

// ---------- C08 DOES YOUR HOUSE SMELL? ----------
function home(g, t, o = {}) { const cam = camOn(E.W / 2 + 40, 1120, 1.12); const { GY } = doorSet(g, t, cam);
  layer(g, cam, 1, (g) => { extra(g, { x: E.W / 2 + 120, y: GY, s: 1.35, facing: -1, pose: breathe(o.fp || POSES.stand, t), expr: o.fe || 'confused', rim: rim() }, '#c0563f', 'curly');
    if (o.sniff) smell(g, E.W / 2 + 60, GY - 300, t, 0.6); milo(g, { x: E.W / 2 - 280, y: GY, s: 1.4, facing: 1, pose: breathe(o.mp || POSES.wave, t), expr: o.me || 'happy', rim: rim() }); }); }
registerShot('r1', { draw(g, t, info) { home(g, t, { sniff: t > wt('stops', info, 1.6) }); label(g, t, wt('smell', info, 2.6), 'CAN THEY SMELL SOMETHING?', 480, { size: 52 }); hook(g, info); } });
registerShot('r2', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1100, 280, 'confused'); label(g, t, 0.1, "YOU CAN'T.", 520, { size: 96 }); hook(g, info); } });
registerShot('r3', { draw(g, t, info) { dark(g, t); nose(g, E.W / 2, 1050, 2.0); smell(g, E.W / 2, 1300, t, 1 - 0.9 * ease.inOut(prog(t, 0.5, 2.8)) , '#c9b2ff'); label(g, t, 0.1, 'YOUR NOSE STOPS NOTICING', 470, { size: 52 }); label(g, t, wt('always', info, 1.9), 'SMELLS THAT ARE ALWAYS THERE', 570, { size: 46, color: S().ui.gold }); hook(g, info); } });
registerShot('r4', { draw(g, t, info) { titleBackdrop(g, t, info, 'night'); label(g, t, 0.1, 'SCIENTISTS CALL IT', 780, { size: 46, color: S().ui.cream }); label(g, t, wt('adaptation', info, 0.9) - 0.1, 'ADAPTATION', 910, { size: 104 }); hook(g, info); } });
registerShot('r5', { draw(g, t, info) { dark(g, t); nose(g, E.W / 2, 1100, 1.6); const ts = wt('smoke', info, 2.4), tf = wt('food', info, 3.4);
  if (t > ts) { smell(g, E.W / 2 - 220, 1380, t, prog(t, ts, ts + 0.4), '#9aa8c0'); pill(g, t, ts, E.W / 2 - 220, 760, 'SMOKE', { size: 44, line: S().ui.accent }); }
  if (t > tf) { smell(g, E.W / 2 + 220, 1380, t, prog(t, tf, tf + 0.4), '#ffd84a'); pill(g, t, tf, E.W / 2 + 220, 760, 'FOOD', { size: 44, line: S().ui.gold }); } label(g, t, 0.1, 'FREE TO NOTICE NEW SMELLS', 480, { size: 50 }); hook(g, info); } });
function house(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); poly(g, [[-120, -120], [0, -230], [120, -120]], shade(col, -0.2)); rr(g, -100, -120, 200, 160, 6); g.fillStyle = col; g.fill(); rr(g, -24, -40, 48, 80, 4); g.fillStyle = '#2a2030'; g.fill(); g.restore(); }
registerShot('r6', { draw(g, t, info) { dark(g, t); const ty = wt('except', info, 2.2); [[-300, '#3a6ea5'], [0, '#c0563f'], [300, '#3a8a6a']].forEach(([dx, c], i) => { house(g, E.W / 2 + dx, 1100, 1.0, c);
    if (i < 2 || t < ty) { if (i < 2) smell(g, E.W / 2 + dx, 900, t, 0.8, '#c9b2ff'); } text(g, i === 2 ? 'YOURS' : '', E.W / 2 + dx, 1210, { size: 44, color: S().ui.gold, weight: 700, alpha: prog(t, ty, ty + 0.3) }); });
  label(g, t, 0.1, 'EVERY HOUSE HAS A SMELL', 480, { size: 54 }); if (t > ty) label(g, t, ty, '…EXCEPT YOURS', 1360, { size: 64, color: S().ui.gold }); hook(g, info); } });
registerShot('r7', { draw(g, t, info) { shareShot(g, t, info, ["THE FRIEND WHO'S", 'ABOUT TO VISIT']); hook(g, info); } });
registerShot('r8', { draw(g, t, info) { const cam = camOn(E.W / 2 + 40, 1120, 1.12); const { GY } = doorSet(g, t, cam); const tsn = wt('sniff', info, 2.6);
  layer(g, cam, 1, (g) => { rr(g, E.W / 2 - 60, GY - 170, 130, 170, 14); g.fillStyle = '#c0563f'; g.fill(); milo(g, { x: E.W / 2 - 200, y: GY, s: 1.4, facing: 1, pose: breathe(POSES.stand, t), expr: t > tsn ? 'surprised' : 'happy', rim: rim() }); if (t > tsn) smell(g, E.W / 2 - 160, GY - 330, t, prog(t, tsn, tsn + 0.3)); });
  label(g, t, 0.2, 'BACK FROM A TRIP?', 480, { size: 62 }); if (t > tsn - 0.1) label(g, t, tsn - 0.1, 'SNIFF.', 590, { size: 100, color: S().ui.gold }); hook(g, info); } });
