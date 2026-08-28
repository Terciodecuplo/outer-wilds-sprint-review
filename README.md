# Outer Wilds, Sprint Review

A small interactive expedition built to present a Sprint Review, themed around
*Outer Wilds*. It runs entirely locally, with no backend, no auth, and no
external services.

It's a single scroll-driven journey, a campfire at home, a trip out into
deep space (Outer Wilds trivia, locations, and the crew floating past), and a
return home. At the end, a link opens the actual Sprint Review page on
Confluence.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Type-checks with `tsc -b` and then builds a static production bundle with
Vite into `dist/`. `npm run preview` serves that build locally.

## Editing the content for a new sprint

Everything that should change sprint-to-sprint lives in `src/content/` and
`src/config/`, not in component code.

- **`src/content/crew.ts`**, the roster of Travelers who float through the
  journey. To add or remove someone, add/remove an entry in the `crew` array:
  - `image`: path under `public/images/crew/` (missing images fall back to a
    subtle silhouette automatically, nothing breaks).
  - `depth` (0–1): how close to the viewer they feel, higher depth means
    larger, sharper, and more parallax movement.
  - `startProgress` / `endProgress` (0–1): where in the overall journey
    (0 = opening campfire, 1 = final campfire) they fade in and out.
  - `offset`: their `{ top, left }` position on screen, as percentages.
- **`src/content/loops.ts`**, the row of icons at the final campfire
  representing the last completed Sprint Reviews, plus one dashed
  placeholder slot (marked "P") for the upcoming one. Images live under
  `public/images/loops/`; a missing one just shows an empty dashed circle.
- **`src/content/outerWilds.ts`**, the intro statements, the solar system
  locations shown during exploration, and the philosophy/bridge statements
  that connect the game's loop to the sprint's.
- **`src/content/trivia.ts`**, the "Signals Detected" trivia questions shown
  during the exploration. Supports `choice`, `true-false`, and `reveal` types.
  Trivia never blocks progress and has no scoring.
- **`src/config/audio.ts`**, `audioConfig.backgroundTrack` (path to the music
  file) and `audioConfig.defaultVolume`. `atmosphereCurve` controls how the
  *perceived* music volume dips during deep space and returns near the
  campfires, the user's own volume slider is unaffected and stays the master
  volume.
- **`src/config/assets.ts`**, central paths for the hero logo, campfire
  videos, and planet images.
- **`src/config/links.ts`**, `sprintReviewUrl`, the Confluence page opened by
  the "Open Sprint Review" button at the final campfire.

## Media folders

Place media under `public/`, matching the paths referenced in
`src/config/assets.ts` and `src/content/*.ts`:

```text
public/
  audio/
    outer-wilds-theme.flac

  media/
    campfire-intro.webm / .mp4     # opening campfire loop
    campfire-return.webm / .mp4    # final, reunited campfire loop

  images/
    outer-wilds/
      logo.png                     # hero logo, shown fading out as you scroll
      timber-hearth.png, attlerock.png, giants-deep.png, brittle-hollow.png,
      ember-twin.png, dark-bramble.png
      # Ash Twin is folded into Ember Twin's entry (twin planets, one image)

    crew/
      chert.png, riebeck.png, gabbro.png, feldspar.png, esker.png, gneiss.png
```

None of these files are required for the app to run. Every image, video, and
the audio track degrade gracefully when missing:

- Missing hero logo → falls back to plain "Outer Wilds" text.
- Missing campfire video → a small CSS/SVG campfire scene is drawn instead.
- Missing planet image → an abstract gradient/orbit fallback is drawn.
- Missing crew portrait → a soft silhouette placeholder is drawn.
- Missing/failing audio track → the audio controller shows "Audio offline"
  and the rest of the site is unaffected.

## Audio

A single background track plays for the lifetime of the app. The persistent
controller (top-right) collapses to just a speaker icon and expands, on
hover or keyboard focus, to reveal mute and the volume slider. Both are
stored in `localStorage` (`outerWildsSprint.volume`, `outerWildsSprint.muted`)
and restored on refresh. The *actual* audible volume is
`masterVolume × atmosphereMultiplier`, where the multiplier follows the
scroll-driven journey (loud at the campfires, quieter and more distant in
deep space), the slider itself never moves on its own.

## Presenter shortcuts

- `M`, mute / unmute

## Accessibility

Semantic buttons and landmarks throughout, `aria-label`s on icon-only
controls, a keyboard-accessible volume slider (tabbing to it also expands the
controller, not just hovering), and full support for
`prefers-reduced-motion`, parallax, drifting, and pinned scroll sequences
are disabled and replaced with a plain, fully readable static layout, while
all content and navigation remain available.

## Project structure

```text
src/
  components/
    audio/        AudioController
    environment/  Environment, Starfield, CampfireLayer
    crew/         CrewLayer, CrewMember, CrewSilhouette
    landing/      Hero, Introduction, SolarSystem, Trivia, Philosophy,
                  ReturnHome, FinalCampfire, ExpeditionAct
  content/        outerWilds.ts, trivia.ts, crew.ts, loops.ts
  config/         audio.ts, assets.ts, environment.ts, links.ts
  context/        EnvironmentContext (scroll-driven journey state),
                  AudioContext (global audio + atmosphere)
  hooks/          useMediaAvailable, useReducedMotion
  lib/            curve.ts (keyframe interpolation)
  styles/         tokens.css (design tokens), globals.css
```

`EnvironmentContext` is the single source of truth for the scroll-driven
journey: it tracks scroll progress across the whole page and derives warmth,
star visibility, campfire visibility, music atmosphere, and crew visibility
from it, so the visuals, audio, and crew layer all stay in sync.
