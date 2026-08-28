const PALETTES: Record<string, [string, string]> = {
  'timber-hearth': ['#5a7a4f', '#2c3d24'],
  attlerock: ['#8b8378', '#3a352f'],
  'giants-deep': ['#2f6f8f', '#123044'],
  'brittle-hollow': ['#4a4550', '#141018'],
  'ember-twin': ['#c97a3d', '#5a3416'],
  'ash-twin': ['#a68a5c', '#463823'],
  'dark-bramble': ['#3a2a4a', '#0e0a16'],
};

/** Abstract, tasteful stand-in for a planet image, used when no asset is available. */
export function PlanetFallback({ id }: { id: string }) {
  const [outer, inner] = PALETTES[id] ?? ['#7c7568', '#2a1710'];
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%" role="presentation" aria-hidden="true">
      <defs>
        <radialGradient id={`grad-${id}`} cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor={outer} />
          <stop offset="100%" stopColor={inner} />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="82" fill={`url(#grad-${id})`} />
      <ellipse cx="100" cy="100" rx="120" ry="18" fill="none" stroke="rgba(233,224,204,0.25)" strokeWidth="1" transform="rotate(-18 100 100)" />
      <circle cx="100" cy="100" r="82" fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="2" />
    </svg>
  );
}
