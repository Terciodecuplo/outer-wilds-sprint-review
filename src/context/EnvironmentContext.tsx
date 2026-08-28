import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sampleCurve } from '../lib/curve';
import { warmthCurve, starVisibilityCurve, campfireVisibilityCurve } from '../config/environment';
import { atmosphereCurve } from '../config/audio';

gsap.registerPlugin(ScrollTrigger);

export type EnvironmentState = {
  journeyProgress: number;
  warmth: number;
  starVisibility: number;
  campfireVisibility: number;
  musicAtmosphere: number;
  crewProgress: number;
};

const initialState: EnvironmentState = {
  journeyProgress: 0,
  warmth: 1,
  starVisibility: 0,
  campfireVisibility: 1,
  musicAtmosphere: 1,
  crewProgress: 0,
};

const EnvironmentStateContext = createContext<EnvironmentState>(initialState);
const EnvironmentRefContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

export function EnvironmentProvider({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<EnvironmentState>(initialState);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          setState({
            journeyProgress: p,
            warmth: sampleCurve(warmthCurve, p),
            starVisibility: sampleCurve(starVisibilityCurve, p),
            campfireVisibility: sampleCurve(campfireVisibilityCurve, p),
            musicAtmosphere: sampleCurve(atmosphereCurve, p),
            crewProgress: p,
          });
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <EnvironmentRefContext.Provider value={trackRef}>
      <EnvironmentStateContext.Provider value={state}>{children}</EnvironmentStateContext.Provider>
    </EnvironmentRefContext.Provider>
  );
}

export function useEnvironment(): EnvironmentState {
  return useContext(EnvironmentStateContext);
}

export function useEnvironmentTrackRef(): RefObject<HTMLDivElement | null> {
  const ref = useContext(EnvironmentRefContext);
  if (!ref) throw new Error('useEnvironmentTrackRef must be used within EnvironmentProvider');
  return ref;
}
