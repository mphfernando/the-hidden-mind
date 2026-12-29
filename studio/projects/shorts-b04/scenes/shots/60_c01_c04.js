// shots/60_c01_c04.js — Shorts batch 04: C01 name circle, C02 tip of the tongue, C03 called her "Mom", C04 photos of yourself (9:16).
import { E, S, registerShot, layer, backdrop, ease, prog, clamp, lerp, seg, circle, ring, rr, poly, glow, alpha, shade, text, FONTS } from '/engine/core.js';
import { POSES, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { wt, titleBackdrop, brainIcon } from '../sets/kit2.js';
import { hook, label, pill, say, bigMilo, shareShot, milo, extra, rim, pop, camOn } from '../sets/vkit.js';
import { classroom, desk, meeting, photoPhone } from '../sets/b4kit.js';

const dark = (g, t) => { backdrop(g, ['#05080f', '#0b1424', '#101c30']); FX.dust(g, t, { count: 40, color: '#9fd8ff', a: 0.18 }); };
const ok = (g, x, y, s, good) => { circle(g, x, y, 40 * s, good ? '#3ccf8e' : '#e0564a'); if (good) seg(g, [[x - 18 * s, y], [x - 4 * s, y + 16 * s], [x + 20 * s, y - 14 * s]], 9 * s, '#06121a'); else { seg(g, [[x - 15 * s, y - 15 * s], [x + 15 * s, y + 15 * s]], 9 * s, '#06121a'); seg(g, [[x + 15 * s, y - 15 * s], [x - 15 * s, y + 15 * s]], 9 * s, '#06121a'); } };

// ---------- C01 THE NAME CIRCLE ----------
const PPL = (o = {}) => [{ x: 260, c: '#c0563f', hd: 'curly' }, { x: 440, c: '#3a8a6a', hd: 'cap', talk: o.talk2 || 0, expr: o.e2 }, { x: 640, milo: true, expr: o.me || 'nervous', pose: o.mp }, { x: 820, c: '#3a6ea5', f: -1, expr: o.e4, talk: o.talk4 || 0 }];
const room = (g, t, o) => meeting(g, t, camOn(E.W / 2, 1200, 1.45 + 0.02 * t), PPL(o));
registerShot('i1', { draw(g, t, info) { room(g, t, { me: 'smile' }); pill(g, t, 0.3, E.W / 2, 560, 'NAMES, ONE BY ONE', { size: 44, line: S().ui.gold }); hook(g, info); } });
registerShot('i2', { draw(g, t, info) { room(g, t, { talk2: 0.7, e2: 'happy' }); say(g, t, wt('says', info, 1.4), 400, 640, '"HI, I\'M JORDAN!"', { size: 46 }); hook(g, info); } });
registerShot('i3', { draw(g, t, info) { room(g, t, { me: 'worried' }); const p = ease.in(prog(t, 0.2, 1.2)); g.save(); g.globalAlpha *= 1 - p; say(g, t, 0, 400, 640, '"HI, I\'M JORDAN!"', { size: 46 }); g.restore();
  label(g, t, wt('gone', info, 0.6), '…GONE.', 450, { size: 96, color: S().ui.accent }); hook(g, info); } });
registerShot('i4', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1100, 290, 'nervous', { face: { brows: 'angry' } }); text(g, '?  ?  ?', E.W / 2, 700, { size: 90, color: S().ui.gold, weight: 700, alpha: pop(t, 0.3) });
  label(g, t, wt('landed', info, 1.8), 'NEVER LANDED', 480, { size: 70 }); hook(g, info); } });
registerShot('i5', { draw(g, t, info) { titleBackdrop(g, t, info, 'night'); label(g, t, 0.1, 'PSYCHOLOGISTS CALL IT', 760, { size: 46, color: S().ui.cream }); const tn = wt('next-in-line', info, 1.3);
  if (t > tn - 0.1) { label(g, t, tn - 0.1, 'THE NEXT-IN-LINE', 900, { size: 84 }); label(g, t, tn + 0.05, 'EFFECT', 1010, { size: 92 }); } hook(g, info); } });
