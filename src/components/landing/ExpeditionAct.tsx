import { Environment } from '../environment/Environment';
import { CrewLayer } from '../crew/CrewLayer';
import { useEnvironmentTrackRef } from '../../context/EnvironmentContext';
import { Hero } from './Hero';
import { Introduction } from './Introduction';
import { SolarSystem } from './SolarSystem';
import { Philosophy } from './Philosophy';
import { ReturnHome } from './ReturnHome';
import { FinalCampfire } from './FinalCampfire';
import styles from './ExpeditionAct.module.css';

export function ExpeditionAct() {
  const trackRef = useEnvironmentTrackRef();

  return (
    <>
      <Environment />
      <CrewLayer />
      <div className={styles.track} ref={trackRef}>
        <Hero />
        <Introduction />
        <SolarSystem />
        {/* TODO: replace the trivia block that used to live here with something new. */}
        <Philosophy />
        <ReturnHome />
        <FinalCampfire />
      </div>
    </>
  );
}
