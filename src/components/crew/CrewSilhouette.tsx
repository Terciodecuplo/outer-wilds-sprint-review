/** Subtle placeholder used when a crew member's portrait is not available. */
export function CrewSilhouette() {
  return (
    <svg viewBox="0 0 100 130" width="100%" height="100%" role="presentation" aria-hidden="true">
      <ellipse cx="50" cy="34" rx="22" ry="24" fill="rgba(199,195,186,0.35)" />
      <path
        d="M18 122c2-28 14-46 32-46s30 18 32 46"
        fill="none"
        stroke="rgba(199,195,186,0.35)"
        strokeWidth="10"
        strokeLinecap="round"
      />
    </svg>
  );
}