registerShot('i6', { draw(g, t, info) { UI.blueprint(g); const tr = wt('rehearsing', info, 5.0); pill(g, t, 0.05, E.W / 2, 460, 'STUDIES FOUND', { size: 40, line: S().ui.gold });
  [['2 BEFORE', 0.75], ['1 BEFORE', 0.75], ['JUST BEFORE YOU', 0.2]].forEach(([l, v], i) => { const y = 640 + i * 150, c = i === 2 ? S().ui.accent : S().ui.gold; text(g, l, E.W / 2, y, { size: 36, color: c, font: FONTS.ui, weight: 900 });
    rr(g, 140, y + 30, 800, 46, 23); g.fillStyle = alpha('#ffffff', 0.1); g.fill(); rr(g, 140, y + 30, 800 * v * ease.out(prog(t, 0.4 + i * 0.25, 1.2 + i * 0.25)), 46, 23); g.fillStyle = c; g.fill(); });
  text(g, 'HOW MUCH PEOPLE REMEMBERED', E.W / 2, 1110, { size: 30, color: alpha(S().ui.cream, 0.7), font: FONTS.ui, weight: 900 });
  if (t > tr - 0.2) { pill(g, t, tr - 0.2, E.W / 2, 1250, 'BRAIN: REHEARSING YOUR LINE', { size: 42, line: S().ui.accent }); } hook(g, info); } });
registerShot('i7', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1150, 260, 'smile'); pill(g, t, 0.1, E.W / 2, 500, 'RUDE', { size: 60, cross: prog(t, 0.5, 0.9) }); label(g, t, wt('nerves', info, 1.2), "IT'S NERVES.", 650, { size: 90, color: S().ui.gold }); hook(g, info); } });
registerShot('i8', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'FORGETS EVERY NAME']); hook(g, info); } });
registerShot('i9', { draw(g, t, info) { room(g, t, { talk4: 0.6, e4: 'happy', me: 'nervous' }); say(g, t, 0.2, 760, 560, '"…AND YOUR NAME?"', { size: 46, side: -1 }); hook(g, info); } });

// ---------- C02 TIP OF THE TONGUE ----------
function chat(g, t, o = {}) { const cam = camOn(E.W / 2, 1200, 1.45); meeting(g, t, cam, [{ x: 380, milo: true, expr: o.me || 'thinking', pose: POSES.explain, talk: o.talk ?? 0.7 }, { x: 700, c: '#c0563f', hd: 'curly', f: -1, expr: o.fe || 'confused' }]); }
registerShot('j1', { draw(g, t, info) { chat(g, t); const lines = [['"THAT ACTOR…', 0.1], ['FROM THAT MOVIE…', wt('movie', info, 1.2) - 0.3], ['WITH THE…', wt('with', info, 2.2)]];
  lines.forEach(([s, at], i) => { if (t > at) text(g, s, E.W / 2, 500 + i * 80, { size: 50, color: S().ui.cream, weight: 700, alpha: ease.out(prog(t, at, at + 0.3)) }); });
  label(g, t, wt('know', info, 3.2), 'YOU KNOW!"', 760, { size: 80, color: S().ui.gold }); hook(g, info); } });
registerShot('j2', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1120, 280, 'thinking'); const wob = Math.sin(t * 6) * 8; pill(g, t, 0.2, E.W / 2 + wob, 680, 'B _ _ _ _ _', { size: 64, line: S().ui.gold });
  label(g, t, wt('tip', info, 1.0), 'ON THE TIP OF YOUR TONGUE', 500, { size: 50 }); hook(g, info); } });
registerShot('j3', { draw(g, t, info) { titleBackdrop(g, t, info, 'night'); label(g, t, 0.1, 'PSYCHOLOGISTS HAVE', 800, { size: 50, color: S().ui.cream }); label(g, t, wt('decades', info, 1.5), 'STUDIED IT FOR DECADES', 920, { size: 62 }); hook(g, info); } });
registerShot('j4', { draw(g, t, info) { UI.blueprint(g); pill(g, t, 0.05, E.W / 2, 460, 'DIARY STUDIES SUGGEST', { size: 40, line: S().ui.gold }); const tw = wt('week', info, 2.8);
  ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, i) => { const x = E.W / 2 + (i - 3) * 132, hit = i === 3 && t > tw - 0.3; rr(g, x - 56, 780, 112, 140, 14); g.fillStyle = hit ? S().ui.gold : alpha('#ffffff', 0.1); g.fill();
    text(g, d, x, 852, { size: 50, color: hit ? '#06121a' : S().ui.cream, weight: 700 }); });
  label(g, t, tw - 0.3, 'ABOUT ONCE A WEEK', 1080, { size: 66 }); hook(g, info); } });
