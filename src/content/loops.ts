import { asset } from '../lib/asset';

export type LoopIcon = {
  id: string;
  image?: string;
  /** True for the final slot: the next, not-yet-happened Sprint Review. */
  placeholder?: boolean;
};

// Icons for the last 5 completed Sprint Reviews (loops), plus one
// placeholder slot for the upcoming one. Drop images at the paths below.
export const completedLoops: LoopIcon[] = [
  { id: 'loop-1', image: asset('/images/loops/loop-1.png') },
  { id: 'loop-2', image: asset('/images/loops/loop-2.png') },
  { id: 'loop-3', image: asset('/images/loops/loop-3.png') },
  { id: 'loop-4', image: asset('/images/loops/loop-4.png') },
  { id: 'loop-5', image: asset('/images/loops/loop-5.png') },
  { id: 'loop-next', placeholder: true },
];
