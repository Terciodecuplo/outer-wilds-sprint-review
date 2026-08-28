import { asset } from '../lib/asset';

export type SolarSystemLocation = {
  id: string;
  title: string;
  description: string;
  curiosity: string;
  image: string;
};

export const introStatements: string[] = [
  'Outer Wilds is an exploration game set inside a small handcrafted solar system caught in a time loop.',
  'There are no traditional upgrades.',
  'No skill tree.',
  'No better weapons.',
  'Knowledge is progression.',
];

export const solarSystem: SolarSystemLocation[] = [
  {
    id: 'timber-hearth',
    title: 'Timber Hearth',
    description: 'A quiet wooded planet, home to a small village of curious explorers.',
    curiosity:
      "Each planet in this system is its own puzzle. No two share the same gravity, behavior, or appearance. All of them are open to explore from the very beginning. The only thing holding you back is not yet understanding what surrounds you.",
    image: asset('/images/outer-wilds/timber-hearth.png'),
  },
  {
    id: 'attlerock',
    title: 'The Attlerock',
    description: "Timber Hearth's dry, cratered moon.",
    curiosity:
      "There's no progression system or levels pushing you to improve. Instead, your curiosity, your hunger to understand what surrounds you, and a small ship log are the only things that push you to launch again and again, and keep exploring.",
    image: asset('/images/outer-wilds/attlerock.png'),
  },
  {
    id: 'giants-deep',
    title: "Giant's Deep",
    description: 'An ocean planet wrapped in violent storms.',
    curiosity:
      'Outer Wilds explores not just the solar system, but friendship and companionship, and how those bonds hold steady and push you forward no matter the distance between you. Those relationships, together with everything you discover as a player, carry through, loop after loop.',
    image: asset('/images/outer-wilds/giants-deep.png'),
  },
  {
    id: 'brittle-hollow',
    title: 'Brittle Hollow',
    description: 'A hollow world whose surface keeps crumbling into the black hole at its core.',
    curiosity:
      "The soundtrack is largely diegetic. Across the whole game, one song is slowly built from the instruments each of your companions carries. It's the leitmotif that holds the group together no matter the distance, the same way we come together here every two weeks.",
    image: asset('/images/outer-wilds/brittle-hollow.png'),
  },
  {
    id: 'ember-twin',
    title: 'Ember Twin',
    description:
      'One half of a pair of twin planets, slowly trading sand with its sibling Ash Twin, which hides an ancient, humming machine beneath the surface.',
    curiosity:
      "The loop runs for a fixed length of time, and everything inside it happens in real time. How that passing time affects the entire solar system is the game's core mechanic, built on real, consistent physics across every planet and every moving piece.",
    image: asset('/images/outer-wilds/ember-twin.png'),
  },
  {
    id: 'dark-bramble',
    title: 'Dark Bramble',
    description: 'A tangle of thorned vines and pockets of impossible space.',
    curiosity:
      'The core content of the game can be completed in under half an hour, yet finishing it usually takes players between 20 and 30 hours. There\'s also an expansion, "Echoes of the Eye", which expands the story and adds another 10 to 15 hours of play.',
    image: asset('/images/outer-wilds/dark-bramble.png'),
  },
];

export const philosophyStatements: string[] = [
  'Outer Wilds is a lot like TIKWH.',
  'We have a loop that resets us every two weeks.',
  'We always improve, we always move forward.',
  "What we don't understand, we chase until we do.",
  'We stay connected no matter the distance.',
  'WE WILL MEET AGAIN IN SEPTEMBER.',
];

export const bridgeStatements: string[] = [
  'A sprint ends too.',
  'Code changes. Plans change. Problems appear. Solutions evolve.',
  'But what the team learns moves forward.',
  'ANOTHER LOOP IS ALMOST COMPLETE.',
];
