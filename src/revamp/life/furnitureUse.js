const usage = {
  sleep: 'Sleep through to the next morning.',
  rest: 'Settle down without advancing time.',
  read: 'Read and hear garden words.',
  serve: 'Serve a dish from the pantry.',
  tea: 'Brew a drink.',
  dress: 'Change outfit.',
  food: 'Open the pantry.',
  pack: 'Look through stored pieces.',
  water: 'Water every garden plot.',
  decorate: 'Set out a small ornament.',
  ornament: 'Turn over Arabic and English word cards.',
  cook: 'Prepare a meal.',
  bake: 'Choose a bake.',
  light: 'Switch the light on or off.',
  journey: 'Step out into the village.',
  palette: 'Change the colours.',
  album: 'Open your collection record.',
  seeds: 'Visit the kitchen beds.',
  craft: 'Build a piece of furniture.',
  sell: 'Take a dish to market.',
  store: 'Check workshop materials.',
  fruit: 'Gather fruit once a day.',
  herb: 'Pick fresh mint.',
  petals: 'Collect petals for dye.',
  bees: 'Look after your hives.',
  garden: 'Take the foraging path.',
  ranch: 'Tend your animals.',
};
export function purpose(design) {
  return (
    usage[design.use] || 'One extra item daily on the ' + design.use.toLowerCase() + ' work order.'
  );
}
