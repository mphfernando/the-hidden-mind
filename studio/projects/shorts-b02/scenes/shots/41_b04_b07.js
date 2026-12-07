// shots/41_b04_b07.js — Shorts batch 02: B04 "was that my name?", B05 phantom buzz, B06 door hold, B07 elevator (native 9:16).
import { E, V, S, registerShot, mood, layer, backdrop, ease, prog, clamp, lerp, shake, seg, circle, ring, rr, poly, glow, alpha, shade, mix, text, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { street, streetGround } from '../sets/street.js';
import { cafe, cafeGround } from '../sets/cafe.js';
import { thoughtCloud, popIn } from '../sets/motifs.js';
import { wt, titleBackdrop, brainIcon, heartIcon } from '../sets/kit2.js';
import { phone } from '../sets/phone.js';
import { hook, label, pill, say, bigMilo, shareShot, milo, extra, rim, pop, voidStage, camOn, stamp, CY } from '../sets/vkit.js';
import { doorSet, elevator, researcher, GYd } from '../sets/b2kit.js';

const dark = (g, t) => { backdrop(g, ['#05080f', '#0b1424', '#101c30']); FX.dust(g, t, { count: 40, color: '#9fd8ff', a: 0.18 }); };
const WAVE = POSES.wave;

// ---------- B04 "WAS THAT MY NAME?" ----------
function room(g, t, o = {}) { const GY = cafeGround(), cam = camOn(E.W / 2 + 120 + (o.dx || 0), GY - 230, (o.z || 1.2) + 0.03 * t); const { M } = cafe(g, t, cam);
  layer(g, cam, 1, (g) => { extra(g, { x: E.W / 2 + 330, y: GY, s: 1.3, facing: -1, pose: breathe(o.callerPose || POSES.wave, t), expr: 'happy', rim: rim(M.practical) }, '#c0563f', 'ponytail');
    if (o.other) extra(g, { x: E.W / 2 - 400, y: GY, s: 1.3, facing: 1, pose: breathe(WAVE, t, 1, 3), expr: 'happy', rim: rim(M.practical) }, '#3a6ea5', 'cap');
    milo(g, { x: E.W / 2 - 60, y: GY, s: 1.35, facing: o.face ?? 1, pose: breathe(o.mp || POSES.stand, t), expr: o.me || 'smile', rim: rim(M.practical) }); }); return { GY }; }
registerShot('m1', { draw(g, t, info) { const tw = wt('wave', info, 2.6); room(g, t, { mp: t > tw ? WAVE : POSES.stand, me: t > tw ? 'happy' : 'surprised' }); say(g, t, 0.3, E.W / 2 + 280, 480, '"HEY, MI—!"', { side: -1, size: 50 }); hook(g, info); } });
registerShot('m2', { draw(g, t, info) { room(g, t, { mp: WAVE, me: 'shocked', other: true, dx: -150, z: 1.3 }); label(g, t, wt('someone', info, 1.3), 'NOT YOU.', 470, { size: 80, color: S().ui.accent }); hook(g, info); } });
registerShot('m3', { draw(g, t, info) { UI.blueprint(g); const c = UI.bpStroke(), tn = wt('noisy', info, 3.2);
  for (let i = 0; i < 28; i++) { const x = (i * 197) % E.W, y = 520 + (i * 131) % 700; text(g, ['blah', 'haha', '…', 'yeah', 'so', 'what?'][i % 6], x, y, { size: 34, color: alpha(c, 0.35), font: FONTS.ui, weight: 900 }); }
  brainIcon(g, E.W / 2, 900, 180, c, 7); const p = pop(t, 0.6); g.save(); g.translate(E.W / 2, 1200); g.scale(p, p); text(g, 'YOUR NAME', 0, 0, { size: 70, color: S().ui.gold, weight: 700, glow: 22, glowColor: alpha(S().ui.gold, 0.6) }); g.restore();
  label(g, t, tn, 'EVEN IN A NOISY ROOM', 470, { size: 54 }); hook(g, info); } });
registerShot('m4', { draw(g, t, info) { titleBackdrop(g, t, info, 'night'); const tc = wt('cocktail', info, 1.6); label(g, t, 0.1, 'PSYCHOLOGISTS CALL IT', 760, { size: 46, color: S().ui.cream });
  if (t > tc) { label(g, t, tc, 'THE COCKTAIL', 900, { size: 84 }); label(g, t, tc + 0.12, 'PARTY EFFECT', 1000, { size: 84 }); } hook(g, info); } });
registerShot('m5', { draw(g, t, info) { dark(g, t); bigMilo(g, t, E.W / 2, 1180, 230, 'surprised', { look: [Math.sin(t * 3), -0.3] });
  ['MILO!', 'MILES?', 'MY LOW…', 'MIMO?'].forEach((s, i) => { const p = pop(t, 0.3 + i * 0.6); if (p <= 0) return; const x = E.W / 2 + (i % 2 ? 230 : -230), y = 520 + Math.floor(i / 2) * 170; say(g, t, 0.3 + i * 0.6, x, y, s, { size: 46, side: i % 2 ? -1 : 1 }); });
  label(g, t, wt('close', info, 3.8), 'CLOSE ENOUGH = ALERT', 1430 - 50, { size: 46, color: S().ui.accent }); hook(g, info); } });
registerShot('m6', { draw(g, t, info) { UI.blueprint(g); brainIcon(g, E.W / 2, 900, 220, UI.bpStroke(), 7); const tg = wt('guard', info, 2.4);
  if (t > tg) { const p = pop(t, tg); g.save(); g.translate(E.W / 2, 900); g.scale(p, p); g.strokeStyle = S().ui.gold; g.lineWidth = 10; g.beginPath(); g.moveTo(0, -300); g.quadraticCurveTo(260, -260, 240, -20); g.quadraticCurveTo(200, 220, 0, 320); g.quadraticCurveTo(-200, 220, -240, -20); g.quadraticCurveTo(-260, -260, 0, -300); g.stroke(); g.restore(); }
  label(g, t, 0.1, 'NOT DRAMATIC', 470, { size: 62, color: S().ui.cream }); if (t > tg) label(g, t, tg, 'ON GUARD', 1330, { size: 80 }); hook(g, info); } });
registerShot('m7', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'TURNS AROUND', 'FOR EVERYONE']); hook(g, info); } });
registerShot('m8', { draw(g, t, info) { room(g, t, { callerPose: POSES.talk, me: 'surprised', face: Math.sin(t * 4) > 0 ? 1 : -1, z: 1.8 }); label(g, t, 0.2, 'WAIT…', 470, { size: 80, color: S().ui.cream }); hook(g, info); } });

