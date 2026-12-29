// shots/50_n01_n04.js — Shorts batch 03: N01 gift face, N02 expensive gift, N03 things vs moments, N04 holiday letdown (9:16).
import { E, V, S, registerShot, mood, layer, backdrop, ease, prog, clamp, lerp, shake, seg, circle, ring, rr, poly, glow, alpha, shade, mix, text, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { thoughtCloud, popIn } from '../sets/motifs.js';
import { memoryFrame } from '../sets/memory.js';
import { wt, titleBackdrop, heartIcon, brainIcon } from '../sets/kit2.js';
import { faceAcc } from '../accessories.js';
import { YOU, MACC, MCOL } from '../cast.js';
import { hook, label, pill, say, bigMilo, shareShot, milo, extra, rim, pop, voidStage, camOn, stamp, CY } from '../sets/vkit.js';
import { photo, xmasRoom, giftBox, candle, calPage, priceTag, curve, GYr } from '../sets/b3kit.js';

const dark = (g, t) => { backdrop(g, ['#05080f', '#0b1424', '#101c30']); FX.dust(g, t, { count: 40, color: '#9fd8ff', a: 0.18 }); };
const HOLD = { ...POSES.holdFront, hF: [44, -150], hB: [40, -152] };
function room(g, t, o = {}) { const cam = camOn(E.W / 2 + (o.dx || 0), 1100, (o.z || 1.25) + 0.03 * t); const { GY } = xmasRoom(g, t, cam);
  layer(g, cam, 1, (g) => { if (o.aunt !== false) extra(g, { x: E.W / 2 + 120, y: GY, s: 1.35, facing: -1, pose: breathe(o.auntPose || POSES.relaxed, t, 1, 2), expr: o.ae || 'happy', rim: rim('#ffb070', [-1, -0.4]) }, '#c0563f', 'curly');
    milo(g, { x: E.W / 2 - 200, y: GY, s: 1.4, facing: 1, pose: breathe(o.mp || HOLD, t), expr: o.me || 'smile', rim: rim('#ffb070', [1, -0.4]) }); o.extra?.(g, GY); }); return { GY, cam }; }

// ---------- N01 THE GIFT FACE ----------
registerShot('a1', { draw(g, t, info) { room(g, t, { extra: (g, GY) => giftBox(g, E.W / 2 - 60, GY - 140, 0.8, '#c0392b', ease.out(prog(t, 1.0, 1.6))) }); hook(g, info); } });
registerShot('a2', { draw(g, t, info) { dark(g, t); const tc = wt('scented', info, 0.8), ta = wt('again', info, 2.4); giftBox(g, E.W / 2, 1300, 1.4, '#c0392b', 1);
  if (t > tc) candle(g, E.W / 2, 1180 - 140 * ease.out(prog(t, tc, tc + 0.5)), 1.6 * pop(t, tc), t); if (t > ta) label(g, t, ta, 'AGAIN.', 470, { size: 100, color: S().ui.accent }); hook(g, info); } });
registerShot('a3', { draw(g, t, info) { dark(g, t); const tl = wt('love', info, 1.6); bigMilo(g, t, E.W / 2, 1150, 270, t > 1.0 ? 'joy' : 'neutral'); say(g, t, wt('oh', info, 1.1), E.W / 2, 560, '"OH WOW, I LOVE IT!"', { size: 54 });
  if (t > tl + 0.3) pill(g, t, tl + 0.3, E.W / 2, 1500 - 60, '(IT\'S A CANDLE)', { size: 36, line: S().ui.accent }); hook(g, info); } });
registerShot('a4', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1100, 290, 'nervous', { face: { brows: 'angry' } }); label(g, t, 0.15, 'WHY DO WE', 480, { size: 66, color: S().ui.cream }); label(g, t, 0.35, 'FAKE IT?', 580, { size: 86 }); hook(g, info); } });
registerShot('a5', { draw(g, t, info) { room(g, t, { mp: POSES.relaxed, me: 'joy', ae: 'happy', z: 1.35 }); const tw = wt('white', info, 1.2), tf = wt('feelings', info, 5.0);
  label(g, t, tw, 'SMALL WHITE LIES', 470, { size: 64 }); if (t > tf) { const p = pop(t, tf); heartIcon(g, E.W / 2 + 120, 760, 60 * p, S().ui.accent, 9); label(g, t, tf, 'PROTECT THEIR FEELINGS', 580, { size: 50, color: S().ui.cream }); } hook(g, info); } });
