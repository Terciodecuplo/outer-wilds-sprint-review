/**
 * Central registry of expected media paths.
 * Nothing here is guaranteed to exist on disk, every consumer of these
 * paths must degrade gracefully (see hooks/useMediaAvailable.ts) instead
 * of crashing or showing a broken image icon.
 */

export const mediaAssets = {
  campfireIntro: {
    webm: '/media/campfire-intro.webm',
    mp4: '/media/campfire-intro.mp4',
  },
  campfireReturn: {
    webm: '/media/campfire-return.webm',
    mp4: '/media/campfire-return.mp4',
  },
} as const;

export const heroLogo = '/images/outer-wilds/logo.png';
