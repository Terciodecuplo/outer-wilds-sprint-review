import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaAvailable } from '../../hooks/useMediaAvailable';
import { heroLogo } from '../../config/assets';
import styles from './Hero.module.css';

// Scroll distances as fractions of the viewport height, not fixed pixels,
// the very first Introduction statement (right after this section) starts
// fading in as soon as you scroll past one viewport height and is fully
// visible only ~18% of a viewport height later, so this entire sequence
// (logo out, label in, hold, label out) must finish well before 1.0, on any
// of the target resolutions. Recomputed from window.innerHeight on every
// scroll tick so it stays correct across breakpoints.
const LOGO_FADE_VH = 0.32; // logo is fully gone by this point
const POST_LOGO_IN_START_VH = LOGO_FADE_VH;
const POST_LOGO_IN_END_VH = 0.5;
const POST_LOGO_HOLD_END_VH = 0.62;
const POST_LOGO_OUT_END_VH = 0.8; // fully gone again, well before the next section
const CUE_FADE_VH = 0.15; // "begin exploration" fades out almost as soon as you scroll

function postLogoOpacityAt(fraction: number): number {
  if (fraction < POST_LOGO_IN_START_VH) return 0;
  if (fraction < POST_LOGO_IN_END_VH) {
    return (fraction - POST_LOGO_IN_START_VH) / (POST_LOGO_IN_END_VH - POST_LOGO_IN_START_VH);
  }
  if (fraction < POST_LOGO_HOLD_END_VH) return 1;
  if (fraction < POST_LOGO_OUT_END_VH) {
    return 1 - (fraction - POST_LOGO_HOLD_END_VH) / (POST_LOGO_OUT_END_VH - POST_LOGO_HOLD_END_VH);
  }
  return 0;
}

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const logoAvailable = useMediaAvailable(heroLogo);
  const [logoOpacity, setLogoOpacity] = useState(1);
  const [postLogoOpacity, setPostLogoOpacity] = useState(0);
  const [cueOpacity, setCueOpacity] = useState(1);
  const [fixedTop, setFixedTop] = useState<number | null>(null);

  // Scroll-driven opacity only, no position changes, so none of these
  // travel with the page, they just fade in place. The sprint label only
  // starts appearing once the logo has completely disappeared (sequential,
  // not a crossfade), and the scroll cue fades out almost immediately.
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight || 1;
      const fraction = y / vh;
      setLogoOpacity(Math.max(0, 1 - fraction / LOGO_FADE_VH));
      setPostLogoOpacity(postLogoOpacityAt(fraction));
      setCueOpacity(Math.max(0, 1 - fraction / CUE_FADE_VH));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Measures where the title naturally sits in the normal flex flow (via an
  // invisible spacer of the same size), then pins the visible copy there
  // with position: fixed so it holds still while the rest of the page
  // scrolls underneath it. rect.top + scrollY is scroll-position-independent
  // (it's the element's resting viewport offset at scrollY 0), so this stays
  // correct however far the user has already scrolled when it's measured.
  useEffect(() => {
    function measure() {
      const el = slotRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setFixedTop(rect.top + window.scrollY);
    }
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [logoAvailable]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: reducedMotion ? 0 : 0.3 });
      tl.to('[data-hero-title]', { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' }, 0)
        .to('[data-hero-cue]', { opacity: 1, duration: 1 }, 1.1);
    }, rootRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  function renderTitle(animated: boolean): ReactNode {
    const markerProp = animated ? { 'data-hero-title': '' } : {};
    return logoAvailable ? (
      <h1 className={styles.logoHeading} {...markerProp} style={{ transform: 'translateY(16px)' }}>
        <img className={styles.logo} src={heroLogo} alt="Outer Wilds" />
      </h1>
    ) : (
      <h1 className={styles.title} {...markerProp} style={{ transform: 'translateY(16px)' }}>
        Outer Wilds
      </h1>
    );
  }

  return (
    <div className={styles.hero} ref={rootRef}>
      {/* Invisible spacer: reserves the title's place in the flex layout so the rest of the hero doesn't shift. */}
      <div className={styles.titleSlot} ref={slotRef} aria-hidden="true">
        {renderTitle(false)}
      </div>

      {/* The visible title: fixed in place, opacity driven purely by scroll position. */}
      <div
        className={styles.titleFixed}
        style={{
          top: fixedTop ?? 0,
          opacity: fixedTop === null ? 0 : logoOpacity,
        }}
      >
        {renderTitle(true)}
      </div>

      <p className={styles.postLogo} style={{ opacity: postLogoOpacity }} aria-hidden={postLogoOpacity < 0.01}>
        Sprint Review, 72
      </p>

      <div className={styles.scrollCue} style={{ opacity: cueOpacity }}>
        <div className={styles.scrollCueInner} data-hero-cue>
          <span>Begin exploration</span>
          <div className={styles.chevron} />
        </div>
      </div>
    </div>
  );
}
