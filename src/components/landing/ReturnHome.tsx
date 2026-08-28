import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './ReturnHome.module.css';

gsap.registerPlugin(ScrollTrigger);

export function ReturnHome() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-the-end]',
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: { trigger: '[data-the-end]', start: 'top 80%', end: 'top 40%', scrub: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div className={styles.section} ref={ref}>
      <p className={styles.theEnd} data-the-end>
        The End
      </p>
    </div>
  );
}
