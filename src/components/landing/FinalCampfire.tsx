import { completedLoops, type LoopIcon } from '../../content/loops';
import { useMediaAvailable } from '../../hooks/useMediaAvailable';
import { sprintReviewUrl } from '../../config/links';
import styles from './FinalCampfire.module.css';

function LoopPortrait({ loop }: { loop: LoopIcon }) {
  const available = useMediaAvailable(loop.image);

  if (loop.placeholder) {
    return (
      <div className={`${styles.portrait} ${styles.placeholder}`}>
        <span>P</span>
      </div>
    );
  }

  return (
    <div className={styles.portrait}>
      {available && loop.image ? (
        <img src={loop.image} alt="" loading="lazy" />
      ) : (
        <div className={styles.pending} />
      )}
    </div>
  );
}

export function FinalCampfire() {
  return (
    <div className={styles.section}>
      <div className={styles.crewRow} aria-hidden="true">
        {completedLoops.map((loop) => (
          <LoopPortrait key={loop.id} loop={loop} />
        ))}
      </div>
      <p className={styles.title}>
        Another <span className={styles.struck}>loop</span> <span>sprint</span> complete
      </p>
      <p className={styles.subtitle}>The work continues. So do we.</p>
      <a className={styles.cta} href={sprintReviewUrl} target="_blank" rel="noopener noreferrer">
        Open Sprint Review
      </a>
    </div>
  );
}