registerShot('a6', { draw(g, t, info) { dark(g, t); const tr = wt('relationship', info, 1.4), tip = ease.outBack(prog(t, tr, tr + 0.5)) * 0.25, cx = E.W / 2, cy = 900;
  poly(g, [[cx - 60, 1350], [cx + 60, 1350], [cx, cy]], '#3a4260'); g.save(); g.translate(cx, cy); g.rotate(tip); seg(g, [[-380, 0], [380, 0]], 12, '#cfd8ff'); g.restore();
  const ex = (s) => [cx + Math.cos(tip) * 380 * s, cy + Math.sin(tip) * 380 * s]; const [lx, ly] = ex(-1), [rx, ry] = ex(1);
  heartIcon(g, lx, ly - 80, 70, S().ui.accent, 10); text(g, 'THE RELATIONSHIP', lx, ly + 60, { size: 32, color: S().ui.cream, font: FONTS.ui, weight: 900 }); candle(g, rx, ry - 10, 0.8, t); text(g, 'THE CANDLE', rx, ry + 60, { size: 32, color: S().ui.cream, font: FONTS.ui, weight: 900 });
  label(g, t, tr, 'MATTERS MORE', 470, { size: 70 }); hook(g, info); } });
registerShot('a7', { draw(g, t, info) { room(g, t, { mp: POSES.wave, me: 'happy', auntPose: POSES.cheer, z: 1.35 }); pill(g, t, 0.1, E.W / 2, 470, 'FAKE', { size: 60, cross: prog(t, 0.5, 0.9) }); label(g, t, wt('kind', info, 1.2), 'KIND.', 640, { size: 120, color: S().ui.good || S().ui.gold }); hook(g, info); } });
registerShot('a8', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'GAVE YOU A CANDLE']); hook(g, info); } });
registerShot('a9', { draw(g, t, info) { room(g, t, { me: 'nervous', extra: (g, GY) => giftBox(g, E.W / 2 - 60, GY - 140, 0.8, '#2f8a6a', 0) }); label(g, t, 0.4, 'THE NEXT ONE…', 470, { size: 66, color: S().ui.cream }); hook(g, info); } });

// ---------- N02 THE EXPENSIVE GIFT ----------
registerShot('b1', { draw(g, t, info) { dark(g, t); giftBox(g, E.W / 2, 1300, 1.5, '#8a5ad6', 0); priceTag(g, E.W / 2 + 140, 900, 1.3 * pop(t, wt('much', info, 1.4)), '$$$$'); label(g, t, 0.2, 'WAY TOO MUCH', 470, { size: 70, color: S().ui.accent }); hook(g, info); } });
registerShot('b2', { draw(g, t, info) { dark(g, t); priceTag(g, E.W / 2 - 160, 820, 1.0, '$$$', -0.1); text(g, '=', E.W / 2 + 60, 830, { size: 120, color: S().ui.cream, weight: 700 }); heartIcon(g, E.W / 2 + 240, 820, 90 * pop(t, wt('loved', info, 2.0)), S().ui.accent, 12);
  label(g, t, wt('right', info, 2.7), 'RIGHT?', 1200, { size: 90 }); hook(g, info); } });
function bars(g, t, info, phase) { UI.blueprint(g); pill(g, t, 0.05, E.W / 2, 460, 'ONE SET OF STUDIES', { size: 40, line: S().ui.gold });
  const rows = [[700, 'GIVERS EXPECTED', [0.4, 0.85], S().ui.gold, 0.4], [1040, 'RECEIVERS FELT', [0.6, 0.6], S().ui.accent, phase === 2 ? 0.3 : 99]];
  rows.forEach(([y, l, v, c, at]) => { if (t < at - 0.05) return; text(g, l, E.W / 2, y, { size: 46, color: c, weight: 700 }); [['CHEAP', v[0]], ['PRICEY', v[1]]].forEach(([k, val], i) => { const yy = y + 60 + i * 80;
    text(g, k, 150, yy + 22, { size: 28, color: S().ui.cream, font: FONTS.ui, weight: 900, align: 'left' }); rr(g, 330, yy, 600, 44, 22); g.fillStyle = alpha('#ffffff', 0.1); g.fill(); rr(g, 330, yy, 600 * val * ease.out(prog(t, at + i * 0.2, at + 0.8 + i * 0.2)), 44, 22); g.fillStyle = c; g.fill(); }); });
  if (phase === 2) label(g, t, wt('actually', info, 1.6), 'NO DIFFERENCE', 1340, { size: 60, color: S().ui.accent }); }
