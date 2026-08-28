export type TriviaQuestion = {
  id: string;
  type: 'choice' | 'reveal' | 'true-false';
  question: string;
  answers?: string[];
  correctAnswer?: number;
  explanation: string;
};

export const trivia: TriviaQuestion[] = [
  {
    id: 'knowledge-progression',
    type: 'choice',
    question: 'What is the main form of progression in Outer Wilds?',
    answers: ['Equipment upgrades', 'Experience points', 'Knowledge', 'New weapons'],
    correctAnswer: 2,
    explanation:
      'Outer Wilds is unusual because understanding the world is the real progression system.',
  },
  {
    id: 'loop-length',
    type: 'true-false',
    question: 'True or false: the solar system resets after a fixed amount of time, every loop.',
    answers: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'The sun always reaches the same fate at the same moment. What changes is what you know when it happens.',
  },
  {
    id: 'giants-deep-storms',
    type: 'reveal',
    question: "Giant's Deep looks chaotic from orbit. Is it?",
    explanation:
      'The storms and currents follow a fixed, learnable pattern, chaos is mostly a matter of perspective.',
  },
  {
    id: 'ash-twin-machine',
    type: 'choice',
    question: 'What keeps running on Ash Twin, long after whoever built it is gone?',
    answers: ['A campfire', 'An ancient machine', 'A garden', 'A radio station'],
    correctAnswer: 1,
    explanation: 'An old mechanism keeps humming beneath the sand, indifferent to time.',
  },
  {
    id: 'dark-bramble-space',
    type: 'true-false',
    question: 'True or false: inside Dark Bramble, distances are exactly what they appear to be.',
    answers: ['True', 'False'],
    correctAnswer: 1,
    explanation: 'Space folds strangely in there. What looks close may not be, and vice versa.',
  },
  {
    id: 'brittle-hollow-core',
    type: 'reveal',
    question: "What's at the center of Brittle Hollow?",
    explanation: 'A black hole, slowly consuming the planet\'s crust from the inside out.',
  },
  {
    id: 'home-fire',
    type: 'choice',
    question: 'Where does every expedition begin and end?',
    answers: ['Giant\'s Deep', 'Timber Hearth', 'The Attlerock', 'Dark Bramble'],
    correctAnswer: 1,
    explanation: 'Timber Hearth, a small, warm, wooded home, and the one constant across every loop.',
  },
];
