// sets/b2kit.js — batch 02 sets (9:16): glass door with PULL sign, elevator, podium stage, video-call grid, researcher card.
import { E, V, S, mood, layer, backdrop, ease, prog, clamp, lerp, rr, seg, circle, ring, poly, glow, alpha, shade, mix, linGrad, text, FONTS } from '/engine/core.js';
import { POSES, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { drawChar } from '../accessories.js';
import { camOn, voidStage, titleBackdrop } from './kit2.js';
import { milo, extra, rim, pill, label } from './vkit.js';

export const GYd = 1400;
// a shop entrance: wall, glass door with a handle and a sign (PULL), lit interior behind
export function doorSet(g, t, cam, o = {}) {
  layer(g, cam, 0.5, (g) => { backdrop(g, ['#0e1626', '#18243a']); g.fillStyle = '#1c2638'; g.fillRect(-E.W, -E.H, E.W * 3, GYd + E.H);
    const dx = E.W / 2 + (o.dx ?? 60), w = 380, h = 760, x = dx - w / 2, y = GYd - h;
    rr(g, x - 24, y - 24, w + 48, h + 24, 8); g.fillStyle = '#2a3446'; g.fill();
    g.fillStyle = 'rgba(160,220,255,.16)'; g.fillRect(x, y, w, h); glow(g, dx, y + h * 0.4, 360, '#ffe2b0', 0.25);
    g.strokeStyle = '#8a9ab0'; g.lineWidth = 10; g.strokeRect(x, y, w, h);
    const hx = o.handleLeft ? x + 50 : x + w - 50; rr(g, hx - 10, y + h * 0.42, 20, 170, 10); g.fillStyle = '#c9d2e8'; g.fill();
    if (o.sign !== false) { rr(g, dx - 90, y + 140, 180, 70, 10); g.fillStyle = '#f2efe8'; g.fill(); text(g, o.sign || 'PULL', dx, y + 178, { size: 44, color: '#c0392b', font: FONTS.ui, weight: 900 }); }
    g.fillStyle = '#0e1420'; g.fillRect(-E.W, GYd, E.W * 3, E.H); });
  return { GY: GYd };
}
// inside an elevator: steel walls, floor display above the doors, people placed by the shot
export function elevator(g, t, cam, o = {}) {
  layer(g, cam, 0.6, (g) => { backdrop(g, ['#1a1e26', '#2a2e38']); g.fillStyle = linGrad(g, 0, 0, E.W, 0, ['#2e333e', '#4a505c', '#2e333e']); g.fillRect(-E.W, -E.H, E.W * 3, GYd + E.H);
    for (let i = -3; i < 8; i++) seg(g, [[E.W / 2 - 900 + i * 180, 200], [E.W / 2 - 900 + i * 180, GYd]], 3, 'rgba(0,0,0,.25)');
    rr(g, E.W / 2 - 170, 330, 340, 120, 14); g.fillStyle = '#05070c'; g.fill(); text(g, o.floor || '7', E.W / 2, 392, { size: 84, color: '#ff8a4a', font: FONTS.ui, weight: 900, glow: 18, glowColor: 'rgba(255,138,74,.7)' });
    poly(g, [[E.W / 2 + 110, 365], [E.W / 2 + 140, 400], [E.W / 2 + 80, 400]], '#ff8a4a');
    glow(g, E.W / 2, 200, 700, '#fff3d6', 0.2); g.fillStyle = '#20242c'; g.fillRect(-E.W, GYd, E.W * 3, E.H);
    if (o.doors != null) { const c = clamp(o.doors), half = E.W / 2 * c; g.fillStyle = '#6a707c'; g.fillRect(-E.W, 0, E.W + half, GYd); g.fillRect(E.W - half, 0, E.W * 2, GYd);
      if (c > 0.98) seg(g, [[E.W / 2, 0], [E.W / 2, GYd]], 4, '#3a3e48'); } });
  return { GY: GYd };
}
// stage with podium + audience heads
export function podium(g, t, cam, o = {}) {
  layer(g, cam, 0.5, (g) => { backdrop(g, ['#0a0e18', '#141c30']); FX.lightCone(g, E.W / 2, -100, { angle: Math.PI / 2, spread: 0.45, len: GYd + 200, color: '#fff3d6', a: 0.16 }); g.fillStyle = '#1a1420'; g.fillRect(-E.W, GYd, E.W * 3, E.H); });
  return { GY: GYd };
}
export function podiumFront(g) { poly(g, [[E.W / 2 - 160, GYd - 330], [E.W / 2 + 160, GYd - 330], [E.W / 2 + 130, GYd], [E.W / 2 - 130, GYd]], '#3a2a24'); rr(g, E.W / 2 - 180, GYd - 350, 360, 30, 8); g.fillStyle = '#5a3a2a'; g.fill();
  for (let i = 0; i < 9; i++) { const x = E.W / 2 - 480 + i * 120; circle(g, x, GYd + 330, 46, '#0a0c14'); g.fillStyle = '#0a0c14'; g.beginPath(); g.ellipse(x, GYd + 420, 70, 60, 0, Math.PI, 0); g.fill(); } }
// video call grid of tiles; drawTile(g, i, x, y, w, h)
export function callGrid(g, t, n, drawTile, o = {}) { const cols = 2, w = 440, h = 320, gap = 30, x0 = E.W / 2 - w - gap / 2, y0 = o.y ?? 420;
  rr(g, x0 - 30, y0 - 30, w * 2 + gap + 60, Math.ceil(n / cols) * (h + gap) + 30, 24); g.fillStyle = '#0c1018'; g.fill();
  for (let i = 0; i < n; i++) { const x = x0 + (i % cols) * (w + gap), y = y0 + Math.floor(i / cols) * (h + gap); g.save(); rr(g, x, y, w, h, 14); g.clip(); g.fillStyle = '#26344a'; g.fillRect(x, y, w, h); drawTile(g, i, x, y, w, h); g.restore();
    if (o.hl === i) { rr(g, x, y, w, h, 14); g.strokeStyle = S().ui.gold; g.lineWidth = 7; g.stroke(); } } }
// a researcher (generic figure, no likeness) with a name tag
export function researcher(g, t, info, name, o = {}) { const cam = camOn(E.W / 2, 1150, 1.1 + 0.03 * t); voidStage(g, t, cam, { spotC: '#ffe2bd' });
  drawChar(g, { x: E.W / 2, y: 1400, s: 1.5, facing: 1, outfit: o.outfit || { top: 'suit', color: '#4a5a6e', head: 'none', face: 'glasses', legs: '#2c3040' }, pose: breathe(o.pose || POSES.explain, t), expr: 'smile', rim: rim('#ffe2bd') }, [], {});
  pill(g, t, o.at ?? 0.2, E.W / 2, 560, name, { size: 46, line: S().ui.accent }); if (o.role) text(g, o.role, E.W / 2, 650, { size: 34, color: alpha(S().ui.cream, 0.8), font: FONTS.ui, weight: 900, spacing: 3 }); }
