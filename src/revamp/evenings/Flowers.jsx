import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { FLOWERS, flowersLimit } from './serialLog.js';
import { flowers, labels, nextBed, markPlace } from './tales/flowers/index.js';
import * as artwork from './art/flowers.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Rafa · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>Rafa’s label</small>
      <Line line={book.joined} meaning={meaning} />
      <small>Without the description</small>
      <Line
        line={{
          ar: book.noun.ar + ' ' + book.predicate.ar + '.',
          en: book.noun.en + ' ' + book.predicate.en + '.',
        }}
        meaning={meaning}
      />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Find the missing link</h3>
      <small>
        Choose the word for who or which. Match the first noun. In these sentences a plural of
        things uses the feminine singular.
      </small>
      <div className="ev-before">
        <Line line={book.frame} meaning={meaning} />
      </div>
      <DeskCards
        side={book.connect}
        send={(ar) => send('linkLabel', ar)}
        meaning={meaning}
        label="Read with Rafa"
      >
        <p>Look at the word or words before the gap.</p>
      </DeskCards>
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.labelled ?? 0,
    limit = flowersLimit(file);
  if (!limit) return <small>Retell four nights to start mapping with Rafa.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read your map' : 'Place the labels'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextBed(file);
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Rafa
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>The places we knew</h3>
        {nav}
        {file.labelled < 24 && (
          <p>Retell night {file.labelled + 4} to open the next part of the map.</p>
        )}
        {labels.slice(0, file.labelled).map(({ book, what, where }) => (
          <div className="ev-before" key={book.id}>
            <small>
              Night {book.number} · {book.title}
            </small>
            <Line line={where} meaning={meaning} />
            <Line line={what} meaning={meaning} />
          </div>
        ))}
      </>
    );
  const { book, back, cursor } = job;
  return (
    <>
      <small>
        Map label {cursor + 1}/24 · {artwork.composition(book.number, false).landmarks[0].name}
      </small>
      <h3>{back ? 'Where did you find this?' : 'What belongs here?'}</h3>
      {nav}
      <div className="ev-before">
        <Line line={job.prompt} meaning={meaning} />
      </div>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => markPlace(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Rafa"
      />
      <details>
        <summary>
          Read night {book.number} · {book.title}
        </summary>
        {book.pages.map((line) => (
          <Line key={line.ar} line={line} meaning={meaning} />
        ))}
      </details>
    </>
  );
}
const tale = {
  id: FLOWERS,
  nights: flowers,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextBed(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Four dried flowers, four missing names. Iman thinks she knows whom to ask. Join the two parts of each sentence, then help Rafa put each memory back in its place.',
  closing: 'A seat for every pupil',
};
export default function Flowers(props) {
  return <Serial {...props} tale={tale} />;
}