// ---------- B05 THE PHANTOM BUZZ ----------
function pocket(g, t, buzz, o = {}) { dark(g, t); milo(g, { x: E.W / 2 - 60, y: 1420, s: 1.8, facing: 1, pose: breathe(o.pose || POSES.stand, t), expr: o.expr || 'surprised', look: [0.6, 0.6], rim: rim() });
  if (buzz) { const bx = E.W / 2 - 20, by = 1420 - 95 * 1.8; for (let i = 0; i < 3; i++) { const r = 40 + ((t * 160 + i * 40) % 120); g.strokeStyle = alpha(S().ui.accent, 1 - (r - 40) / 120); g.lineWidth = 6; g.beginPath(); g.arc(bx, by, r, -0.6, 0.6); g.stroke(); } } }
registerShot('z1', { draw(g, t, info) { pocket(g, t, true); label(g, t, 0.2, 'BZZT', 520, { size: 110, color: S().ui.accent }); hook(g, info); } });
registerShot('z2', { draw(g, t, info) { dark(g, t); phone(g, t, E.W / 2, CY + 100, 960, [], { name: 'NOTIFICATIONS' });
  ['NOTHING.', 'NO MESSAGE.', 'NO CALL.'].forEach((s, i) => label(g, t, wt(['nothing', 'message', 'call'][i], info, 0.1 + i * 0.9), s, 620 + i * 130, { size: 60, color: i ? S().ui.cream : S().ui.accent })); hook(g, info); } });
