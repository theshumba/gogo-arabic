import { courtyardCampaignOpening } from './courtyardCampaignBoundary.js';
import { getOpeningMap, openingBlocked } from '../data/opening/placements.js';
// Uses the current native OPENING_READY event, emitted after drawPlayer and savePosition.
export function createCourtyardCampaignSceneBridge({
  bus,
  events,
  store,
  getScene,
  mode,
  canEnter,
  timeoutMs = 15000,
}) {
  let pending = null;
  return {
    sendTravel(command) {
      if (pending) return Promise.reject(Error('A courtyard route is already opening.'));
      const root = store.getState();
      if (!command || command.command !== 'travel' || !canEnter(command.map, root, mode))
        return Promise.reject(Error('This courtyard route is unavailable.'));
      const scene = getScene();
      if (!scene?.map || !scene.walker || scene.walker.motion)
        return Promise.reject(Error('Finish moving before visiting the workyard.'));
      return new Promise((resolve, reject) => {
        let timer;
        const cleanup = () => {
          clearTimeout(timer);
          bus.off(events.OPENING_READY, ready);
          pending = null;
        };
        const fail = (error) => {
          cleanup();
          reject(error);
        };
        const ready = (event) => {
          if (event?.map !== command.map) return;
          try {
            const current = getScene(),
              saved = store.getState(),
              p = current?.walker?.position,
              opening = courtyardCampaignOpening(saved, mode);
            const map = getOpeningMap(
              command.map,
              opening.facts,
              saved.oasisLife,
              saved.villageLife,
              saved.oasisJourney
            );
            if (
              !current ||
              current.map?.id !== command.map ||
              current.loadFailed ||
              current.frozen ||
              current.walker.motion ||
              opening.map !== command.map ||
              !p || p.x!==command.position.x || p.y!==command.position.y || p.dir!==command.position.dir ||
              opening.position.x !== p.x ||
              opening.position.y !== p.y ||
              opening.position.dir !== p.dir ||
              !map ||
              openingBlocked(map, p.x, p.y, false) ||
              current.workers?.occupied(p.x, p.y)
            )
              throw Error('The native courtyard route has not reached a safe saved arrival.');
            cleanup();
            resolve({ map: command.map, position: { ...p }, actualSceneEvent: true });
          } catch (error) {
            fail(error);
          }
        };
        pending = fail;
        bus.on(events.OPENING_READY, ready);
        timer = setTimeout(
          () =>
            fail(Error('The courtyard route did not finish. Your saved return point is retained.')),
          timeoutMs
        );
        try {
          bus.emit(events.OPENING_COMMAND, command);
        } catch (error) {
          fail(error);
        }
      });
    },
    dispose() {
      pending?.(Error('This courtyard route was closed. Your return point is retained.'));
    },
  };
}
