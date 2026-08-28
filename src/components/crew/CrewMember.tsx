import type { CSSProperties } from 'react';
import type { CrewMember as CrewMemberData } from '../../content/crew';
import { useMediaAvailable } from '../../hooks/useMediaAvailable';
import { CrewSilhouette } from './CrewSilhouette';
import styles from './CrewMember.module.css';

const FADE = 0.06;

function fadeOpacity(progress: number, start: number, end: number): number {
  if (progress < start - FADE) return 0;
  if (progress < start + FADE) return (progress - (start - FADE)) / (FADE * 2);
  if (progress < end - FADE) return 1;
  if (progress < end + FADE) return 1 - (progress - (end - FADE)) / (FADE * 2);
  return 0;
}

export function CrewMember({ member, journeyProgress }: { member: CrewMemberData; journeyProgress: number }) {
  const end = member.endProgress ?? 1;
  const opacity = fadeOpacity(journeyProgress, member.startProgress, end);
  const available = useMediaAvailable(member.image);

  if (opacity <= 0.01) return null;

  const parallax = (journeyProgress - member.startProgress) * (1 - member.depth) * 40;

  const wrapStyle: CSSProperties = {
    top: member.offset.top,
    left: member.offset.left,
    opacity,
    filter: `blur(${(1 - member.depth) * 1.2}px)`,
    transform: `scale(${member.scale ?? 1}) translateY(${parallax}px) rotate(${member.rotation ?? 0}deg)`,
    zIndex: Math.round(member.depth * 10),
  };

  return (
    <div className={styles.wrap} style={wrapStyle} aria-hidden="true">
      <div
        className={styles.drift}
        style={{
          animationDuration: `${12 + member.depth * 8}s`,
          animationDelay: `${member.startProgress * -20}s`,
        }}
      >
        {available ? (
          <img className={styles.portrait} src={member.image} alt="" loading="lazy" />
        ) : (
          <CrewSilhouette />
        )}
      </div>
    </div>
  );
}
