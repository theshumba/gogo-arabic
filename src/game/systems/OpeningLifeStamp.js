// Redux leaves keep their identity until changed. Compare those identities
// before serializing the complete journey; the stamp itself stays unchanged.
export function createOpeningLifeStamp() {
  let previous = null, stamp = null;
  return (state, professionRevision, breadServed) => {
    const town = state.oasisLife.town;
    const townValues = town && [town.phase, town.stock, town.channelRepaired,
      town.deliveries, town.lastDeliveryDay, Math.floor(town.minute / 60), breadServed];
    const values = [professionRevision, Boolean(town), ...(townValues || []),
      state.villageLife, state.oasisJourney, state.storyConnection];
    if (previous && values.length === previous.length &&
      values.every((value, index) => Object.is(value, previous[index]))) return stamp;
    stamp = JSON.stringify([professionRevision, townValues, state.villageLife,
      state.oasisJourney, state.storyConnection]);
    previous = values;
    return stamp;
  };
}
