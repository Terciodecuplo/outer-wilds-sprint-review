import { asset } from '../lib/asset';

export const audioConfig = {
  backgroundTrack: asset('/audio/outer-wilds-theme.flac'),
  defaultVolume: 0.25,
  storageKeys: {
    volume: 'outerWildsSprint.volume',
    muted: 'outerWildsSprint.muted',
  },
} as const;

/**
 * Atmosphere multiplier curve, keyed by journeyProgress (0 = at the
 * opening campfire, 1 = final campfire before the Ship Log).
 * Values are interpolated between the nearest keyframes.
 */
export const atmosphereCurve: Array<{ progress: number; multiplier: number }> = [
  { progress: 0, multiplier: 1 },
  { progress: 0.12, multiplier: 0.75 },
  { progress: 0.3, multiplier: 0.35 },
  { progress: 0.55, multiplier: 0.18 },
  { progress: 0.75, multiplier: 0.4 },
  { progress: 0.9, multiplier: 0.75 },
  { progress: 1, multiplier: 1 },
];
