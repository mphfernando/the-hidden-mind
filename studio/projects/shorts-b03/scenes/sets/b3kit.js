// sets/b3kit.js — batch 03 (holidays & New Year), 9:16: living room with tree, gifts, candle, calendar, fireworks, curve graph.
import { E, V, S, mood, layer, backdrop, ease, prog, clamp, lerp, rr, seg, circle, ring, poly, glow, alpha, shade, mix, linGrad, text, FONTS } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { camOn } from './kit2.js';

export const GYr = 1400;
// cosy living room at night: window with snow (left), decorated tree (right), warm lamp glow
export function xmasRoom(g, t, cam, o = {}) {
  layer(g, cam, 0.5, (g) => { backdrop(g, ['#141826', '#1e2236']); g.fillStyle = '#23283c'; g.fillRect(-E.W, -E.H, E.W * 3, GYr + E.H);
    const wx = E.W / 2 - 430, wy = GYr - 860; rr(g, wx, wy, 360, 440, 10); g.fillStyle = '#0a1426'; g.fill(); for (let i = 0; i < 40; i++) { const x = wx + 20 + (i * 83 % 320), y = wy + ((i * 61 + t * 60 * (1 + i % 3)) % 430); circle(g, x, y, 3 + i % 3, alpha('#ffffff', 0.7)); }
    g.strokeStyle = '#3a3248'; g.lineWidth = 14; g.strokeRect(wx, wy, 360, 440); seg(g, [[wx + 180, wy], [wx + 180, wy + 440]], 8, '#3a3248');
    glow(g, E.W / 2, GYr - 600, 700, '#ffb070', 0.12);
    if (o.tree !== false) { const tx = E.W / 2 + 330; for (let k = 0; k < 4; k++) poly(g, [[tx, GYr - 820 + k * 150], [tx - 120 - k * 45, GYr - 600 + k * 150], [tx + 120 + k * 45, GYr - 600 + k * 150]], shade('#1f6a4a', -k * 0.05));
      rr(g, tx - 26, GYr - 160, 52, 160, 6); g.fillStyle = '#4a2e22'; g.fill(); poly(g, [[tx, GYr - 880], [tx + 22, GYr - 830], [tx - 22, GYr - 830]], '#ffd84a'); glow(g, tx, GYr - 850, 90, '#ffd84a', 0.4);
      for (let i = 0; i < 18; i++) { const u = i / 18, x = tx + Math.sin(i * 2.4) * (40 + u * 180), y = GYr - 780 + u * 600, on = (Math.sin(t * 3 + i) + 1) / 2; circle(g, x, y, 9, ['#ff6f61', '#ffd84a', '#3de0ff', '#c9b2ff'][i % 4]); glow(g, x, y, 30, '#ffd84a', 0.25 * on); } }
    g.fillStyle = '#1a1420'; g.fillRect(-E.W, GYr, E.W * 3, E.H); rr(g, E.W / 2 - 400, GYr + 20, 800, 40, 20); g.fillStyle = alpha('#c0563f', 0.35); g.fill(); });
  return { GY: GYr };
}
export function giftBox(g, x, y, s = 1, col = '#c0392b', open = 0) { g.save(); g.translate(x, y); g.scale(s, s);
  rr(g, -90, -150, 180, 150, 8); g.fillStyle = col; g.fill(); g.fillStyle = '#ffd84a'; g.fillRect(-12, -150, 24, 150);
  g.save(); g.translate(0, -150 - open * 120); g.rotate(-open * 0.5); rr(g, -100, -36, 200, 36, 8); g.fillStyle = shade(col, 0.1); g.fill(); g.fillStyle = '#ffd84a'; g.fillRect(-12, -36, 24, 36);
  g.beginPath(); g.ellipse(-30, -46, 30, 18, -0.4, 0, 7); g.ellipse(30, -46, 30, 18, 0.4, 0, 7); g.fillStyle = '#ffd84a'; g.fill(); g.restore(); g.restore(); }
export function candle(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); rr(g, -40, -120, 80, 120, 10); g.fillStyle = '#efe6cf'; g.fill(); rr(g, -40, -60, 80, 30, 0); g.fillStyle = '#c9b2ff'; g.fill();
  seg(g, [[0, -120], [0, -138]], 4, '#2a2030'); g.fillStyle = '#ffb040'; g.beginPath(); g.ellipse(0, -160 + Math.sin(t * 10) * 2, 12, 24, 0, 0, 7); g.fill(); glow(g, 0, -160, 80, '#ffb040', 0.4); g.restore(); }