registerShot('j5', { draw(g, t, info) { UI.blueprint(g); brainIcon(g, E.W / 2, 720, 160, UI.bpStroke(), 7); const ts = wt('sound', info, 3.2);
  rr(g, 120, 960, 380, 120, 20); g.fillStyle = alpha('#3ccf8e', 0.2); g.fill(); text(g, 'MEANING', 310, 1020, { size: 46, color: S().ui.cream, weight: 700 }); ok(g, 310, 1160, 1.2 * pop(t, 0.6), true);
  if (t > ts - 0.2) { rr(g, 580, 960, 380, 120, 20); g.fillStyle = alpha('#e0564a', 0.2); g.fill(); text(g, 'SOUND', 770, 1020, { size: 46, color: S().ui.cream, weight: 700 }); ok(g, 770, 1160, 1.2 * pop(t, ts - 0.2), false); }
  label(g, t, 0.1, 'YOUR BRAIN FINDS…', 470, { size: 60 }); hook(g, info); } });
registerShot('j6', { draw(g, t, info) { dark(g, t); rr(g, E.W / 2 - 170, 680, 340, 400, 30); g.fillStyle = '#f2efe8'; g.fill(); text(g, 'B', E.W / 2, 890, { size: 260, color: '#1a1420', weight: 700, alpha: pop(t, 0.3) });
  label(g, t, wt('letter', info, 1.2), 'OFTEN THE FIRST LETTER', 470, { size: 58 }); hook(g, info); } });
registerShot('j7', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO SAYS', '"YOU KNOW!" ALL DAY']); hook(g, info); } });
registerShot('j8', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1120, 280, 'thinking'); label(g, t, 0.3, "WHAT'S THAT ACTOR'S NAME?", 520, { size: 54 }); hook(g, info); } });

// ---------- C03 YOU CALLED HER "MOM" ----------
function klass(g, t, o = {}) { const cam = camOn(E.W / 2 + 40, 1120, 1.12 + 0.02 * t); const { GY } = classroom(g, t, cam);
  layer(g, cam, 1, (g) => { extra(g, { x: E.W / 2 + 360, y: GY, s: 1.35, facing: -1, pose: breathe(o.tp || POSES.stand, t, 1, 3), expr: o.te || 'neutral', rim: rim() }, '#8a5a3a', 'bun');
    if (o.kids) [[-80, '#3a6ea5', 'cap'], [140, '#c0563f', 'curly']].forEach(([dx, c, hd], i) => { extra(g, { x: E.W / 2 + dx, y: GY, s: 1.0, facing: -1, pose: breathe(o.kp || POSES.stand, t, 1, i), expr: o.ke || 'surprised', rim: rim() }, c, hd); desk(g, E.W / 2 + dx, GY, 0.8); });
    milo(g, { x: E.W / 2 - 300, y: GY, s: 1.25, facing: 1, pose: breathe(o.mp || POSES.pointUp, t), expr: o.me || 'happy', talk: o.talk || 0, rim: rim() }); desk(g, E.W / 2 - 300, GY, 1.0); }); }
