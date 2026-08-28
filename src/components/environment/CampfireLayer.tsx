import { mediaAssets } from '../../config/assets';
import { useMediaAvailable } from '../../hooks/useMediaAvailable';
import styles from './CampfireLayer.module.css';

export function CampfireLayer({ variant }: { variant: 'intro' | 'return' }) {
  const media = variant === 'intro' ? mediaAssets.campfireIntro : mediaAssets.campfireReturn;
  const available = useMediaAvailable(media.mp4);

  return (
    <div className={styles.layer}>
      {available ? (
        <video
          className={styles.video}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src={media.webm} type="video/webm" />
          <source src={media.mp4} type="video/mp4" />
        </video>
      ) : (
        <div className={styles.fallback} aria-hidden="true">
          <div className={styles.logs} />
          <div className={styles.flame} />
        </div>
      )}
    </div>
  );
}