registerShot('z3', { draw(g, t, info) { titleBackdrop(g, t, info, 'night'); const tp = wt('phantom', info, 2.0); label(g, t, 0.1, 'NOT IMAGINING THINGS', 760, { size: 46, color: S().ui.cream });
  if (t > tp) { label(g, t, tp, 'PHANTOM', 900, { size: 96 }); label(g, t, tp + 0.12, 'VIBRATION', 1010, { size: 96 }); } hook(g, info); } });
registerShot('z4', { draw(g, t, info) { UI.blueprint(g); const tt = wt('two', info, 1.2); pill(g, t, 0.1, E.W / 2, 460, 'ONE STUDY: HOSPITAL STAFF', { size: 40, line: S().ui.gold });
  for (let i = 0; i < 3; i++) { const on = i < 2 && t > tt + i * 0.25; extra(g, { x: E.W / 2 + (i - 1) * 260, y: 1150, s: 1.2, facing: 1, pose: breathe(on ? POSES.phone : POSES.stand, t, 1, i), prop: on ? 'phone' : null, expr: on ? 'surprised' : 'neutral', rim: rim() }, on ? '#e9e4da' : '#5a6a7e');
    if (on) text(g, 'BZZT?', E.W / 2 + (i - 1) * 260, 760, { size: 40, color: S().ui.accent, font: FONTS.ui, weight: 900 }); }
  if (t > tt) label(g, t, tt, '2 IN 3 FELT IT', 1330, { size: 70 }); hook(g, info); } });
registerShot('z5', { draw(g, t, info) { pocket(g, t, t > wt('buzz', info, 4.6), { expr: 'thinking' }); thoughtCloud(g, E.W / 2 + 120, 520, 520, 180, { scale: popIn(t, 0.1), label: 'WAITING FOR A TEXT…', labelSize: 38 });
  label(g, t, wt('twitch', info, 3.6), 'TWITCH = BUZZ?', 720, { size: 58, color: S().ui.accent }); hook(g, info); } });
registerShot('z6', { draw(g, t, info) { UI.blueprint(g); brainIcon(g, E.W / 2, 950, 220, UI.bpStroke(), 7); glow(g, E.W / 2, 950, 300, S().ui.gold, 0.15 + 0.1 * Math.sin(t * 6));
  label(g, t, 0.2, 'SO READY FOR THE MESSAGE', 470, { size: 50, color: S().ui.cream }); label(g, t, wt('early', info, 3.0), 'IT HEARS IT EARLY', 1330, { size: 64 }); hook(g, info); } });
registerShot('z7', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'CHECKS THEIR PHONE', 'EVERY MINUTE']); hook(g, info); } });
registerShot('z8', { draw(g, t, info) { pocket(g, t, true, { expr: 'nervous' }); label(g, t, 0.2, 'DID YOURS', 470, { size: 70, color: S().ui.cream }); label(g, t, 0.4, 'JUST BUZZ?', 570, { size: 80 }); hook(g, info); } });

// ---------- B06 THE DOOR HOLD ----------
function hold(g, t, mx, o = {}) { const cam = camOn(E.W / 2 + 60, 1150, (o.z || 0.85) * 0.92 + 0.02 * t); const { GY } = doorSet(g, t, cam, { sign: false, dx: 380 });
  layer(g, cam, 1, (g) => { extra(g, { x: E.W / 2 + 230, y: GY, s: 1.4, facing: -1, pose: breathe({ ...POSES.stand, eF: [24, -170], hF: [50, -190] }, t), expr: o.he || 'smile', rim: rim('#ffe2b0', [-1, -0.3]) }, '#3a8a6a', 'cap');
    milo(g, { x: mx, y: GY, s: 1.4, facing: 1, pose: o.pose || walkPose(t * 6), expr: o.me || 'smile', rim: rim('#ffe2b0', [1, -0.3]) }); }); return { GY }; }
