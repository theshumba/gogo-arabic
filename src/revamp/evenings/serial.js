import { mix, compareWritten, canonical } from '../study/text.js';
import { adjust } from './tales/hours/clock.js';
import {
  firstEpisode,
  recapDue,
  WELL,
  longPages,
  SLATE,
  DOORS,
  HOURS,
  DOORSTEP,
  CARTS,
  DAY,
  VILLAGE,
  LETTERS,
  READERS,
  GATE,
  RECEIPTS,
  COUNTER,
  PLEDGE,
  KILN,
  INN,
  BARTER,
  RIVER,
  STABLE,
  HARVEST,
  MILL,
  FLOWERS,
  FENCE,
  CROSSING,
  NAMES,
  SADDLE,
  COUSIN,
  DRIFTS,
  EMBERS,
  MIST,
  WINTERS,
  GUIDE,
  APPRENTICE,
  PROMISE,
  SOUP,
  HELM,
  SHORE,
  DIVER,
  VOYAGES,
  WITNESS,
  ISLAND,
  MURAL,
  DEPUTY,
  ARBOUR,
  COURTESY,
  TONGUES,
  RESERVED,
  guessNights,
} from './serialLog.js';
// A stable order across restores. Give both sides four or five right answers
// and avoid long runs of a single position among the nine questions.
const orders = mix(
  Array.from({ length: 512 }, (_, i) => i.toString(2).padStart(9, '0')).filter(
    (order) =>
      !order.includes('0000') &&
      !order.includes('1111') &&
      [4, 5].includes(order.split('1').length - 1)
  ),
  WELL
);
export function firstDifference(input, answer) {
  const words = canonical(input, false).split(' '),
    model = canonical(answer, false).split(' ');
  const index = words.findIndex((word, i) => word !== model[i]);
  return index < 0 ? words.length + 1 : index + 1;
}
export function taleOf(source) {
  return source
    .trim()
    .split('\n\n')
    .map((block, i) => {
      const [header, ...rows] = block.split('\n').map((s) => s.split('|'));
      const [number, title] = header;
      if (+number !== i + 1 || rows.length !== 14) throw Error('Incomplete night ' + number);
      const pages = rows.slice(0, 3).map(([ar, en]) => ({ ar, en }));
      const questions = rows.slice(3, 12).map(([ar, en, yes, right, no, wrong, hint], j) => {
        const choices = [
          { ar: yes, en: right },
          { ar: no, en: wrong },
        ];
        if (orders[i][j] === '1') choices.reverse();
        return { ar, en, answer: yes, choices, hint, page: Math.floor(j / 3) };
      });
      const keepsakes = rows
        .slice(12)
        .map(([ar, en, after, meaning]) => ({ ar, en, after, meaning }));
      return {
        id: WELL + ':' + number,
        world: 'WELL',
        number: +number,
        title,
        teller: 'Jaddah',
        listener: 'Jaddah',
        pages,
        questions,
        keepsakes,
      };
    });
}
export function longReading(source) {
  const chapters = [];
  const paragraphs = source
    .trim()
    .split('\n\n')
    .flatMap((block, index) => {
      const [header, ...rows] = block.split('\n').map((s) => s.split('|'));
      const [number, title] = header;
      const start = chapters.reduce((n, ch) => n + ch.length, 0);
      if (+number !== index + 1) throw Error('Missing chapter ' + number);
      chapters.push({ start, length: rows.length, title });
      return rows.map(([ar, en], line) => ({ chapter: index, line, ar, en }));
    });
  if (paragraphs.length !== longPages) throw Error('Reading length and saved positions disagree');
  return { chapters, paragraphs };
}
export function seriesEvent(log, event, series, id = WELL) {
  const file = log.series?.[id] ?? firstEpisode(),
    { type, value } = event;
  const amend = (fields, source = file) => ({
    ...log,
    series: { ...log.series, [id]: { ...source, ...fields } },
    rev: log.rev + 1,
  });
  const right = () => amend({ step: file.step + 1 });
  const retry = () =>
    file.corrections === 65535 ? log : amend({ corrections: file.corrections + 1 });
  if (type === 'begin' && !log.series?.[id]) return amend({});
  if (
    id === WELL &&
    type === 'page' &&
    Number.isInteger(value) &&
    value >= 0 &&
    value <= longPages &&
    value !== file.long
  )
    return amend({ long: value });
  const n = file.marks.length,
    episode = series[n];
  if (!episode) return log;
  // The buyer chooses once, before the price appears. A different prediction
  // is just as valid and advances to exactly the same evidence on page three.
  if (id === SLATE && file.step === 1) {
    if (type !== 'quote' || !Number.isInteger(value) || value < 0 || value > 3) return log;
    return amend({ step: 2, quotes: (file.quotes ?? '') + value });
  }
  // In the family house a lead is a decision. It survives review and is
  // offered again as evidence when putting the ledger in order.
  if (id === DOORS && file.step === 1) {
    if (type !== 'trace' || (value !== 0 && value !== 1)) return log;
    return amend({ step: 2, traces: (file.traces ?? '') + value });
  }
  // A private hunch can be revised at the next pause. Choosing to wait
  // is valid, and the ending is the same regardless of the six guesses.
  if (id === DOORSTEP && file.step === 1 && guessNights.includes(episode.number)) {
    if (type !== 'guess' || !Number.isInteger(value) || value < 0 || value > 4) return log;
    return amend({ step: 2, guesses: (file.guesses ?? '') + value });
  }
  if (id === RESERVED && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'identifyTrace' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === TONGUES && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'interpretLine' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === COURTESY && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'hearFriend' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === ARBOUR && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'locatePlot' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === DEPUTY && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'hearOpinion' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === MURAL && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'readRequest' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === ISLAND && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'matchOwner' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === WITNESS && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'giveEvidence' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === VOYAGES && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'callBluff' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === DIVER && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'noteDive' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === SHORE && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'dateLetter' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === HELM && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'callCrew' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === SOUP && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'fillBowl' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === PROMISE && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'findGiver' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === APPRENTICE && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'hearVisitor' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === GUIDE && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'askGuide' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === WINTERS && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'readEvidence' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === MIST && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'swapView' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === EMBERS && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'serveGuest' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === DRIFTS && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'restoreMark' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === COUSIN && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'findChange' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === SADDLE && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'fitColour' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === NAMES && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'copyName' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === CROSSING && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'welcomeGuest' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === FENCE && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'speakAcross' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === FLOWERS && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'linkLabel' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === MILL && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'turnPeg' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === HARVEST && file.step === 1) {
    const { choices, answer } = episode.connect;
    if (type !== 'connect' || !choices.some((line) => line.ar === value)) return log;
    return answer.ar === value ? right() : retry();
  }
  if (id === STABLE && file.step === 1) {
    const { asked, ...position } = file;
    const side = asked ? episode.offer : episode.pick;
    if (type !== (asked ? 'offer' : 'request') || !side.choices.some((line) => line.ar === value))
      return log;
    if (side.answer.ar !== value) return retry();
    return asked ? amend({ step: 2 }, position) : amend({ asked: true });
  }
  if (id === RIVER && file.step === 1) {
    const { pivot, ...position } = file;
    const side = pivot ? episode.back : episode.front;
    if (type !== (pivot ? 'turn' : 'face') || !side.choices.some((line) => line.ar === value))
      return log;
    if (side.answer.ar !== value) return retry();
    return pivot ? amend({ step: 2 }, position) : amend({ pivot: true });
  }
  if (id === BARTER && file.step === 1) {
    const { flipped, ...position } = file;
    const side = flipped ? episode.back : episode.front;
    if (type !== (flipped ? 'ask' : 'give') || !side.choices.some((line) => line.ar === value))
      return log;
    if (side.answer.ar !== value) return retry();
    return flipped ? amend({ step: 2 }, position) : amend({ flipped: true });
  }
  if (id === INN && file.step === 1) {
    const { plate, ...position } = file;
    if (type === 'place' && [1, 2, 4, 5].includes(value) && plate !== value)
      return amend({ plate: value });
    if (type !== 'serve' || plate === undefined || value !== plate) return log;
    return value === episode.target ? amend({ step: 2 }, position) : retry();
  }
  if (id === KILN && file.step === 1) {
    const { turned, ...position } = file;
    if (!turned && type === 'actor' && episode.names.some((name) => name.ar === value))
      return value === episode.actor.ar ? amend({ turned: true }) : retry();
    if (turned && type === 'pass' && episode.forms.some((line) => line.ar === value))
      return value === episode.pass.result.ar ? amend({ step: 2 }, position) : retry();
    return log;
  }
  if (id === PLEDGE && file.step === 1) {
    const { stamp, ...position } = file;
    if (type === 'draft' && Number.isInteger(value) && value >= 0 && value < 3 && stamp !== value)
      return amend({ stamp: value });
    if (type !== 'seal' || stamp === undefined || stamp !== value) return log;
    return episode.pieces[stamp].ar === episode.word ? amend({ step: 2 }, position) : retry();
  }
  if (id === COUNTER && file.step === 1) {
    const { basket = '', ...position } = file;
    if (type === 'pack' && Number.isInteger(value) && value >= 0 && value < episode.goods.length) {
      const slot = String(value);
      if (basket.includes(slot)) {
        const rest = basket.replace(slot, '');
        return rest ? amend({ basket: rest }) : amend({}, position);
      }
      return basket.length < 2 ? amend({ basket: basket + slot }) : log;
    }
    if (type !== 'serve' || value !== basket || basket.length !== 2) return log;
    return [...basket].every((i) => episode.goods[i].wanted)
      ? amend({ step: 2 }, position)
      : retry();
  }
  if (id === RECEIPTS && file.step === 1) {
    const { share = 0, ...position } = file;
    if (
      type === 'share' &&
      Number.isInteger(value) &&
      value >= 0 &&
      value <= episode.purse &&
      share !== value
    )
      return value === 0 ? amend({}, position) : amend({ share: value });
    if (type !== 'pay' || share !== value) return log;
    return share === episode.pay ? amend({ step: 2 }, position) : retry();
  }
  if (id === GATE && file.step === 1) {
    const { tray = 0, ...position } = file;
    if (type === 'stone' && [-5, -1, 0, 1, 5].includes(value)) {
      const to = value === 0 ? 0 : tray + value;
      if (to < 0 || to > 30 || to === tray) return log;
      return to === 0 ? amend({}, position) : amend({ tray: to });
    }
    if (type !== 'count' || (value !== -1 && value !== tray)) return log;
    return value === episode.target ? amend({ step: 2 }, position) : retry();
  }
  if (id === READERS && file.step === 1) {
    if (type !== 'flag' || (value !== 0 && value !== 1)) return log;
    return amend({ step: 2, dots: (file.dots ?? '') + value });
  }
  if (id === LETTERS && file.step === 1) {
    if (type !== 'piece' || !episode.strips.includes(value)) return log;
    const { joined, ...position } = file;
    if (joined && value === episode.strips[0]) return log;
    if (episode.strips[joined ? 1 : 0] !== value) return retry();
    return joined ? amend({ step: 2 }, position) : amend({ joined: true });
  }
  if (id === VILLAGE && file.step === 1) {
    if (type !== 'head' || (value !== 0 && value !== 1)) return log;
    return amend({ step: 2, senses: (file.senses ?? '') + value });
  }
  if (id === DAY && file.step === 1) {
    if (type !== 'date' || !Number.isInteger(value) || value < 13 || value > 15) return log;
    return value === episode.target ? right() : retry();
  }
  if (id === CARTS && file.step === 1) {
    const { cart = episode.start, ...position } = file;
    if (type === 'move') {
      if (![-5, -1, 1, 5].includes(value)) return log;
      const to = cart + value;
      return to >= 1 && to <= 40 ? amend({ cart: to }) : log;
    }
    if (type === 'return' && cart !== episode.start) return amend({}, position);
    if (type !== 'deliver') return log;
    return cart === episode.destination ? amend({ step: 2 }, position) : retry();
  }
  if (id === HOURS && file.step === 1) {
    const { hand: tick = episode.appointment.start, ...position } = file;
    if (type === 'turn') {
      const moved = adjust(tick, value);
      return moved === tick ? log : amend({ hand: moved });
    }
    if (type !== 'check') return log;
    if (tick !== episode.appointment.target) return retry();

    // The spare clock is only present on its own page. The episode defines
    // the final position, so older lessons keep no transient hand values.
    return amend({ step: 2 }, position);
  }
  if (file.step < 3) return type === 'read' ? right() : log;
  if (file.step < 12) {
    if (type !== 'reply' || typeof value !== 'string') return log;
    const answer = episode.questions[file.step - 3].answer;
    return ['exact', 'letters'].includes(compareWritten(value, answer)) ? right() : retry();
  }
  if (recapDue(file)) {
    if (type !== 'recap' || typeof value !== 'string') return log;
    const expected = episode.recap[file.summary].ar;
    return ['exact', 'letters'].includes(compareWritten(value, expected))
      ? amend({ summary: file.summary + 1 })
      : retry();
  }
  return type === 'choose' && (value === 0 || value === 1)
    ? amend({ step: 0, summary: 0, marks: file.marks + value })
    : log;
}
