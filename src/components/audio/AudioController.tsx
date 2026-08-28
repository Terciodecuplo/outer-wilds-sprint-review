import { useAudio } from '../../context/AudioContext';
import styles from './AudioController.module.css';

function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9H4z" strokeLinejoin="round" />
      <path d="M16.5 8.5a5 5 0 0 1 0 7" strokeLinecap="round" />
      <path d="M19 6a9 9 0 0 1 0 12" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

function MuteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9H4z" strokeLinejoin="round" />
      <path d="M16 9l5 6M21 9l-5 6" strokeLinecap="round" />
    </svg>
  );
}

export function AudioController() {
  const { volume, muted, available, setVolume, toggleMute } = useAudio();

  if (!available) {
    return (
      <div className={styles.controller} aria-hidden="true">
        <span className={styles.unavailable}>AUDIO OFFLINE</span>
      </div>
    );
  }

  const displayValue = muted ? 0 : Math.round(volume * 100);

  return (
    <div className={styles.controller}>
      <button
        type="button"
        className={styles.button}
        onClick={toggleMute}
        aria-label={muted ? 'Unmute background music' : 'Mute background music'}
        aria-pressed={muted}
      >
        {muted || volume === 0 ? <MuteIcon /> : <SpeakerIcon />}
      </button>
      <div className={styles.expandable}>
        <input
          type="range"
          className={styles.slider}
          min={0}
          max={100}
          value={displayValue}
          onChange={(e) => setVolume(Number(e.target.value) / 100)}
          aria-label="Music volume"
          aria-valuetext={`${displayValue}%`}
        />
      </div>
    </div>
  );
}
