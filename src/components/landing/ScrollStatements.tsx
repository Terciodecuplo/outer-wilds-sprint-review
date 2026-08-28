import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './ScrollStatements.module.css';

gsap.registerPlugin(ScrollTrigger);

type Props = {
  statements: string[];
  emphasizeLast?: boolean;
  vhPerStatement?: number;
};

/**
 * Pins the viewport and reveals one statement at a time as the audience
 * scrolls through the section, then releases the pin.
 *
 * Under prefers-reduced-motion, pinning and the absolute-stacked layout are
 * skipped entirely in favour of a plain, fully readable vertical list,
 * stacking every statement in the same spot without animation would leave
 * them all overlapping and unreadable.
 */
export function ScrollStatements({ statements, emphasizeLast, vhPerStatement = 70 }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-statement]');
      gsap.set(items, { opacity: 0, y: 14 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          pin: '[data-pin-target]',
          pinSpacing: false,
        },
      });

      items.forEach((el, i) => {
        tl.to(el, { opacity: 1, y: 0, duration: 0.4, ease: 'power1.out' }, i)
          .to(el, { opacity: 1, duration: 0.6 }, i + 0.4)
          .to(el, { opacity: 0, y: -14, duration: 0.4, ease: 'power1.in' }, i + 1);
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion, statements.length]);

  if (reducedMotion) {
    return (
      <div className={styles.staticList}>
        {statements.map((text, i) => (
          <p
            key={text}
            className={`${styles.statement} ${styles.static} ${emphasizeLast && i === statements.length - 1 ? styles.emphasis : ''}`}
          >
            {text}
          </p>
        ))}
      </div>
    );
  }

  return (
    <div ref={sectionRef} style={{ height: `${statements.length * vhPerStatement}vh`, position: 'relative' }}>
      <div className={styles.pin} data-pin-target>
        <div className={styles.stack}>
          {statements.map((text, i) => (
            <p
              key={text}
              data-statement
              className={`${styles.statement} ${emphasizeLast && i === statements.length - 1 ? styles.emphasis : ''}`}
            >
              {text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