registerShot('b3', { draw(g, t, info) { bars(g, t, info, 1); hook(g, info); } });
registerShot('b4', { draw(g, t, info) { bars(g, t, info, 2); hook(g, info); } });
registerShot('b5', { draw(g, t, info) { dark(g, t); [[-1, 'GIVER', '$$$', S().ui.gold], [1, 'GETTER', '♥', S().ui.accent]].forEach(([s, l, sym, c], i) => { const x = E.W / 2 + s * 240;
  (i ? extra : milo)(g, { x, y: 1380, s: 1.3, facing: -s, pose: breathe(POSES.stand, t, 1, i), expr: 'smile', rim: rim(c) }, '#c0563f', 'curly'); text(g, l, x, 780, { size: 50, color: c, weight: 700 }); text(g, sym, x, 900, { size: 90, color: c, weight: 700 }); });
  label(g, t, 0.2, 'PRICE MATTERED TO…', 470, { size: 56, color: S().ui.cream }); hook(g, info); } });
registerShot('b6', { draw(g, t, info) { dark(g, t); heartIcon(g, E.W / 2, 900, 160 * pop(t, 0.1), S().ui.accent, 16); glow(g, E.W / 2, 900, 300, S().ui.accent, 0.25); label(g, t, wt('thought', info, 1.3), 'THE THOUGHT COUNTS', 1250, { size: 62 }); hook(g, info); } });
registerShot('b7', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'OVERSPENDS', 'EVERY YEAR']); hook(g, info); } });
registerShot('b8', { draw(g, t, info) { dark(g, t); giftBox(g, E.W / 2 - 220, 1300, 1.0, '#c0392b', 0); giftBox(g, E.W / 2 + 220, 1300, 1.0, '#2f8a6a', 0); priceTag(g, E.W / 2 + 260, 1000, 0.8, '$$$$'); priceTag(g, E.W / 2 - 180, 1000, 0.8, '$', 0.15);
  label(g, t, 0.3, 'WHICH ONE?', 520, { size: 80, color: S().ui.cream }); hook(g, info); } });

// ---------- N03 THINGS VS MOMENTS ----------
registerShot('c1', { draw(g, t, info) { dark(g, t); const f = ease.inOut(prog(t, 0.4, info.dur)); g.save(); g.globalAlpha *= 1 - 0.75 * f;
  [[-260, 1300, '#c0392b'], [0, 1260, '#8a5ad6'], [250, 1300, '#2f8a6a'], [-120, 1100, '#3a6ea5'], [140, 1080, '#c0563f']].forEach(([dx, y, c]) => giftBox(g, E.W / 2 + dx, y, 0.9, c, 0)); g.restore();
  label(g, t, 0.2, "LAST YEAR'S GIFTS?", 470, { size: 62 }); if (t > wt('remember', info, 2.2)) label(g, t, wt('remember', info, 2.2), '…ANYONE?', 580, { size: 60, color: S().ui.cream }); hook(g, info); } });
registerShot('c2', { draw(g, t, info) { dark(g, t); const tn = wt('night', info, 1.6); photo(g, E.W / 2, 690, 600 * pop(t, 0.1), 340, 0, t, -0.03); text(g, 'THE TRIP', E.W / 2, 940, { size: 48, color: S().ui.gold, weight: 700, alpha: pop(t, 0.1) });
  if (t > tn) { photo(g, E.W / 2, 1150, 600 * pop(t, tn), 300, 1, t, 0.03); text(g, 'NIGHT OUT', E.W / 2, 1400, { size: 48, color: S().ui.gold, weight: 700 }); } hook(g, info); } });
registerShot('c3', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1100, 290, 'joy'); label(g, t, 0.1, 'EASIER, RIGHT?', 520, { size: 76 }); hook(g, info); } });
registerShot('c4', { draw(g, t, info) { UI.blueprint(g); const te = wt('experiences', info, 2.2), tt = wt('things', info, 5.8); pill(g, t, 0.05, E.W / 2, 460, 'RESEARCH SUGGESTS', { size: 40, line: S().ui.gold });
  [[700, 'EXPERIENCES', 0.85, te, S().ui.gold], [1020, 'THINGS', 0.5, tt, S().ui.accent]].forEach(([y, l, v, at, c]) => { if (t < at - 0.1) return; text(g, l, E.W / 2, y, { size: 54, color: c, weight: 700 });
    rr(g, 140, y + 60, 800, 50, 25); g.fillStyle = alpha('#ffffff', 0.1); g.fill(); rr(g, 140, y + 60, 800 * v * ease.out(prog(t, at, at + 0.8)), 50, 25); g.fillStyle = c; g.fill(); text(g, 'HAPPINESS', 150, y + 160, { size: 32, color: alpha(S().ui.cream, 0.7), font: FONTS.ui, weight: 900, align: 'left' }); });
  hook(g, info); } });
