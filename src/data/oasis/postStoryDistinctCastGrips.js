// Original source candidate: actual supplied cargo and visible Hiba cuffs.
// No work routine, runtime consumption, player or owner acceptance is implied.
const grips = Object.freeze({"dates-down/0":{"x":1,"y":12,"layer":"front"},"dates-down/1":{"x":1,"y":12,"layer":"front"},"dates-down/2":{"x":1,"y":12,"layer":"front"},"dates-down/3":{"x":1,"y":12,"layer":"front"},"cloth-down/0":{"x":1,"y":14,"layer":"front"},"cloth-down/1":{"x":1,"y":14,"layer":"front"},"cloth-down/2":{"x":1,"y":14,"layer":"front"},"cloth-down/3":{"x":1,"y":14,"layer":"front"},"dates-left/0":{"x":-3,"y":12,"layer":"front"},"dates-left/1":{"x":-3,"y":12,"layer":"front"},"dates-left/2":{"x":-3,"y":12,"layer":"front"},"dates-left/3":{"x":-3,"y":12,"layer":"front"},"cloth-left/0":{"x":-3,"y":14,"layer":"front"},"cloth-left/1":{"x":-3,"y":14,"layer":"front"},"cloth-left/2":{"x":-3,"y":14,"layer":"front"},"cloth-left/3":{"x":-3,"y":14,"layer":"front"},"dates-right/0":{"x":5,"y":12,"layer":"front"},"dates-right/1":{"x":5,"y":12,"layer":"front"},"dates-right/2":{"x":5,"y":12,"layer":"front"},"dates-right/3":{"x":5,"y":12,"layer":"front"},"cloth-right/0":{"x":5,"y":14,"layer":"front"},"cloth-right/1":{"x":5,"y":14,"layer":"front"},"cloth-right/2":{"x":5,"y":14,"layer":"front"},"cloth-right/3":{"x":5,"y":14,"layer":"front"},"dates-up/0":{"x":1,"y":12,"layer":"back"},"dates-up/1":{"x":1,"y":12,"layer":"back"},"dates-up/2":{"x":1,"y":12,"layer":"back"},"dates-up/3":{"x":1,"y":12,"layer":"back"},"cloth-up/0":{"x":1,"y":14,"layer":"back"},"cloth-up/1":{"x":1,"y":14,"layer":"back"},"cloth-up/2":{"x":1,"y":14,"layer":"back"},"cloth-up/3":{"x":1,"y":14,"layer":"back"}});
export function postStoryDistinctCastGrip(role, goods, dir, frame) {
  if (role !== 'merchantsIslandnada' || !['dates', 'cloth'].includes(goods) ||
      !['down', 'left', 'right', 'up'].includes(dir) ||
      !Number.isInteger(frame) || frame < 0 || frame > 3) {
    throw new RangeError('Unsupported distinct-cast world cargo attachment');
  }
  const grip = grips[goods + '-' + dir + '/' + frame];
  return {x: grip.x, y: grip.y, layer: grip.layer};
}