registerShot('k1', { draw(g, t, info) { klass(g, t, { talk: t > wt('mom', info, 2.2) ? 0.6 : 0 }); const tm = wt('mom', info, 2.2); if (t > tm - 0.1) say(g, t, tm - 0.1, 260, 560, '"MOM?"', { size: 70 }); hook(g, info); } });
registerShot('k2', { draw(g, t, info) { klass(g, t, { kids: true, me: 'shocked', te: 'surprised', mp: POSES.handsOnHead }); label(g, t, wt('whole', info, 1.2), 'THE WHOLE ROOM HEARD', 390, { size: 60, color: S().ui.accent }); hook(g, info); } });
registerShot('k3', { draw(g, t, info) { UI.blueprint(g); pill(g, t, 0.05, E.W / 2, 460, 'SLIPS OF THE TONGUE', { size: 42, line: S().ui.gold }); const tr = wt('related', info, 5.4);
  pill(g, t, 0.5, E.W / 2, 760, 'TEACHER', { size: 60 }); const p = ease.inOut(prog(t, 1.2, 2.2)); seg(g, [[E.W / 2, 830], [E.W / 2, 830 + 150 * p]], 10, S().ui.cream); if (p > 0.95) { poly(g, [[E.W / 2, 1010], [E.W / 2 - 30, 970], [E.W / 2 + 30, 970]], S().ui.cream); pill(g, t, 2.2, E.W / 2, 1090, 'MOM', { size: 60, line: S().ui.accent }); }
  label(g, t, tr - 0.2, 'A CLOSELY RELATED WORD', 1300, { size: 54 }); hook(g, info); } });
registerShot('k4', { draw(g, t, info) { dark(g, t); const s = ease.out(prog(t, 0.1, 1.0)); g.globalAlpha *= 0.9; ring(g, E.W / 2 - 150 * s, 880, 260, 10, S().ui.gold); ring(g, E.W / 2 + 150 * s, 880, 260, 10, S().ui.accent); g.globalAlpha /= 0.9;
  text(g, 'MOM', E.W / 2 - 270, 880, { size: 52, color: S().ui.gold, weight: 700 }); text(g, 'TEACHER', E.W / 2 + 270, 880, { size: 44, color: S().ui.accent, weight: 700 });
  text(g, 'LOOKS', E.W / 2, 860, { size: 30, color: S().ui.cream, font: FONTS.ui, weight: 900, alpha: prog(t, 1.4, 1.8) }); text(g, 'AFTER YOU', E.W / 2, 900, { size: 30, color: S().ui.cream, font: FONTS.ui, weight: 900, alpha: prog(t, 1.4, 1.8) });
  label(g, t, 0.1, 'SAME CATEGORY', 480, { size: 70 }); hook(g, info); } });
registerShot('k5', { draw(g, t, info) { dark(g, t); const x = E.W / 2, y = 1100; rr(g, x - 300, y - 200, 600, 400, 14); g.fillStyle = '#6a5a48'; g.fill(); rr(g, x - 280, y - 180, 560, 360, 10); g.fillStyle = '#3a3028'; g.fill();
  text(g, 'PEOPLE WHO CARE FOR YOU', x, y + 250, { size: 30, color: S().ui.cream, font: FONTS.ui, weight: 900 });
  ['TEACHER', 'MOM', 'COACH', 'GRANDMA'].forEach((l, i) => { const pull = i === 1 ? ease.outBack(prog(t, 0.8, 1.4)) * 260 : 0; rr(g, x - 250 + i * 128, y - 150 - pull, 112, 220, 8); g.fillStyle = i === 1 ? '#ffd84a' : '#efe6cf'; g.fill();
    g.save(); g.translate(x - 194 + i * 128, y - 110 - pull); g.rotate(-1.5708); text(g, l, -40, 0, { size: 24, color: '#1a1420', font: FONTS.ui, weight: 900 }); g.restore(); });
  label(g, t, 0.2, 'WRONG FILE,', 460, { size: 64, color: S().ui.accent }); label(g, t, wt('right', info, 2.4), 'RIGHT DRAWER', 560, { size: 64 }); hook(g, info); } });
