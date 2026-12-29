// shots/40_b01_b03.js — Shorts batch 02: B01 the hug, B02 the door, B03 the trip (native 9:16).
import { E, V, S, registerShot, mood, layer, backdrop, ease, prog, clamp, lerp, shake, seg, circle, ring, rr, poly, glow, alpha, shade, mix, text, FONTS } from '/engine/core.js';
import { POSES, posesAt, breathe, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { street, streetGround } from '../sets/street.js';
import { stage, stageGround, audience } from '../sets/stage.js';
import { thoughtCloud, popIn } from '../sets/motifs.js';
import { wt, titleBackdrop } from '../sets/kit2.js';
import { hook, label, pill, say, bigMilo, shareShot, milo, extra, rim, pop, voidStage, camOn, stamp, CY } from '../sets/vkit.js';
import { doorSet, researcher, GYd } from '../sets/b2kit.js';

const HUG = { ...POSES.stand, eF: [40, -170], hF: [70, -160], eB: [36, -168], hB: [66, -156] }, SHAKE = { ...POSES.stand, eF: [24, -140], hF: [48, -124] };
const FRIEND = (g, o) => extra(g, o, '#3a8a6a', 'cap');
function street2(g, t, z, dx = 0) { const GY = streetGround(), cam = camOn(E.W / 2 + dx, GY - 200, z * 1.4); const { M } = street(g, t, cam); return { cam, M, GY }; }
function pair(g, t, info, mp, fp, o = {}) { const { cam, M, GY } = street2(g, t, o.z || 1.45); layer(g, cam, 1, (g) => {
  FRIEND(g, { x: E.W / 2 + (o.gap ?? 120), y: GY, s: 1.4, facing: -1, pose: breathe(fp, t, 1, 2), expr: o.fe || 'smile', rim: rim(M.rim, [-1, -0.4]) });
  milo(g, { x: E.W / 2 - (o.gap ?? 120), y: GY, s: 1.4, facing: 1, pose: breathe(mp, t), expr: o.me || 'happy', rim: rim(M.rim, [1, -0.4]) }); }); }

// ---------- B01 THE HUG ----------
registerShot('h1', { draw(g, t, info) { pair(g, t, info, posesAt(t, [[0, POSES.stand], [0.4, HUG]]), POSES.stand, { gap: 200 }); label(g, t, 0.6, 'HUG?', 470); hook(g, info); } });
registerShot('h2', { draw(g, t, info) { pair(g, t, info, HUG, posesAt(t, [[0, POSES.stand], [0.3, SHAKE]]), { gap: 160 }); label(g, t, 0.4, 'HANDSHAKE?', 470, { color: S().ui.accent }); hook(g, info); } });
registerShot('h3', { draw(g, t, info) { pair(g, t, info, { ...HUG, hF: [60, -110], eF: [34, -140] }, SHAKE, { gap: 90, z: 1.8, me: 'shocked', fe: 'surprised' });
  const [sx, sy] = shake(t, 4, 20); label(g, t, wt('stomach', info, 2.0), '…STOMACH.', 470 + sy, { size: 70, color: S().ui.accent }); hook(g, info); } });
registerShot('h4', { draw(g, t, info) { voidStage(g, t, camOn(E.W / 2, 1100, 1), { spot: false }); bigMilo(g, t, E.W / 2, 1100, 300, 'confused'); label(g, t, 0.2, 'WHY DOES THIS', 470, { size: 60, color: S().ui.cream }); label(g, t, 0.4, 'KEEP HAPPENING?', 560, { size: 64 }); hook(g, info); } });
registerShot('h5', { draw(g, t, info) { const cam = camOn(E.W / 2, 1150, 1.1); voidStage(g, t, cam, { spotC: '#bfefff' }); const p = Math.sin(t * 2.2) > 0 ? POSES.wave : POSES.stand;
  milo(g, { x: E.W / 2 - 200, y: 1400, s: 1.4, facing: 1, pose: breathe(p, t), expr: 'smile', rim: rim() }); FRIEND(g, { x: E.W / 2 + 200, y: 1400, s: 1.4, facing: -1, pose: breathe(p, t), expr: 'smile', rim: rim() });
  for (const s of [-1, 1]) { g.strokeStyle = alpha(S().ui.gold, 0.8); g.lineWidth = 6; g.beginPath(); g.arc(E.W / 2, 900, 120, s > 0 ? -2.6 : 0.5, s > 0 ? -0.5 : 2.6); g.stroke(); }
  label(g, t, wt('copy', info, 1.6), 'WE COPY EACH OTHER', 470, { size: 58 }); hook(g, info); } });
registerShot('h6', { draw(g, t, info) { titleBackdrop(g, t, info, 'night'); const tc = wt('chameleon', info, 1.6); label(g, t, 0.1, 'PSYCHOLOGISTS CALL IT', 760, { size: 46, color: S().ui.cream });
  if (t > tc) { label(g, t, tc, 'THE CHAMELEON', 900, { size: 84 }); label(g, t, tc + 0.12, 'EFFECT', 1000, { size: 84 }); } hook(g, info); } });
registerShot('h7', { draw(g, t, info) { pair(g, t, info, { ...HUG, hF: [56, -150] }, { ...SHAKE, hF: [40, -130] }, { gap: 150, me: 'nervous', fe: 'nervous' });
  for (const s of [-1, 1]) { const p = pop(t, 0.3 + (s + 1) * 0.15); if (p > 0) text(g, '?', E.W / 2 + s * 150, 760, { size: 120 * p, color: S().ui.gold, weight: 700 }); }
  label(g, t, wt('leads', info, 3.8), 'NOBODY LEADS', 470, { size: 66, color: S().ui.accent }); hook(g, info); } });
registerShot('h8', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'ALWAYS GOES', 'FOR THE HUG']); hook(g, info); } });
registerShot('h9', { draw(g, t, info) { pair(g, t, info, { ...HUG, hF: [40, -140] }, { ...SHAKE, hF: [36, -136] }, { gap: 180, me: 'nervous' }); label(g, t, 0.3, 'GOODBYE…', 470, { size: 66, color: S().ui.cream }); hook(g, info); } });