// calendar page: big month + day, optional red circle
export function calPage(g, x, y, s, month, day, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); rr(g, -150, -170, 300, 340, 20); g.fillStyle = '#f2efe8'; g.fill(); rr(g, -150, -170, 300, 90, 20); g.fillStyle = o.head || '#c0392b'; g.fill();
  g.fillStyle = o.head || '#c0392b'; g.fillRect(-150, -100, 300, 20); text(g, month, 0, -122, { size: 44, color: '#ffffff', font: FONTS.ui, weight: 900, spacing: 3 }); text(g, String(day), 0, 50, { size: 150, color: '#1a1420', weight: 700 });
  if (o.circle) { g.strokeStyle = '#c0392b'; g.lineWidth = 9; g.beginPath(); g.ellipse(0, 50, 110, 90, -0.1, 0, 7 * clamp(o.circle)); g.stroke(); } g.restore(); }
export function fireworks(g, t, o = {}) { for (let k = 0; k < (o.n || 4); k++) { const ph = ((t * 0.7 + k * 0.37) % 1), cx = E.W * (0.2 + (k * 0.27) % 0.7), cy = 420 + (k % 3) * 160, r = 40 + ph * 220, col = ['#ffd84a', '#3de0ff', '#ff6f61', '#c9b2ff'][k % 4];
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; circle(g, cx + Math.cos(a) * r, cy + Math.sin(a) * r + ph * ph * 60, 6 * (1 - ph) + 1, alpha(col, 1 - ph)); } glow(g, cx, cy, r, col, 0.15 * (1 - ph)); } }
export function priceTag(g, x, y, s, str, rot = -0.2) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); poly(g, [[-120, -60], [100, -60], [150, 0], [100, 60], [-120, 60]], '#ffd84a'); circle(g, 95, 0, 12, '#1a1420');
  text(g, str, -10, 4, { size: 64, color: '#1a1420', weight: 700 }); g.restore(); }
// a smooth curve f(u) in a box; draws the part up to `p` (0..1)
export function curve(g, x, y, w, h, f, p, col, o = {}) { g.strokeStyle = alpha(S().ui.blueprint, 0.5); g.lineWidth = 4; seg(g, [[x, y], [x, y + h], [x + w, y + h]], 4, alpha(S().ui.blueprint, 0.6));
  g.strokeStyle = col; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 100 * p; i++) { const u = i / 100; g.lineTo(x + u * w, y + h - f(u) * h); } g.stroke();
  if (o.dot && p > 0) { const u = p; circle(g, x + u * w, y + h - f(u) * h, 16, col); glow(g, x + u * w, y + h - f(u) * h, 50, col, 0.5); } }
// polaroid-style memory photo: kind 0 = trip (mountains + sun), 1 = night out (city lights), 2 = beach
export function photo(g, x, y, w, h, kind = 0, t = 0, rot = 0) { if (w <= 2) return; g.save(); g.translate(x, y); g.rotate(rot);
  rr(g, -w / 2 - 14, -h / 2 - 14, w + 28, h + 70, 10); g.fillStyle = '#f2efe8'; g.fill(); g.save(); rr(g, -w / 2, -h / 2, w, h, 4); g.clip();
  if (kind === 0) { g.fillStyle = linGrad(g, 0, -h / 2, 0, h / 2, ['#ffb070', '#ff8a6a', '#5a4a8a']); g.fillRect(-w / 2, -h / 2, w, h); circle(g, w * 0.2, -h * 0.05, h * 0.16, '#fff3c8');
    poly(g, [[-w / 2, h / 2], [-w * 0.15, -h * 0.15], [w * 0.15, h / 2]], '#3a2e5a'); poly(g, [[-w * 0.1, h / 2], [w * 0.25, -h * 0.25], [w / 2, h / 2]], '#2a2246'); }
  else if (kind === 1) { g.fillStyle = '#0c1028'; g.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 14; i++) { const bx = -w / 2 + (i * 0.073 * w) % w, bh = h * (0.3 + (i * 37 % 40) / 100); g.fillStyle = '#1a2040'; g.fillRect(bx, h / 2 - bh, w * 0.07, bh);
      for (let k = 0; k < 4; k++) circle(g, bx + w * 0.035, h / 2 - bh + 12 + k * 18, 3, (i + k) % 3 ? '#ffd84a' : '#3de0ff'); } for (let i = 0; i < 3; i++) glow(g, -w * 0.3 + i * w * 0.3, -h * 0.25, h * 0.3, ['#ff6f61', '#c9b2ff', '#3de0ff'][i], 0.25); }
  else { g.fillStyle = linGrad(g, 0, -h / 2, 0, h / 2, ['#7fd0ff', '#bfefff']); g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = '#2f8ac0'; g.fillRect(-w / 2, 0, w, h * 0.25); g.fillStyle = '#f2d7a6'; g.fillRect(-w / 2, h * 0.25, w, h * 0.25); circle(g, -w * 0.25, -h * 0.25, h * 0.12, '#fff3c8'); }
  g.restore(); g.restore(); }
