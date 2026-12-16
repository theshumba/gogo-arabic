// Shared with the release allow-list. No runtime requests outside the game.
const pack = (folder, names) =>
  Object.fromEntries(
    names
      .split(/\s+/)
      .map((name) => [name.split('/').pop(), 'assets/' + folder + '/' + name + '.png'])
  );
export const atlas = {
  ...pack(
    'opening',
    'people palm acacia flower flower2 pond9 spring-fish spring-lily spring-cattail spring-stone spring-falls spring-cliff signpost rock'
  ),
  ...pack(
    'kenmi/base',
    'animals/bee/bee-flying-animation animals/butterfly/butterfly animals/chicken/chicken-01 animals/cow/cow-01 animals/duck/duck-01 animals/frog/frog-01 animals/goose/goose-01 animals/horse/horse-01 animals/mouse/mouse-01 animals/kapybara/static/kapybara-idle animals/sheep/sheep-01 animals/swan/swan-01 trees/medium-birch-tree trees/big-fruit-tree trees/medium-oak-tree outdoor-decoration/fences outdoor-decoration/flowers outdoor-decoration/boat outdoor-decoration/hay-bales outdoor-decoration/well'
  ),
  ...pack(
    'kenmi/desert',
    'animals/camel/camel-1 animals/vulture/vulture-1 animals/scarab/scarab-black'
  ),
};
export const wildlifeAssets = Object.values(atlas);