// ---------- B02 THE DOOR ----------
function door(g, t, info, o = {}) { const cam = camOn(E.W / 2 + 40, 1060, (o.z || 1.25) + 0.03 * t); const { GY } = doorSet(g, t, cam, { sign: o.sign, handleLeft: o.handleLeft });
  if (o.milo !== false) layer(g, cam, 1, (g) => milo(g, { x: E.W / 2 - 170 + (o.lean || 0), y: GY, s: 1.4, facing: 1, pose: breathe(o.pose || { ...POSES.reach }, t), expr: o.expr || 'determined', rim: rim('#ffe2b0', [1, -0.3]) })); return { cam }; }
registerShot('o1', { draw(g, t, info) { const th = wt('hard', info, 1.5), [sx, sy] = t > th ? shake(t, 10 * (1 - prog(t, th, th + 0.5)), 30) : [0, 0]; g.save(); g.translate(sx, sy);
  door(g, t, info, { expr: t > th ? 'shocked' : 'determined', lean: t > th ? 30 : 0 }); g.restore(); if (t > th) label(g, t, th, 'PUSH!', 470, { size: 90, color: S().ui.accent }); hook(g, info); } });
registerShot('o2', { draw(g, t, info) { door(g, t, info, { expr: 'nervous', pose: POSES.shrug, z: 1.4 }); label(g, t, wt('might', info, 1.1), 'IT MIGHT NOT BE YOU', 470, { size: 58 }); hook(g, info); } });
registerShot('o3', { draw(g, t, info) { researcher(g, t, info, 'DON NORMAN', { role: 'DESIGNER', at: wt('don', info, 1.0) - 0.1 }); label(g, t, wt('badly', info, 3.4), 'BADLY DESIGNED DOORS', 1250 - 820, { size: 50, color: S().ui.accent }); hook(g, info); } });
registerShot('o4', { draw(g, t, info) { door(g, t, info, { milo: false, z: 1.35 }); const tp = wt('push', info, 3.0);
  UI.callout(g, t, { at: [E.W / 2 + 230, 880], to: [E.W / 2 + 330, 640], str: 'HANDLE: "PULL"', start: wt('handle', info, 0.3) - 0.1, color: S().ui.gold });
  if (t > tp) { const p = pop(t, tp); g.save(); g.translate(E.W / 2 + 60, 1120); g.scale(p, p); seg(g, [[-160, 0], [140, 0]], 18, S().ui.accent); poly(g, [[170, 0], [120, -40], [120, 40]], S().ui.accent); text(g, 'WANTS A PUSH', 0, 80, { size: 44, color: S().ui.accent, font: FONTS.ui, weight: 900 }); g.restore(); } hook(g, info); } });
registerShot('o5', { draw(g, t, info) { titleBackdrop(g, t, info, 'night'); label(g, t, 0.1, 'PEOPLE CALL THEM', 780, { size: 46, color: S().ui.cream }); label(g, t, wt('norman', info, 1.6), 'NORMAN DOORS', 920, { size: 96 }); hook(g, info); } });
registerShot('o6', { draw(g, t, info) { door(g, t, info, { milo: false, z: 1.25 }); const tl = wt('lying', info, 3.2);
  if (t > tl) { const p = pop(t, tl); g.save(); g.translate(E.W / 2 + 60, 720); g.scale(p, p); circle(g, -40, 0, 14, '#1a1420'); circle(g, 40, 0, 14, '#1a1420'); rr(g, 0, 20, 220 * ease.out(prog(t, tl, tl + 0.8)), 22, 11); g.fillStyle = '#e0b080'; g.fill(); g.restore();
    label(g, t, tl, 'THE DOOR IS LYING', 470, { size: 62, color: S().ui.accent }); } else label(g, t, 0.2, 'NOT YOUR FAULT', 470, { size: 62 }); hook(g, info); } });
