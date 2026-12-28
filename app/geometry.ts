const tau = Math.PI * 2;
function curve(t: number, index: number) {
  const n = [3, 2, 5][index];
  const a = t * (index === 1 ? 1 : 2);
  const r = 2 + 0.87 * Math.cos(n * t);
  return [r * Math.cos(a), r * Math.sin(a), 1.12 * Math.sin(n * t)];
}

// Sample circular cross sections perpendicular to the curve's tangent.
export function geometry(index: number) {
  return Array.from({ length: index === 2 ? 260 : 200 }, (_, i) => {
    const t = (tau * i) / (index === 2 ? 260 : 200);
    const center = curve(t, index);
    const [x, y, z] = curve(t + 0.001, index).map((v, j) => v - center[j]);
    const az = Math.atan2(y, x),
      el = Math.atan2(z, Math.hypot(x, y));
    const radius = index === 2 ? 0.55 : 0.78;
    const ring = Array.from({ length: 56 }, (_, k) => {
      const u = radius * Math.cos((tau * k) / 56),
        v = radius * Math.sin((tau * k) / 56);
      return [
        center[0] - u * Math.sin(az) - v * Math.sin(el) * Math.cos(az),
        center[1] + u * Math.cos(az) - v * Math.sin(el) * Math.sin(az),
        center[2] + v * Math.cos(el),
      ];
    });
    return { center, ring };
  });
}