registerShot('c5', { draw(g, t, info) { dark(g, t); g.save(); g.globalAlpha *= 1 - 0.8 * ease.inOut(prog(t, 0.2, info.dur)); giftBox(g, E.W / 2, 1200, 1.4, '#3a6ea5', 0); g.restore(); label(g, t, 0.1, 'THINGS FADE', 520, { size: 80, color: S().ui.cream }); hook(g, info); } });
registerShot('c6', { draw(g, t, info) { dark(g, t); for (let i = 0; i < 3; i++) photo(g, E.W / 2 + (i - 1) * 40, 740 + i * 230, 520 * pop(t, 0.1 + i * 0.3), 260, i, t, (i - 1) * 0.05);
  label(g, t, wt('story', info, 1.8), 'PART OF YOUR STORY', 470, { size: 60 }); hook(g, info); } });
registerShot('c7', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND YOU', 'WANT TO MAKE', 'A MEMORY WITH']); hook(g, info); } });
registerShot('c8', { draw(g, t, info) { dark(g, t); calPage(g, E.W / 2, 950, 1.6, 'SAT', '?', { head: '#2f8a6a', circle: prog(t, 0.6, 1.4) }); label(g, t, 0.3, 'THIS WEEKEND?', 470, { size: 70 }); hook(g, info); } });

// ---------- N04 THE HOLIDAY LETDOWN ----------
registerShot('d1', { draw(g, t, info) { dark(g, t); const d = Math.max(1, 14 - Math.floor(t * 5)); calPage(g, E.W / 2, 920, 1.6, 'DEC', d); label(g, t, 0.1, 'COUNTING DOWN…', 470, { size: 66, color: S().ui.cream }); hook(g, info); } });
registerShot('d2', { draw(g, t, info) { const cam = camOn(E.W / 2, 1100, 1.25 + 0.03 * t); const { GY } = xmasRoom(g, t, cam, { tree: false }); layer(g, cam, 1, (g) => { milo(g, { x: E.W / 2, y: GY, s: 1.4, facing: 1, pose: breathe({ ...POSES.sit, head: [12, -168] }, t), expr: 'sad', rim: rim('#ffb070') }); giftBox(g, E.W / 2 + 330, GY, 0.6, '#5a5060', 1); });
  label(g, t, wt('flat', info, 2.4), '…FLAT.', 470, { size: 90, color: S().ui.cream }); hook(g, info); } });
registerShot('d3', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1100, 290, 'sad'); label(g, t, 0.1, 'WHY?', 520, { size: 130 }); hook(g, info); } });
const ANT = (u) => u < 0.7 ? 0.15 + 0.8 * Math.pow(u / 0.7, 1.6) : 0.95 - 0.75 * ease.out(Math.min(1, (u - 0.7) / 0.3));
registerShot('d4', { draw(g, t, info) { UI.blueprint(g); curve(g, 120, 640, 840, 520, ANT, Math.min(0.7, ease.inOut(prog(t, 0.3, info.dur)) * 0.7 / 0.7), S().ui.gold, { dot: true });
  text(g, 'LOOKING FORWARD', 330, 610, { size: 34, color: S().ui.gold, font: FONTS.ui, weight: 900 }); seg(g, [[708, 640], [708, 1160]], 3, alpha(S().ui.cream, 0.4)); text(g, 'THE DAY', 708, 1210, { size: 30, color: S().ui.cream, font: FONTS.ui, weight: 900 });
  label(g, t, wt('better', info, 3.2), 'CAN FEEL EVEN BETTER', 470, { size: 54 }); hook(g, info); } });
registerShot('d5', { draw(g, t, info) { UI.blueprint(g); curve(g, 120, 640, 840, 520, ANT, 0.7, S().ui.gold, { dot: true }); glow(g, 120 + 0.6 * 840, 700, 260, S().ui.gold, 0.25); label(g, t, wt('waiting', info, 0.4), 'THE WAITING = JOY', 470, { size: 62 }); hook(g, info); } });
registerShot('d6', { draw(g, t, info) { UI.blueprint(g); curve(g, 120, 640, 840, 520, ANT, 0.7 + 0.3 * ease.inOut(prog(t, 0.2, 1.6)), S().ui.accent, { dot: true }); label(g, t, wt('ends', info, 1.4), 'JOY OF WAITING ENDS', 470, { size: 56, color: S().ui.accent }); hook(g, info); } });
registerShot('d7', { draw(g, t, info) { dark(g, t); calPage(g, E.W / 2, 920, 1.6, 'JAN', 10, { head: '#2f8a6a', circle: prog(t, 0.6, 1.4) }); label(g, t, wt('small', info, 1.3), 'PLAN SOMETHING SMALL', 470, { size: 56 }); hook(g, info); } });
registerShot('d8', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WITH THE', 'POST-HOLIDAY BLUES']); hook(g, info); } });
registerShot('d9', { draw(g, t, info) { dark(g, t); calPage(g, E.W / 2, 950, 1.6, 'NEXT', '?', { head: '#3a6ea5' }); label(g, t, 0.2, "WHAT'S NEXT?", 470, { size: 80 }); hook(g, info); } });
