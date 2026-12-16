import { grants, seal, mandate, seasons } from './mandates.js';
import { districts } from './coast.js';

export default function SeasonCard({ s, set, compact = false }) {
  const info = mandate(s);
  return (
    <div className="lc-box">
      <b>
        {info.title} ·{' '}
        {info.claimed
          ? 'Sealed'
          : info.won
            ? 'Ready to sign'
            : info.helped + '/3 rescues' + (s.contest ? ' · ' + info.held + '/3 flags' : '')}
      </b>
      {!info.claimed && (
        <>
          <p>{info.detail}</p>
          <small>
            Win a rescue without taking a closed lane in each of the three districts
            {s.contest ? ' or hold their three flags at once' : ''}. Any matching line counts.
          </small>
          <p>{info.route.map((i) => districts[i].name).join(' · ')}</p>
          {!info.won && s.week < 12 && compact && info.next !== s.selected && (
            <button onClick={() => set({ ...s, selected: info.next, message: '' })}>
              Visit {districts[info.next].name}
            </button>
          )}
          {info.won && (
            <>
              <p>Choose one grant for the crew.</p>
              {grants.map(([name, help], i) => (
                <button className="lc-answer" key={i} onClick={() => set(seal(s, i))}>
                  {name}
                  <small>{help}</small>
                </button>
              ))}
            </>
          )}
        </>
      )}
      {!compact && (
        <>
          <h3>Four seasons of service</h3>
          {seasons.map(([title], i) => (
            <p key={i}>
              {title} · {s.seals & (1 << i) ? 'Sealed' : 'Open'}
            </p>
          ))}
          <p>
            {s.seals === 15
              ? 'Harbour keeper. Each new season brings two travel passes.'
              : 'Collect all four seals to start each later season with two extra travel passes.'}
          </p>
        </>
      )}
    </div>
  );
}