registerShot('k6', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1150, 260, 'smile'); pill(g, t, 0.1, E.W / 2, 500, 'SECRET MEANING', { size: 54, cross: prog(t, 0.6, 1.0) }); label(g, t, wt('filing', info, 1.6), 'A FILING ERROR', 650, { size: 80, color: S().ui.gold }); hook(g, info); } });
registerShot('k7', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND', 'WHO DID THIS']); hook(g, info); } });
registerShot('k8', { draw(g, t, info) { klass(g, t, { kids: true, kp: POSES.pointUp, ke: 'happy', me: 'happy', te: 'happy' }); label(g, t, 0.3, 'RAISE YOUR HAND IF…', 390, { size: 62 }); hook(g, info); } });

// ---------- C04 YOU HATE PHOTOS OF YOURSELF ----------
const selfie = (flip = 1, look = [0.5, 0]) => (g, x, y) => { g.save(); g.translate(x, y + 80); g.scale(flip, 1); bigMilo(g, 0, 0, 0, 120, 'smile', { look }); g.restore(); };
registerShot('l1', { draw(g, t, info) { dark(g, t); photoPhone(g, E.W / 2, 950, 1.0 * pop(t, 0.1), selfie(1)); label(g, t, 0.3, 'A PHOTO OF YOU', 470, { size: 66, color: S().ui.cream }); hook(g, info); } });
registerShot('l2', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1150, 280, 'shocked'); say(g, t, wt('delete', info, 1.0), E.W / 2, 560, '"DELETE THAT."', { size: 60 }); hook(g, info); } });
registerShot('l3', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1100, 280, 'thinking'); label(g, t, 0.1, "HERE'S WHY", 520, { size: 90 }); hook(g, info); } });
function mirrorPair(g, t, info, o = {}) { const tf = o.tf ?? 99; [[-1, 'MIRROR YOU', -250, S().ui.gold, 'YOU PREFER'], [1, 'REAL YOU', 250, S().ui.accent, 'FRIENDS PREFER']].forEach(([fl, l, dx, c, pref], i) => {
    if (o.only != null && o.only !== i) return; const x = E.W / 2 + (o.only != null ? 0 : dx), s = o.only != null ? 1.3 : 1;
    g.save(); g.translate(x, 900); g.scale(s, s); rr(g, -190, -230, 380, 460, i ? 20 : 190); g.fillStyle = i ? '#8fb8d8' : '#9ab0c8'; g.fill(); g.strokeStyle = i ? '#3a4258' : '#cfd8e8'; g.lineWidth = 14; g.stroke();
    g.save(); g.scale(fl, 1); bigMilo(g, t, 0, 20, 140, 'smile', { look: [0.6, 0] }); g.restore(); g.restore();
    text(g, l, x, 900 + 250 * s + 20, { size: 38, color: c, font: FONTS.ui, weight: 900 }); if (t > tf) pill(g, t, tf + i * 0.6, x, 900 + 250 * s + 100, pref, { size: 36, line: c }); }); }
registerShot('l4', { draw(g, t, info) { mirrorPair(g, t, info, { tf: wt('preferred', info, 2.0) - 0.2 }); pill(g, t, 0.05, E.W / 2, 460, 'A CLASSIC STUDY', { size: 40, line: S().ui.gold }); hook(g, info); } });
registerShot('l5', { draw(g, t, info) { dark(g, t); mirrorPair(g, t, info, { only: 0 }); label(g, t, 0.2, "YOU LIKE THE FACE", 440, { size: 60 }); label(g, t, 0.4, "YOU'RE USED TO", 530, { size: 60, color: S().ui.gold }); hook(g, info); } });
registerShot('l6', { draw(g, t, info) { dark(g, t); mirrorPair(g, t, info, { only: 1 }); label(g, t, 0.2, 'YOUR FRIENDS LIKE', 440, { size: 60 }); label(g, t, 0.4, 'THE REAL ONE', 530, { size: 60, color: S().ui.accent }); hook(g, info); } });
registerShot('l7', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'DELETES EVERY PHOTO']); hook(g, info); } });
registerShot('l8', { draw(g, t, info) { dark(g, t); const f = Math.cos(Math.PI * ease.inOut(prog(t, 0.4, 1.2))); photoPhone(g, E.W / 2, 950, 1.0, selfie(f >= 0 ? 1 : -1)); g.save(); g.translate(E.W / 2, 950); g.scale(Math.abs(f), 1); g.restore();
  label(g, t, 0.1, 'FLIP THE CAMERA…', 470, { size: 64 }); label(g, t, wt('better', info, 1.6), 'BETTER?', 1385, { size: 80, color: S().ui.gold }); hook(g, info); } });
