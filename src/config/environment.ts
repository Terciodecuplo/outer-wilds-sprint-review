import type { CurvePoint } from '../lib/curve';

// Shared visual curves. journeyProgress: 0 = opening campfire, 1 = final campfire.
export const warmthCurve: CurvePoint[] = [
  { progress: 0, multiplier: 1 },
  { progress: 0.12, multiplier: 0.68 },
  { progress: 0.3, multiplier: 0.22 },
  { progress: 0.55, multiplier: 0.04 },
  { progress: 0.75, multiplier: 0.28 },
  { progress: 0.9, multiplier: 0.68 },
  { progress: 1, multiplier: 1 },
];

export const starVisibilityCurve: CurvePoint[] = [
  { progress: 0, multiplier: 0 },
  { progress: 0.12, multiplier: 0.25 },
  { progress: 0.3, multiplier: 0.85 },
  { progress: 0.55, multiplier: 1 },
  { progress: 0.75, multiplier: 0.55 },
  { progress: 0.9, multiplier: 0.15 },
  { progress: 1, multiplier: 0 },
];

export const campfireVisibilityCurve: CurvePoint[] = [
  { progress: 0, multiplier: 1 },
  { progress: 0.1, multiplier: 0.55 },
  { progress: 0.22, multiplier: 0.05 },
  { progress: 0.78, multiplier: 0.05 },
  { progress: 0.9, multiplier: 0.55 },
  { progress: 1, multiplier: 1 },
];
