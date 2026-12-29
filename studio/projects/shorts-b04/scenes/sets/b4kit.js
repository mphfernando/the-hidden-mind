// sets/b4kit.js — batch 04 (everyday cringe), 9:16: classroom, meeting table, phone photo, hand, music notes, nose.
import { E, S, layer, backdrop, ease, prog, clamp, lerp, rr, seg, circle, ring, poly, glow, alpha, shade, text, FONTS } from '/engine/core.js';
import { POSES, breathe } from '/engine/rig2d.js';
import { milo, extra, rim } from './vkit.js';

export const GYc = 1400;
// classroom: whiteboard + teacher on the right, Milo at a desk on the left
export function classroom(g, t, cam, o = {}) {
  layer(g, cam, 0.5, (g) => { backdrop(g, ['#16202e', '#1f2a3a']); g.fillStyle = '#243042'; g.fillRect(-E.W, -E.H, E.W * 3, GYc + E.H);
    rr(g, E.W / 2 - 20, GYc - 700, 520, 220, 10); g.fillStyle = '#e8eef2'; g.fill(); g.strokeStyle = '#8a96a8'; g.lineWidth = 12; g.stroke();
    text(g, 'A + B = ?', E.W / 2 + 240, GYc - 600, { size: 56, color: '#3a6ea5', weight: 700 }); seg(g, [[E.W / 2 + 100, GYc - 540], [E.W / 2 + 380, GYc - 540]], 6, '#c0392b');
    g.fillStyle = '#1a1420'; g.fillRect(-E.W, GYc, E.W * 3, E.H); });
  return { GY: GYc };
}
export function desk(g, x, GY, s = 1) { g.save(); g.translate(x, GY); g.scale(s, s); rr(g, -150, -190, 300, 26, 6); g.fillStyle = '#8a6a4a'; g.fill(); seg(g, [[-130, -164], [-130, 0]], 10, '#5a4a3a'); seg(g, [[130, -164], [130, 0]], 10, '#5a4a3a'); g.restore(); }
// meeting room: a row of people standing behind a long table (legs hidden)
export function meeting(g, t, cam, people, o = {}) {
  layer(g, cam, 0.5, (g) => { backdrop(g, ['#141c2a', '#1d2738']); g.fillStyle = '#212c3e'; g.fillRect(-E.W, -E.H, E.W * 3, GYc + E.H); glow(g, E.W / 2, GYc - 700, 600, '#ffd98a', 0.08); g.fillStyle = '#1a1420'; g.fillRect(-E.W, GYc, E.W * 3, E.H); });
  layer(g, cam, 1, (g) => { people.forEach((p, i) => (p.milo ? milo : extra)(g, { x: p.x, y: GYc, s: 1.45, facing: p.f || 1, pose: breathe(p.pose || POSES.stand, t, 1, i), expr: p.expr || 'neutral', talk: p.talk || 0, rim: rim('#ffd98a') }, p.c, p.hd));
    rr(g, -200, GYc - 160, E.W + 400, 36, 8); g.fillStyle = '#6a4e3a'; g.fill(); g.fillStyle = '#4a3628'; g.fillRect(-200, GYc - 124, E.W + 400, 124); o.top?.(g); });
  return { GY: GYc };
}
// phone held up showing a photo; inner(g, x, y, w, h) draws the photo contents
export function photoPhone(g, x, y, s, inner, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  rr(g, -190, -360, 380, 720, 44); g.fillStyle = '#10131c'; g.fill(); g.strokeStyle = '#3a4258'; g.lineWidth = 8; g.stroke();
  g.save(); rr(g, -170, -320, 340, 600, 20); g.clip(); g.fillStyle = o.bg || '#8fb8d8'; g.fillRect(-170, -320, 340, 600); inner?.(g, 0, -20, 340, 600); g.restore();
  rr(g, -50, -345, 100, 14, 7); g.fillStyle = '#2a3040'; g.fill(); g.restore(); }
// cartoon open hand (palm up), finger wiggle = k
export function hand(g, x, y, s, col = '#e0b896', k = 0) { g.save(); g.translate(x, y); g.scale(s, s);
  for (let i = 0; i < 4; i++) { const a = -0.5 + i * 0.32, w = Math.sin(k * 8 + i) * 0.06 * (k > 0); g.save(); g.rotate(a + w); rr(g, -18, -170, 36, 120, 18); g.fillStyle = col; g.fill(); g.restore(); }
  g.save(); g.rotate(-1.35); rr(g, -18, -130, 36, 90, 18); g.fillStyle = col; g.fill(); g.restore(); g.beginPath(); g.ellipse(10, -20, 85, 75, 0, 0, 7); g.fillStyle = col; g.fill(); rr(g, -40, 30, 100, 120, 20); g.fill(); g.restore(); }
export function feather(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(60, -140, 10, -280); g.quadraticCurveTo(-40, -140, 0, 0); g.fillStyle = '#f2efe8'; g.fill(); seg(g, [[0, 0], [8, -270]], 4, '#b0a890'); g.restore(); }
export function note(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.ellipse(0, 0, 26, 18, -0.4, 0, 7); g.fillStyle = col; g.fill(); seg(g, [[22, -6], [22, -110], [70, -90]], 8, col); g.restore(); }
export function nose(g, x, y, s, col = '#e0b896') { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(0, -160); g.quadraticCurveTo(70, 20, 80, 60); g.quadraticCurveTo(0, 100, -80, 60); g.quadraticCurveTo(-70, 20, 0, -160); g.fillStyle = col; g.fill();
  g.beginPath(); g.ellipse(-30, 62, 16, 9, 0.3, 0, 7); g.ellipse(30, 62, 16, 9, -0.3, 0, 7); g.fillStyle = shade(col, -0.35); g.fill(); g.restore(); }
// wavy smell lines rising from (x,y); a = opacity
export function smell(g, x, y, t, a = 1, col = '#b8e986') { for (let i = 0; i < 3; i++) { g.strokeStyle = alpha(col, a * 0.8); g.lineWidth = 8; g.lineCap = 'round'; g.beginPath();
  for (let k = 0; k <= 20; k++) { const u = k / 20; g.lineTo(x + (i - 1) * 60 + Math.sin(u * 9 + t * 4 + i) * 18, y - u * 220); } g.stroke(); } }
