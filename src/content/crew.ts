import { asset } from '../lib/asset';

export type CrewMember = {
  id: string;
  name: string;
  image: string;
  depth: number; // 0 = far background, 1 = close to content layer
  rotation?: number;
  scale?: number;
  startProgress: number; // 0-1 journey progress at which the member starts appearing
  endProgress?: number; // journey progress at which the member fades out (return home)
  offset: { top: string; left: string };
};

// The "Travelers", Hearthians scattered across the solar system who each
// play an instrument (Chert: drums, Riebeck: banjo, Gabbro: flute,
// Feldspar: harmonica), plus Esker (whistles) and Gneiss (banjo, and built
// all of the others' instruments). Gathering their signals plays the
// Travelers song, the real in-game "Harmonic Convergence" achievement.
// Drop portraits at the image paths below.
export const crew: CrewMember[] = [
  {
    id: 'chert',
    name: 'Chert',
    image: asset('/images/crew/chert.png'),
    depth: 0.6,
    rotation: -3,
    scale: 0.95,
    startProgress: 0.2,
    endProgress: 0.8,
    offset: { top: '18%', left: '12%' },
  },
  {
    id: 'riebeck',
    name: 'Riebeck',
    image: asset('/images/crew/riebeck.png'),
    depth: 0.85,
    rotation: 4,
    scale: 1.05,
    startProgress: 0.26,
    endProgress: 0.76,
    offset: { top: '32%', left: '78%' },
  },
  {
    id: 'gabbro',
    name: 'Gabbro',
    image: asset('/images/crew/gabbro.png'),
    depth: 0.4,
    rotation: -6,
    scale: 0.8,
    startProgress: 0.32,
    endProgress: 0.72,
    offset: { top: '68%', left: '8%' },
  },
  {
    id: 'feldspar',
    name: 'Feldspar',
    image: asset('/images/crew/feldspar.png'),
    depth: 0.95,
    rotation: 5,
    scale: 1.1,
    startProgress: 0.38,
    endProgress: 0.68,
    offset: { top: '58%', left: '86%' },
  },
  {
    id: 'esker',
    name: 'Esker',
    image: asset('/images/crew/esker.png'),
    depth: 0.55,
    rotation: -2,
    scale: 0.9,
    startProgress: 0.44,
    endProgress: 0.64,
    offset: { top: '10%', left: '52%' },
  },
  {
    id: 'gneiss',
    name: 'Gneiss',
    image: asset('/images/crew/gneiss.png'),
    depth: 0.7,
    rotation: 3,
    scale: 1,
    startProgress: 0.5,
    endProgress: 0.6,
    offset: { top: '80%', left: '46%' },
  },
];
