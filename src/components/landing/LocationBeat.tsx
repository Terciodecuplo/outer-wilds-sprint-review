import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import type { SolarSystemLocation } from '../../content/outerWilds';
import { useMediaAvailable } from '../../hooks/useMediaAvailable';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { PlanetFallback } from './PlanetFallback';
import styles from './SolarSystem.module.css';

export function LocationBeat({ location, index }: { location: SolarSystemLocation; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const imageAvailable = useMediaAvailable(location.image);
  const reducedMotion = useReducedMotion();
  const reversed = index % 2 === 1;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll('[data-reveal]'), {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: 'power2.out',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 75%' },
      });
      gsap.to(el.querySelector('[data-visual]'), {
        y: index % 2 === 0 ? -24 : 24,
        rotate: (index % 3) - 1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, [reducedMotion, index]);

  return (
    <div className={`${styles.beat} ${reversed ? styles.reversed : ''}`} ref={ref}>
      <div className={styles.visual} data-visual data-reveal>
        {imageAvailable ? (
          <img src={location.image} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%' }} />
        ) : (
          <PlanetFallback id={location.id} />
        )}
      </div>
      <div className={styles.text}>
        <h3 className={styles.name} data-reveal>
          {location.title}
        </h3>
        <p className={styles.description} data-reveal>
          {location.description}
        </p>
        <div className={styles.signal} data-reveal>
          Signal detected
        </div>
        <p className={styles.curiosity} data-reveal>
          {location.curiosity}
        </p>
      </div>
    </div>
  );
}
