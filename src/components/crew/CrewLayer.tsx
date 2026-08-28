import { crew } from '../../content/crew';
import { useEnvironment } from '../../context/EnvironmentContext';
import { CrewMember } from './CrewMember';
import styles from './CrewLayer.module.css';

/** Fixed, non-interactive layer where crew members drift into and out of view. */
export function CrewLayer() {
  const { crewProgress } = useEnvironment();

  return (
    <div className={styles.layer} aria-hidden="true">
      {crew.map((member) => (
        <CrewMember key={member.id} member={member} journeyProgress={crewProgress} />
      ))}
    </div>
  );
}
