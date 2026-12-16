// Keep the entry in Pause and Continue as soon as the save qualifies.
// Load its heavier screens once, on entry. An interrupted connection must
// leave a way back to the world without resetting the player's activity.
import { useEffect, useRef, useState } from 'react';
import { useNavKeys } from './keys.js';

function Arrival({ name, onClose, failed, retry }) {
  const wrap = useRef(null);
  useNavKeys(wrap, { onBack: onClose });
  return (
    <div className="screen-dim">
      <section className="ppanel confirm" ref={wrap} aria-label={name}>
        <h2 className="ptitle">{name}</h2>
        {failed ? (
          <p className="confirm-text" role="alert">
            This part did not load. You can try again, or return to your game and keep your
            progress.
          </p>
        ) : (
          <p className="confirm-text" role="status">
            Opening…
          </p>
        )}
        <div className="confirm-actions">
          {failed && (
            <button data-nav className="pbtn primary" onClick={retry}>
              Try again
            </button>
          )}
          <button data-nav className="pbtn" onClick={onClose}>
            Back to game
          </button>
        </div>
      </section>
    </div>
  );
}

export function whenOpened(name, loader) {
  let content = null,
    waiting = null;
  const open = () =>
    (waiting ??= Promise.resolve()
      .then(loader)
      .then((module) => {
        if (!module?.default) throw Error('Missing screen for ' + name);
        content = module.default;
        return content;
      })
      .catch((error) => {
        waiting = null;
        throw error;
      }));
  return function Activity(props) {
    const [pass, again] = useState(0);
    const [screen, show] = useState(() => content);
    const [failed, fail] = useState(false);
    useEffect(() => {
      if (screen) return;
      let active = true;
      open().then(
        (component) => {
          if (active) show(() => component);
        },
        () => {
          if (active) fail(true);
        }
      );
      return () => {
        active = false;
      };
    }, [pass, screen]);
    if (screen) {
      const Screen = screen;
      return <Screen {...props} />;
    }
    return (
      <Arrival
        name={name}
        failed={failed}
        onClose={props.onClose}
        retry={() => {
          fail(false);
          again((n) => n + 1);
        }}
      />
    );
  };
}