registerShot('q1', { draw(g, t, info) { hold(g, t, E.W / 2 - 470 + t * 40); label(g, t, 0.4, 'SO NICE!', 470, { size: 70 }); hook(g, info); } });
registerShot('q2', { draw(g, t, info) { hold(g, t, E.W / 2 - 440 + t * 40, { me: 'nervous', z: 0.85 }); UI.dimension(g, t, { x1: 120, y1: 1260, x2: E.W - 120, y2: 1260, str: 'SO FAR AWAY', start: 0.3 }); hook(g, info); } });
registerShot('q3', { draw(g, t, info) { hold(g, t, E.W / 2 - 420 + t * 160, { pose: walkPose(t * 10, { run: true }), me: 'nervous' }); label(g, t, wt('jog', info, 2.0), '*AWKWARD JOG*', 470, { size: 70 }); hook(g, info); } });
registerShot('q4', { draw(g, t, info) { voidStage(g, t, camOn(E.W / 2, 1100, 1), { spot: false }); bigMilo(g, t, E.W / 2, 1100, 290, 'confused'); label(g, t, 0.2, 'WHY DO I HAVE', 480, { size: 60, color: S().ui.cream }); label(g, t, 0.4, 'TO RUN?', 570, { size: 76 }); hook(g, info); } });
registerShot('q5', { draw(g, t, info) { titleBackdrop(g, t, info, 'night'); const tr = wt('reciprocity', info, 2.4); label(g, t, 0.1, 'A STRONG RULE CALLED', 780, { size: 46, color: S().ui.cream }); label(g, t, tr, 'RECIPROCITY', 920, { size: 96 }); hook(g, info); } });
registerShot('q6', { draw(g, t, info) { UI.blueprint(g); const tb = wt('back', info, 3.0); heartIcon(g, E.W / 2 - 220, 900, 90, S().ui.gold, 9); text(g, 'THEY GIVE', E.W / 2 - 220, 1060, { size: 40, color: S().ui.cream, font: FONTS.ui, weight: 900 });
  const u = ease.inOut(prog(t, 0.4, tb)); seg(g, [[E.W / 2 - 80, 900], [lerp(E.W / 2 - 80, E.W / 2 + 120, u), 900]], 10, S().ui.cream); if (u > 0.9) poly(g, [[E.W / 2 + 150, 900], [E.W / 2 + 110, 870], [E.W / 2 + 110, 930]], S().ui.cream);
  if (t > tb) { heartIcon(g, E.W / 2 + 240, 900, 90, S().ui.accent, 9); text(g, 'YOU REPAY. FAST.', E.W / 2 + 240, 1060, { size: 40, color: S().ui.accent, font: FONTS.ui, weight: 900 }); }
  label(g, t, 0.1, 'PRESSURE TO PAY IT BACK', 470, { size: 52 }); hook(g, info); } });
registerShot('q7', { draw(g, t, info) { hold(g, t, E.W / 2 + 20 + t * 60, { pose: walkPose(t * 10, { run: true }), me: 'nervous', z: 1.25 }); stamp(g, t, wt('cardio', info, 1.8), E.W / 2, 520, 'KINDNESS = CARDIO', { size: 52 }); hook(g, info); } });
registerShot('q8', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'HOLDS THE DOOR', 'WAY TOO EARLY']); hook(g, info); } });
registerShot('q9', { draw(g, t, info) { hold(g, t, E.W / 2 - 470, { pose: POSES.stand, me: 'nervous' }); label(g, t, 0.3, 'OH NO…', 470, { size: 80, color: S().ui.cream }); hook(g, info); } });

