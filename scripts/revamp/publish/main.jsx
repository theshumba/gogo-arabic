import { createRoot } from 'react-dom/client';
import { useState, useCallback, useEffect } from 'react';
import { Prologue } from '../../../src/revamp/shell/Prologue.jsx';
import { useSettings } from '../../../src/revamp/shell/settings.js';
import '../../../src/revamp/shell/revamp.css';

// Draw the first sky independently of the walking engine. Load the rest of
// the game under the opening. Skip and the natural ending share one path.
function Start() {
  const settings = useSettings();
  const [film, show] = useState(() => !new URLSearchParams(location.search).has('skip-title'));
  const [Game, ready] = useState(null);
  const [issue, failed] = useState(false);
  const enter = useCallback(() => show(false), []);
  useEffect(() => {
    let here = true;
    import('../../../src/revamp/RevampWorld.jsx').then(
      ({ default: Game }) => {
        if (here) ready(() => Game);
      },
      () => {
        if (here) failed(true);
      }
    );
    return () => {
      here = false;
    };
  }, []);
  if (!film && Game) return <Game afterFilm />;
  return (
    <div
      className={
        'revamp' +
        (settings.largeText ? ' is-large' : '') +
        (settings.reducedMotion ? ' is-still' : '')
      }
    >
      {film ? (
        <Prologue still={settings.reducedMotion} onFinish={enter} />
      ) : issue ? (
        <section className="screen-night">
          <div className="ppanel confirm">
            <h2 className="ptitle">The game could not open</h2>
            <p className="confirm-text" role="alert">
              Your save is still here. Reconnect if you need to, then try again.
            </p>
            <button
              className="pbtn primary"
              type="button"
              onClick={() => location.reload()}
              autoFocus
            >
              Try again
            </button>
          </div>
        </section>
      ) : (
        <section className="prologue">
          <p className="prose" role="status">
            Opening the pond…
          </p>
        </section>
      )}
    </div>
  );
}
createRoot(document.getElementById('root')).render(<Start />);
