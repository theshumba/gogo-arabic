import { siteFor, worlds } from '../routes.js';

// A community copy stays on the same world, including its other biomes.
// Travel does not carry local survey rights across the cluster.
export function mapCopies(st, world = worlds[siteFor(st.site).world]) {
  const sites = world.sites.map((s) => st.interiors?.[s.id]);
  return {
    pier: sites.some((log) => log?.pinned === 1),
    trail: sites.some((log) => log?.pinned === 2),
    permit: sites.some((log) => log?.returned === true),
  };
}