// ---------- B07 THE ELEVATOR ----------
const RIDERS = [[-360, '#c0563f', 'ponytail'], [-180, '#4a5066', 'none'], [180, '#3a6ea5', 'cap'], [360, '#5a5a4a', 'none']];
function lift(g, t, o = {}) { const cam = camOn(E.W / 2, 1050, (o.z || 1.05) + 0.02 * t); const { GY } = elevator(g, t, cam, { doors: o.doors, floor: o.floor });
  if (o.doors == null || o.doors < 1) layer(g, cam, 1, (g) => { RIDERS.forEach(([dx, c, hd], i) => extra(g, { x: E.W / 2 + dx, y: GY, s: 1.3, facing: dx > 0 ? -1 : 1, pose: breathe(POSES.stand, t, 1, i), expr: 'neutral', look: o.up ? [0, -1] : (o.glance && i === 1 ? [1, 0] : [0, 0.2]), rim: rim('#fff3d6') }, c, hd));
    milo(g, { x: E.W / 2, y: GY, s: 1.35, facing: 1, pose: breathe(POSES.stand, t), expr: o.me || 'nervous', look: o.up ? [0, -1] : [Math.sin(t * 1.5) * 0.8, 0], rim: rim('#fff3d6') }); }); return { GY }; }
registerShot('e1', { draw(g, t, info) { lift(g, t, { doors: 0.9 * ease.inOut(prog(t, 0.2, 1.8)), z: 1.05 }); hook(g, info); } });
registerShot('e2', { draw(g, t, info) { lift(g, t); label(g, t, wt('five', info, 0.1), '5 STRANGERS', 520, { size: 64 }); if (t > wt('silence', info, 1.6)) label(g, t, wt('silence', info, 1.6), 'TOTAL SILENCE', 620, { size: 58, color: S().ui.cream }); hook(g, info); } });
registerShot('e3', { draw(g, t, info) { lift(g, t, { up: true, floor: String(3 + Math.floor(t * 1.2)) }); hook(g, info); } });
registerShot('e4', { draw(g, t, info) { voidStage(g, t, camOn(E.W / 2, 1100, 1), { spot: false }); bigMilo(g, t, E.W / 2, 1100, 290, 'nervous', { look: [0, -1] }); label(g, t, 0.2, 'WHY SO WEIRD?', 520, { size: 72 }); hook(g, info); } });
registerShot('e5', { draw(g, t, info) { researcher(g, t, info, 'ERVING GOFFMAN', { role: 'SOCIOLOGIST', at: 0.1, outfit: { top: 'suit', color: '#5a4a3e', head: 'none', legs: '#2c3040' } });
  const tc = wt('civil', info, 2.6); if (t > tc) { label(g, t, tc, 'CIVIL', 1200 - 800, { size: 84 }); label(g, t, tc + 0.12, 'INATTENTION', 1300 - 800, { size: 84 }); } hook(g, info); } });
registerShot('e6', { draw(g, t, info) { const tl = wt('away', info, 1.6); lift(g, t, { glance: t < tl, up: t > tl, z: 1.25 });
  label(g, t, 0.2, 'NOTICE…', 470, { size: 64, color: S().ui.cream }); if (t > tl) label(g, t, tl, '…LOOK AWAY', 560, { size: 64 }); label(g, t, wt('threat', info, 3.6), '= NOT A THREAT', 1330, { size: 56, color: S().ui.good || S().ui.gold }); hook(g, info); } });
registerShot('e7', { draw(g, t, info) { lift(g, t, { up: true, z: 1.4, floor: '9' }); label(g, t, wt('safe', info, 1.0), 'A SAFE PLACE TO LOOK', 560, { size: 56 }); hook(g, info); } });
registerShot('e8', { draw(g, t, info) { dark(g, t); pill(g, t, 0.1, E.W / 2, 700, 'AWKWARD', { size: 64, cross: prog(t, 0.5, 0.9) }); label(g, t, wt('polite', info, 1.1), 'POLITE', 950, { size: 120, color: S().ui.good || S().ui.gold }); hook(g, info); } });
registerShot('e9', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'ALWAYS TALKS', 'IN ELEVATORS']); hook(g, info); } });
registerShot('e10', { draw(g, t, info) { lift(g, t, { doors: 0, z: 1.05, me: 'smile' }); label(g, t, wt('floor', info, 0.8), 'WHICH FLOOR?', 560, { size: 68 }); hook(g, info); } });