registerShot('o7', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'FIGHTS EVERY DOOR']); hook(g, info); } });
registerShot('o8', { draw(g, t, info) { door(g, t, info, { sign: '???', expr: 'confused', pose: POSES.think }); pill(g, t, 0.3, E.W / 2 - 200, 520, 'PUSH', { size: 56 }); pill(g, t, 0.55, E.W / 2 + 200, 520, 'PULL', { size: 56, line: S().ui.gold }); hook(g, info); } });

// ---------- B03 THE TRIP ----------
function walk(g, t, info, x, o = {}) { const { cam, M, GY } = street2(g, t, o.z || 1.45, o.dx || 0); layer(g, cam, 1, (g) => {
  rr(g, E.W / 2 - 60, GY - 14, 90, 14, 4); g.fillStyle = '#5a6070'; g.fill();
  if (o.crowd) [[-360, '#6a4a5a'], [380, '#4a5066']].forEach(([dx, c], i) => extra(g, { x: E.W / 2 + dx, y: GY, s: 1.3, facing: dx > 0 ? -1 : 1, pose: breathe(o.phones ? POSES.phone : POSES.relaxed, t, 1, i), prop: o.phones ? 'phone' : null, expr: o.phones ? 'neutral' : 'surprised', look: o.phones ? [0.5, 0.6] : [0, 0], rim: rim(M.rim) }, c));
  milo(g, { x, y: GY, s: 1.4, facing: 1, pose: o.pose || walkPose(t * 6), rot: o.rot || 0, expr: o.expr || 'smile', rim: rim(M.rim, [1, -0.4]) }); }); }
registerShot('r1', { draw(g, t, info) { const tt = wt('trip', info, 0.3), f = ease.out(prog(t, tt, tt + 0.4)) * (1 - ease.inOut(prog(t, 1.0, 1.6)));
  walk(g, t, info, lerp(E.W / 2 - 300, E.W / 2 + 40, clamp(t / 1.6)), { rot: 0.5 * f, pose: f > 0.2 ? POSES.fall : walkPose(t * 6), expr: f > 0.2 ? 'shocked' : 'smile' }); if (f > 0.2) label(g, t, tt + 0.1, 'WHOA—', 470, { size: 80, color: S().ui.accent }); hook(g, info); } });
registerShot('r2', { draw(g, t, info) { const tj = wt('jogging', info, 1.0); walk(g, t, info, lerp(E.W / 2, E.W / 2 + 240, clamp(t / info.dur)), { pose: t > tj ? walkPose(t * 9, { run: true }) : POSES.stand, expr: t > tj ? 'smirk' : 'nervous', crowd: true });
  if (t > tj) label(g, t, tj, '*CASUAL JOG*', 470, { size: 64 }); hook(g, info); } });
registerShot('r3', { draw(g, t, info) { voidStage(g, t, camOn(E.W / 2, 1100, 1), { spot: false }); bigMilo(g, t, E.W / 2, 1100, 300, 'nervous', { face: { brows: 'angry' } }); label(g, t, 0.1, 'WHY?', 520, { size: 130 }); hook(g, info); } });
registerShot('r4', { draw(g, t, info) { researcher(g, t, info, 'ERVING GOFFMAN', { role: 'SOCIOLOGIST', at: wt('erving', info, 0.9) - 0.1, outfit: { top: 'suit', color: '#5a4a3e', head: 'none', legs: '#2c3040' } });
  label(g, t, wt('face', info, 3.6), 'FACE-WORK', 1250 - 840, { size: 80 }); hook(g, info); } });
registerShot('r5', { draw(g, t, info) { const cam = camOn(E.W / 2, stageGround() - 260, 1.5 + 0.03 * t); const { GY } = stage(g, t, cam, { lights: 0, spot: 1 });
  layer(g, cam, 1, (g) => milo(g, { x: E.W / 2, y: GY, s: 1.5, facing: 1, pose: breathe(POSES.cheer, t), expr: 'happy', rim: rim('#fff3d6') })); audience(g, t, { eyes: 0.8 });
  label(g, t, wt('performances', info, 0.6), 'LITTLE PERFORMANCES', 470, { size: 58 }); hook(g, info); } });
registerShot('r6', { draw(g, t, info) { walk(g, t, info, E.W / 2 + 40 + t * 60, { pose: walkPose(t * 9, { run: true }), expr: 'smirk', crowd: true }); label(g, t, wt('strangers', info, 2.2), 'FOR THE STRANGERS', 470, { size: 60 }); hook(g, info); } });
registerShot('r7', { draw(g, t, info) { walk(g, t, info, E.W / 2 + 40, { pose: POSES.stand, expr: 'nervous', crowd: true, phones: true }); label(g, t, wt('forgotten', info, 1.0), 'ALREADY FORGOTTEN', 470, { size: 62, color: S().ui.accent }); hook(g, info); } });
registerShot('r8', { draw(g, t, info) { shareShot(g, t, info, ['THE FRIEND WHO', 'JOGS IT OFF']); hook(g, info); } });
registerShot('r9', { draw(g, t, info) { walk(g, t, info, lerp(E.W / 2 - 150, E.W / 2 - 20, clamp(t / info.dur)), { expr: 'smile' }); label(g, t, 0.5, 'WATCH THE CURB…', 470, { size: 60, color: S().ui.cream }); hook(g, info); } });
