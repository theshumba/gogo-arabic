import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { GUIDE, guideLimit } from './serialLog.js';
import { guide, nextGuide, guideSomeone } from './tales/guide/index.js';
import * as artwork from './art/guide.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Mariam · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>A question from the mountain</small>
      <Line line={book.question} meaning={meaning} />
      <Line line={book.response} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Put the question back together</h3>
      <div className="ev-before">
        <small>The reply</small>
        <Line line={book.response} meaning={meaning} />
      </div>
      <p>Which word opens the question?</p>
      <Line line={book.blank} meaning={meaning} />
      <DeskCards
        side={book.connect}
        send={(ar) => send('askGuide', ar)}
        meaning={meaning}
        label="Ask Hamid"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.guidance ?? 0,
    limit = guideLimit(file);
  if (!limit) return <small>Retell four nights to match the first four questions.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the trail book' : 'Match the questions'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextGuide(file),
    count = file.guidance ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Mariam
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>Samir’s trail book</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to match four more questions.</p>}
        {Array.from({ length: count }, (_, guidance) => {
          const { book, answer, words } = nextGuide({ ...file, guidance });
          return (
            <div key={book.id}>
              <small>
                Night {book.number} · {book.title}
              </small>
              <Line line={answer} meaning={meaning} />
              <Line line={words} meaning={meaning} />
            </div>
          );
        })}
      </>
    );
  const { book, cursor } = job;
  return (
    <>
      <small>Answer {cursor + 1}/24</small>
      <h3>Which question did they ask?</h3>
      {nav}
      <Line line={job.words} meaning={meaning} />
      <details className="ev-before">
        <summary>Read that night again</summary>
        {book.pages.map((page, i) => (
          <Line key={i} line={page} meaning={meaning} />
        ))}
      </details>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => guideSomeone(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Mariam"
      />
    </>
  );
}
const tale = {
  id: GUIDE,
  nights: guide,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextGuide(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Samir has a pocketful of questions. Hamid has one answer left. Help Mariam remember what each person asked. After every four nights, match the replies to the questions in Samir’s trail book.',
  closing: 'An answer in the left pocket',
};
export default function Guide(props) {
  return <Serial {...props} tale={tale} />;
}
