// Painted lid contours use inner and outer canthi, so their geometry follows
// the face mesh. The overlay and painting share one set of texture coordinates.
function closeLid(g, [ix, iy, ox, oy, skin, shade, profile], amount) {
  const length = Math.hypot(ox - ix, oy - iy);
  g.save();
  g.translate(ix, iy);
  g.rotate(Math.atan2(oy - iy, ox - ix));
  const unit = length / 50;
  g.scale(unit, ox > ix ? unit : -unit);
  g.globalAlpha = amount;
  const fill = g.createLinearGradient(0, -12, 0, 9);
  fill.addColorStop(0, shade);
  fill.addColorStop(0.8, skin);
  fill.addColorStop(1, skin);
  g.fillStyle = fill;
  g.filter = "blur(1.7px)";
  g.beginPath();
  if (profile) {
    // In strict profile the pupil touches the inside edge and lashes project forward.
    g.moveTo(-3, 4);
    g.bezierCurveTo(-10, -40, 30, -32, 56, -4);
    g.bezierCurveTo(49, 12, 16, 19, -3, 4);
  } else {
    g.moveTo(-2, 1);
    g.bezierCurveTo(6, -18, 36, -21, 56, -4);
    g.bezierCurveTo(49, 12, 16, 19, -2, 1);
  }
  g.fill();
  g.filter = "none";
  const y = amount * 14 - 4;
  g.fillStyle = "#452933";
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(14, y, 35, y + 1, 55, y * 0.21 - 4);
  g.bezierCurveTo(42, y + 6, 21, y + 5, 0, 0);
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = "#583b40";
  for (let i = 0; i < 5; i++) {
    const x = 30 + i * 4;
    g.beginPath();
    g.moveTo(x, y * 0.81 - i * 0.75);
    g.quadraticCurveTo(x + 4, y * 0.89 - i, x + 8, y * 0.7 - i * 1.35);
    g.stroke();
  }
  g.restore();
}
export function drawAtmosphere(g, layout, t) {
  g.clearRect(0, 0, 1086, 1448);
  const phase = (t + layout.delay) % 24;
  for (const beat of [3.1, 9.85, 14.4, 21.5]) {
    const u = phase - beat;
    if (u >= 0 && u < 0.25) {
      const amount = Math.min(1, u / 0.082, (0.25 - u) / 0.121);
      for (const eye of layout.eyes) closeLid(g, eye, amount);
    }
  }
  g.save();
  g.globalCompositeOperation = "lighter";
  for (const [x, y, r, rgb, strength] of layout.glow) {
    const flame =
      0.63 +
      0.19 * Math.sin(2.5 * t + x) +
      0.12 * Math.sin(4.3 * t + y) +
      0.06 * Math.sin(7.5 * t);
    const glow = g.createRadialGradient(x, y, 0, x, y, r);
    glow.addColorStop(0, "rgba(" + rgb + "," + strength * flame + ")");
    glow.addColorStop(1, "rgba(" + rgb + ",0)");
    g.fillStyle = glow;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  g.restore();
}
