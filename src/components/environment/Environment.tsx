import { useEnvironment } from '../../context/EnvironmentContext';
import { Starfield } from './Starfield';
import { CampfireLayer } from './CampfireLayer';
import styles from './Environment.module.css';

/**
 * The persistent environment layer for Act 1: campfire warmth, stars, and the
 * gradual transformation between them, all driven by journeyProgress.
 */
export function Environment() {
  const { journeyProgress, warmth, starVisibility, campfireVisibility } = useEnvironment();
  const variant = journeyProgress < 0.5 ? 'intro' : 'return';

  return (
    <div className={styles.root} aria-hidden="true">
      <div className={styles.base} />
      <div className={styles.warmGlow} style={{ opacity: warmth }} />
      <div className={styles.starLayer} style={{ opacity: starVisibility }}>
        <Starfield visibility={starVisibility} />
      </div>
      <div className={styles.campfireLayer} style={{ opacity: campfireVisibility }}>
        <CampfireLayer variant={variant} />
      </div>
      <div className={styles.vignette} />
    </div>
  );
}
