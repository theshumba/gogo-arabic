import { Key, Arabic } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { SADDLE, saddleLimit } from './serialLog.js';
import { saddle, nextSighting, recordReport } from './tales/saddle/index.js';
import * as artwork from './art/saddle.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Rafi · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>Colour practice · same shade, different noun</small>
      <Line line={book.joined} meaning={meaning} />
      <Line line={book.switched} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Colour practice · {book.connect.answer.en}</h3>
      <small>
        Which ending fits the noun? Here the dual ends in ān. A plural of things takes a feminine
        singular description.
      </small>
      <div className="ev-before">
        <Arabic>{book.noun.ar} …</Arabic>
        {meaning && <p>{book.noun.en}</p>}
      </div>
      <DeskCards
        side={book.connect}
        send={(ar) => send('fitColour', ar)}
        meaning={meaning}
        label="Match with Rafi"
      >
        <small>Shapes in this exercise</small>
        <Arabic>أَزْرَقُ، زَرْقَاءُ، أَزْرَقَانِ، زَرْقَاوَانِ</Arabic>
        <p>Masculine then feminine, first one and then two.</p>
      </DeskCards>
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.testimony ?? 0,
    limit = saddleLimit(file);
  if (!limit) return <small>Retell four nights to compare the first four reports.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read your reports' : 'Weigh the reports'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextSighting(file),
    count = file.testimony ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Rafi
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>What the witnesses saw</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to open four more reports.</p>}
        {saddle.slice(0, count).map(({ id, number, title, report }) => (
          <div className="ev-before" key={id}>
            <small>
              Night {number} · {title}
            </small>
            <Line line={report.line} meaning={meaning} />
            <Line line={report.answer} meaning={meaning} />
            <details>
              <summary>Why?</summary>
              <p>{report.reason}</p>
              {report.evidence.map((e) => (
                <Line key={e.citation} line={e.line} meaning={meaning} />
              ))}
            </details>
          </div>
        ))}
      </>
    );
  const { book, cursor } = job;
  return (
    <>
      <small>
        Report {cursor + 1}/24 · Night {book.number} · {book.title}
      </small>
      <h3>Can we say this for sure?</h3>
      {nav}
      <div className="ev-before">
        <small>The claim</small>
        <Line line={job.line} meaning={meaning} />
      </div>
      {job.evidence.map((e) => (
        <div key={e.citation}>
          <small>Rafi’s account · {e.citation}</small>
          <Line line={e.line} meaning={meaning} />
        </div>
      ))}
      <p>Use only this passage. Does it agree, disagree or leave the question open?</p>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => recordReport(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Rafi"
      />
    </>
  );
}
const tale = {
  id: SADDLE,
  nights: saddle,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextSighting(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Three people saw the blue camel at sunrise, in three different places. Help Rafi make sense of their stories. Match colours with nouns in a practice break. After four nights, decide which claims you can trust.',
  closing: 'A basket on the steps',
};
export default function Saddle(props) {
  return <Serial {...props} tale={tale} />;
}
