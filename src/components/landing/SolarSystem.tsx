import { solarSystem } from '../../content/outerWilds';
import { LocationBeat } from './LocationBeat';

export function SolarSystem() {
  return (
    <div>
      {solarSystem.map((location, i) => (
        <LocationBeat key={location.id} location={location} index={i} />
      ))}
    </div>
  );
}
