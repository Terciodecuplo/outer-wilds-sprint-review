export type CurvePoint = { progress: number; multiplier: number };

/** Linear interpolation across a sorted set of {progress, multiplier} keyframes. */
export function sampleCurve(curve: CurvePoint[], t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  for (let i = 0; i < curve.length - 1; i++) {
    const a = curve[i];
    const b = curve[i + 1];
    if (clamped >= a.progress && clamped <= b.progress) {
      const span = b.progress - a.progress || 1;
      const local = (clamped - a.progress) / span;
      return a.multiplier + (b.multiplier - a.multiplier) * local;
    }
  }
  return curve[curve.length - 1].multiplier;
}

export function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}
