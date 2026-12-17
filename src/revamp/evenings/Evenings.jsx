import ReadingGuide from '../study/slips/Slip.jsx';
import { useEffect, useRef, useState } from 'react';
import { useNavKeys } from '../shell/keys.js';
import { readLook } from '../shell/looks.js';
import { eveningPlaces } from '../story/rooftops.js';
import { books, library } from './catalogue.js';
import { blank, loadLog, saveLog, validId } from './log.js';
import {
  regions,
  shelves,
  attempt,
  spoken,
  progress,
  openTo,
  action,
  invitation,
  isDone,
  nextDoor,
  withAudience,
  atPalace,
} from './play.js';
import { castArt, paint } from './art/twilight.js';
import * as oasis from './art/twilight.js';
import * as gallery from './art/gallery.js';
import * as yard from './art/yard.js';
import * as green from './art/green.js';
import * as canvas from './art/canvas.js';
import * as peaks from './art/peaks.js';
import * as harbour from './art/harbour.js';
import * as court from './art/court.js';
import * as home from './art/return.js';
const backdrop = {
  OAS: oasis,
  LIB: gallery,
  MKT: yard,
  FRM: green,
  CMP: canvas,
  MTN: peaks,
  CST: harbour,
  PAL: court,
  HOM: home,
};
const inWriting = (book) =>
  [
    'EVE-FRM-07',
    'EVE-CMP-01',
    'EVE-CMP-14',
    'EVE-CMP-21',
    'EVE-MTN-21',
    'EVE-MTN-24',
    'EVE-CST-03',
    'EVE-PAL-07',
    'EVE-PAL-24',
    'EVE-HOM-13',
    'EVE-HOM-14',
    'EVE-HOM-17',
    'EVE-HOM-22',
  ].includes(book.id);
const inSentence = (name) => name.replace(/^The /, 'the ');
const privateNotes = (book) => ['EVE-LIB-15', 'EVE-HOM-20', 'EVE-HOM-24'].includes(book.id);
import './dusk.css';

import { Arabic, Key } from './Leaf.jsx';
import { whenOpened } from '../shell/WhenOpened.jsx';
import {
  canAskJaddah,
  canAskRashid,
  canAskTariq,
  canAskHusna,
  canAskKhadija,
  canAskSafiya,
  canAskDima,
  canAskFarah,
  canAskTasnim,
  canAskHani,
  canAskBasim,
  canAskLatif,
  canAskSabir,
  canAskBashir,
  canAskTahir,
  canAskSalma,
  canAskUsama,
  canAskRazan,
  canAskShafi,
  canAskDawud,
  STABLE,
  canAskSamah,
  HARVEST,
  canAskMarwan,
  MILL,
  canAskRafa,
  FLOWERS,
  canAskSalih,
  FENCE,
  canAskMurad,
  CROSSING,
  canAskNahla,
  NAMES,
  canAskRafi,
  SADDLE,
  canAskYusra,
  COUSIN,
  canAskMahdi,
  DRIFTS,
  canAskKhalida,
  EMBERS,
  canAskAdila,
  MIST,
  canAskHana,
  WINTERS,
  canAskMariam,
  GUIDE,
  canAskAnwar,
  APPRENTICE,
  canAskImad,
  PROMISE,
  canAskHarun,
  SOUP,
  canAskCaptainSafiya,
  HELM,
  canAskNisrin,
  SHORE,
  canAskSalwa,
  DIVER,
  canAskZaki,
  VOYAGES,
  canAskLuay,
  WITNESS,
  canAskMays,
  ISLAND,
  canAskBadia,
  MURAL,
  canAskWafiq,
  DEPUTY,
  canAskNaima,
  ARBOUR,
  canAskHilal,
  COURTESY,
  canAskJumana,
  TONGUES,
  canAskRashida,
  RESERVED,
  MANUSCRIPT_CUP,
  PEN_BOOK,
  SEAT_BOOK,
  LEMON_BOOK,
  LETTERHEAD_BOOK,
  STAIR_BOOK,
  TIDE_BOOK,
  AMBER_BOOK,
  STORM_BOOK,
  PEARL_BOOK,
  BOTTLE_BOOK,
  ONION_BOOK,
  CLOUD_BOOK,
  GOAT_BOOK,
  ROPE_BOOK,
  PATH_BOOK,
  LAMP_BOOK,
  BOOTS_BOOK,
  ASH_BOOK,
  SAND_BOOK,
  ARWA_BOOK,
  HERDER_BOOK,
  SPOON_BOOK,
  SHORTCUT_BOOK,
  FIELDS_BOOK,
  ANT_BOOK,
  SACK_BOOK,
  HEN_BOOK,
  MEADOW_BOOK,
  RIVER,
  SLUICE_BOOK,
  BARTER,
  CUSHION_BOOK,
  INN,
  YARD_BOOK,
  KILN,
  CUP_BOOK,
  PLEDGE,
  PLANK_BOOK,
  COUNTER,
  HALA_BOOK,
  RECEIPTS,
  FIG_BOOK,
  GATE,
  SALT_BOOK,
  READERS,
  BASIM_BOOK,
  LETTERS,
  HANI_BOOK,
  VILLAGE,
  TASNIM_BOOK,
  DAY,
  FARAH_BOOK,
  CARTS,
  DIMA_BOOK,
  DOORSTEP,
  SAFIYA_TENT,
  HOURS,
  DOORS,
  WELL,
  CARAVAN,
  SLATE,
} from './serialLog.js';

const longTales = [
  {
    id: WELL,
    title: 'The well with two owners',
    ready: canAskJaddah,
    hint: 'Sit with Jaddah to start a tale that lasts 24 nights.',
    load: () => import('./Well.jsx'),
  },
  {
    id: CARAVAN,
    title: 'The caravan that went home',
    ready: canAskRashid,
    hint: 'Meet Captain Rashid on Caravan Road or sit with him for A story about a horse.',
    load: () => import('./Caravan.jsx'),
  },
  {
    id: SLATE,
    title: 'The boy who sold questions',
    ready: canAskTariq,
    hint: 'Open the road with Shaykh Tariq or sit with him for The man who sold the moon.',
    load: () => import('./Slate.jsx'),
  },
  {
    id: DOORS,
    title: "The seven doors of Husna's aunt",
    ready: canAskHusna,
    hint: 'Look among the crates in Husna’s date store or finish the groves to hear her story.',
    load: () => import('./Doors.jsx'),
  },
  {
    id: HOURS,
    title: 'The man who was always on time',
    ready: canAskKhadija,
    hint: 'Visit Khadija at the spring or sit down for The summer the spring stopped.',
    load: () => import('./Hours.jsx'),
  },
  {
    id: DOORSTEP,
    invitation: SAFIYA_TENT,
    returnTo: 'Safiya’s tent',
    ask: 'Safiya',
    title: 'Dates on the doorstep',
    ready: canAskSafiya,
    hint: 'Find Safiya’s tent on Caravan Road. She has a question for you about a parcel.',
    load: () => import('./Doorstep.jsx'),
  },
  {
    id: CARTS,
    title: 'The library that moved house',
    ready: canAskDima,
    invitation: DIMA_BOOK,
    returnTo: 'The blue one',
    ask: 'Dima',
    hint: 'Meet Dima in the Catalogue hall or open The blue one in the Library.',
    load: () => import('./Carts.jsx'),
  },
  {
    id: DAY,
    title: 'The missing day',
    ready: canAskFarah,
    invitation: FARAH_BOOK,
    returnTo: 'Why Farah counts the stairs',
    ask: 'Farah',
    hint: 'Restore the date in the Archives or open Why Farah counts the stairs in the Library.',
    load: () => import('./MissingDay.jsx'),
  },
  {
    id: VILLAGE,
    title: 'A dictionary of my village',
    ready: canAskTasnim,
    invitation: TASNIM_BOOK,
    returnTo: 'What one dot cost',
    ask: 'Tasnim',
    hint: 'Meet Tasnim at the Script School or look at the board in the vowel room.',
    load: () => import('./Village.jsx'),
  },
  {
    id: LETTERS,
    title: "The astronomer's neighbour",
    ready: canAskHani,
    invitation: HANI_BOOK,
    returnTo: 'The mistake that became a road',
    ask: 'Hani',
    hint: 'Meet Hani at the Observatory or open The mistake that became a road in the Library.',
    load: () => import('./Letters.jsx'),
  },
  {
    id: READERS,
    title: 'The book that its readers wrote',
    ready: canAskBasim,
    invitation: BASIM_BOOK,
    returnTo: "The bookseller's confession",
    ask: 'Basim',
    hint: 'Find the new copy at Basim’s bookstall or finish the Catalogue.',
    load: () => import('./Readers.jsx'),
  },
  {
    id: GATE,
    title: 'The argument with the camels in it',
    ready: canAskLatif,
    invitation: SALT_BOOK,
    returnTo: 'A question nobody could look up',
    ask: 'Latif',
    hint: 'Find a grain of salt on the welcome room bookshelf or open both accounts of the camels on this shelf.',
    load: () => import('./Gate.jsx'),
  },
  {
    id: RECEIPTS,
    title: 'The honest thief',
    ready: canAskSabir,
    invitation: FIG_BOOK,
    returnTo: 'A debt of one fig',
    ask: 'Sabir',
    hint: 'Open A debt of one fig or visit Sabir at the Trade Council.',
    load: () => import('./Receipts.jsx'),
  },
  {
    id: COUNTER,
    title: 'Forty days a shopkeeper',
    ready: canAskBashir,
    invitation: HALA_BOOK,
    returnTo: 'Thirty years at one counter',
    ask: 'Bashir',
    hint: 'Open Thirty years at one counter or finish the Provision Lanes.',
    load: () => import('./Counter.jsx'),
  },
  {
    id: PLEDGE,
    title: 'The weight of a word',
    ready: canAskTahir,
    invitation: PLANK_BOOK,
    returnTo: 'A bargain that both sides lost',
    ask: 'Tahir',
    hint: 'Open A bargain that both sides lost or finish the Trade Council.',
    load: () => import('./Pledge.jsx'),
  },
  {
    id: KILN,
    title: "The potter's three daughters",
    ready: canAskSalma,
    invitation: CUP_BOOK,
    returnTo: 'The same cup every year',
    ask: 'Salma',
    hint: 'Look for coffee at Maysun’s in Evening Square or finish the Craft Streets.',
    load: () => import('./Kiln.jsx'),
  },
  {
    id: INN,
    title: 'The inn at the crossroads',
    ready: canAskUsama,
    invitation: YARD_BOOK,
    returnTo: 'The yard when it is empty',
    ask: 'Usama',
    hint: 'Open The yard when it is empty or finish the Caravan arrival yard.',
    load: () => import('./Inn.jsx'),
  },
  {
    id: BARTER,
    title: 'The night market',
    ready: canAskRazan,
    invitation: CUSHION_BOOK,
    returnTo: 'The cushion by the wall',
    ask: 'Razan',
    hint: 'Find the cushions in Razan’s story room off Evening Square.',
    load: () => import('./Barter.jsx'),
  },
  {
    id: RIVER,
    title: 'The year the river moved',
    ready: canAskShafi,
    invitation: SLUICE_BOOK,
    returnTo: 'The night the sluice stuck',
    ask: 'Shafi and Hanan',
    hint: 'Open The night the sluice stuck or finish the Canal Junction.',
    load: () => import('./River.jsx'),
  },
  {
    id: STABLE,
    title: 'The donkey who inherited a farm',
    ready: canAskDawud,
    invitation: MEADOW_BOOK,
    returnTo: 'Sheep in the wrong meadow',
    ask: 'Dawud',
    hint: 'Open Sheep in the wrong meadow or finish the keeper’s yard.',
    load: () => import('./Stable.jsx'),
  },
  {
    id: HARVEST,
    title: 'Seven bad harvests',
    ready: canAskSamah,
    invitation: HEN_BOOK,
    returnTo: 'Three ways to catch a hen',
    ask: 'Samah',
    hint: 'Open Three ways to catch a hen or finish the Farm Square.',
    load: () => import('./Harvest.jsx'),
  },
  {
    id: MILL,
    title: "The miller's silence",
    ready: canAskMarwan,
    invitation: SACK_BOOK,
    returnTo: 'A noise in the grain store',
    ask: 'Marwan',
    hint: 'Find the bag of wheat outside the mill or finish the Workshop court.',
    load: () => import('./Mill.jsx'),
  },
  {
    id: FLOWERS,
    title: 'The girl who talked to bees',
    ready: canAskRafa,
    invitation: ANT_BOOK,
    returnTo: 'The weather, according to ants',
    ask: 'Rafa',
    hint: 'Open The weather, according to ants or bring in the harvest.',
    load: () => import('./Flowers.jsx'),
  },
  {
    id: FENCE,
    title: 'The fence',
    ready: canAskSalih,
    invitation: FIELDS_BOOK,
    returnTo: 'The field that nobody ploughs',
    ask: 'Salih',
    hint: 'Stand by the fields on the edge of Farm Square and open The field that nobody ploughs.',
    load: () => import('./Fence.jsx'),
  },
  {
    id: CROSSING,
    title: 'The long way to the sea',
    ready: canAskMurad,
    invitation: SHORTCUT_BOOK,
    returnTo: 'A journey of one day that took a year',
    ask: 'Murad',
    hint: 'Open A journey of one day that took a year or finish Departure.',
    load: () => import('./Crossing.jsx'),
  },
  {
    id: NAMES,
    title: 'The guest with no name',
    ready: canAskNahla,
    invitation: SPOON_BOOK,
    returnTo: 'The guest who took the spoon',
    ask: 'Nahla',
    hint: 'Open The guest who took the spoon or complete Camp welcome.',
    load: () => import('./Names.jsx'),
  },
  {
    id: SADDLE,
    title: 'The blue camel',
    ready: canAskRafi,
    invitation: HERDER_BOOK,
    returnTo: 'The herder who could count to four',
    ask: 'Rafi',
    hint: 'Open The herder who could count to four or finish the herd trial.',
    load: () => import('./Saddle.jsx'),
  },
  {
    id: COUSIN,
    title: "Yusra's cousin and the wolf",
    ready: canAskYusra,
    invitation: ARWA_BOOK,
    returnTo: 'What Arwa actually saw',
    ask: 'Yusra',
    hint: 'Open What Arwa actually saw or finish the story circle.',
    load: () => import('./Cousin.jsx'),
  },
  {
    id: DRIFTS,
    title: 'The map in the sand',
    ready: canAskMahdi,
    invitation: SAND_BOOK,
    returnTo: 'The well in the story',
    ask: 'Mahdi',
    hint: 'Open The well in the story or finish the Stars trial.',
    load: () => import('./Drifts.jsx'),
  },
  {
    id: EMBERS,
    title: 'The fire that was never put out',
    ready: canAskKhalida,
    invitation: ASH_BOOK,
    returnTo: 'Ashes',
    ask: 'Khalida',
    hint: 'Open the folio on the table in the council tent and find Ashes.',
    load: () => import('./Embers.jsx'),
  },
  {
    id: MIST,
    title: 'The village above the cloud',
    ready: canAskAdila,
    invitation: BOOTS_BOOK,
    returnTo: 'Two friends and one pair of boots',
    ask: 'Adila',
    hint: 'Open Two friends and one pair of boots or finish the Mountain Arrival trial.',
    load: () => import('./Mist.jsx'),
  },
  {
    id: WINTERS,
    title: 'Three winters',
    ready: canAskHana,
    invitation: LAMP_BOOK,
    returnTo: 'Who lights the first lamp?',
    ask: 'Hana',
    hint: 'Open Who lights the first lamp? or finish the Hearth trial.',
    load: () => import('./Winters.jsx'),
  },
  {
    id: GUIDE,
    title: 'The last guide',
    ready: canAskMariam,
    invitation: PATH_BOOK,
    returnTo: 'A path that moved',
    ask: 'Mariam',
    hint: 'Open A path that moved or finish the Pass trial.',
    load: () => import('./Guide.jsx'),
  },
  {
    id: APPRENTICE,
    title: 'The apprentice who listened',
    ready: canAskAnwar,
    invitation: ROPE_BOOK,
    returnTo: 'A rope as long as a story',
    ask: 'Anwar',
    hint: 'Open A rope as long as a story or finish the Hearth trial.',
    load: () => import('./Apprentice.jsx'),
  },
  {
    id: PROMISE,
    title: 'The bridge that was promised',
    ready: canAskImad,
    invitation: GOAT_BOOK,
    returnTo: 'The visitor who was afraid of goats',
    ask: 'Imad',
    hint: 'Open The visitor who was afraid of goats or finish the Pass trial.',
    load: () => import('./Promise.jsx'),
  },
  {
    id: SOUP,
    title: 'The soup house',
    ready: canAskHarun,
    invitation: CLOUD_BOOK,
    returnTo: 'A cloud in the kitchen',
    ask: 'Harun',
    hint: 'Look at the table in the kitchen off Hearth Lane.',
    load: () => import('./Soup.jsx'),
  },
  {
    id: HELM,
    title: 'The ship with no captain',
    ready: canAskCaptainSafiya,
    invitation: ONION_BOOK,
    returnTo: 'The captain who steered by smell',
    ask: 'Captain Safiya',
    hint: 'Open The captain who steered by smell or pass the Voyage trial.',
    load: () => import('./Helm.jsx'),
  },
  {
    id: SHORE,
    title: 'Letters from the far shore',
    ready: canAskNisrin,
    invitation: BOTTLE_BOOK,
    returnTo: 'A letter in a bottle',
    ask: 'Nisrin',
    hint: 'Open A letter in a bottle or pass the Deliveries trial.',
    load: () => import('./Shore.jsx'),
  },
  {
    id: DIVER,
    title: "The diver's notebook",
    ready: canAskSalwa,
    invitation: PEARL_BOOK,
    returnTo: 'The pearl that was a button',
    ask: 'Salwa',
    hint: 'Open The pearl that was a button or pass the Arrival quay trial.',
    load: () => import('./Diver.jsx'),
  },
  {
    id: VOYAGES,
    title: 'The eleven voyages of Zaki',
    ready: canAskZaki,
    invitation: STORM_BOOK,
    returnTo: 'Zaki in the great storm',
    ask: 'Zaki',
    hint: 'Open Zaki in the great storm or pass the Voyage trial.',
    load: () => import('./Voyages.jsx'),
  },
  {
    id: WITNESS,
    title: 'Who moved the lamp?',
    ready: canAskLuay,
    invitation: AMBER_BOOK,
    returnTo: 'The night of the green lamp',
    ask: 'Luay',
    hint: 'Open The night of the green lamp or pass the Deliveries trial.',
    load: () => import('./Witness.jsx'),
  },
  {
    id: ISLAND,
    title: 'The island of lost property',
    ready: canAskMays,
    invitation: TIDE_BOOK,
    returnTo: 'The highest tide of the year',
    ask: 'Mays',
    hint: 'Look at the railing on the wet boards of the Delivery quay.',
    load: () => import('./Island.jsx'),
  },
  {
    id: MURAL,
    title: 'The door that was drawn on a wall',
    ready: canAskBadia,
    invitation: STAIR_BOOK,
    returnTo: 'The stair that is not needed',
    ask: 'Badia',
    hint: 'Open The stair that is not needed or pass the Reading gallery trial.',
    load: () => import('./Mural.jsx'),
  },
  {
    id: DEPUTY,
    title: 'Mistaken for somebody important',
    ready: canAskWafiq,
    invitation: LETTERHEAD_BOOK,
    returnTo: 'The longest letter in the building',
    ask: 'Wafiq',
    hint: 'Open The longest letter in the building or pass the Chancery trial.',
    load: () => import('./Deputy.jsx'),
  },
  {
    id: ARBOUR,
    title: 'The garden with a plan',
    ready: canAskNaima,
    invitation: LEMON_BOOK,
    returnTo: 'Too many lemons',
    ask: 'Naima',
    hint: 'Open Too many lemons or pass the Palace gardens trial.',
    load: () => import('./Arbour.jsx'),
  },
  {
    id: COURTESY,
    title: 'Two old friends and a chair',
    ready: canAskHilal,
    invitation: SEAT_BOOK,
    returnTo: 'The seat that Rafid will not take',
    ask: 'Hilal',
    hint: 'Open The seat that Rafid will not take or pass the Audience trial.',
    load: () => import('./Courtesy.jsx'),
  },
  {
    id: TONGUES,
    title: 'The interpreter',
    ready: canAskJumana,
    invitation: PEN_BOOK,
    returnTo: 'How Raif chooses a pen',
    ask: 'Jumana',
    hint: 'Open How Raif chooses a pen or pass the Council trial.',
    load: () => import('./Tongues.jsx'),
  },
  {
    id: RESERVED,
    title: 'The empty chair',
    ready: canAskRashida,
    invitation: MANUSCRIPT_CUP,
    returnTo: 'A cup in the manuscript room',
    ask: 'Rashida',
    hint: 'In the Royal court, look at the entrance to the manuscript room.',
    load: () => import('./Reserved.jsx'),
  },
].map((t) => ({ ...t, world: t.id.split('-')[1], Screen: whenOpened(t.title, t.load) }));
function Painting({ book, morning, artwork }) {
  const ref = useRef(null);
  useEffect(() => {
    const { composition, scene } = artwork ?? backdrop[book.world];
    const info = composition(book.number, morning, readLook().row, book.listener),
      paper = scene(info);
    const canvas = ref.current;
    let live = true;
    paint(canvas, paper, null, info.seats);
    castArt()
      .then((art) => {
        if (live) paint(canvas, paper, art, info.seats);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [artwork, book, morning]);
  return (
    <canvas
      ref={ref}
      width="352"
      height="144"
      role="img"
      aria-label={
        artwork
          ? 'Night ' + book.number + ' with ' + book.teller + ' · ' + book.title
          : morning
            ? privateNotes(book)
              ? 'A morning alone with the register'
              : inWriting(book)
                ? 'Writing to ' + inSentence(book.listener) + ' in the morning'
                : 'Sitting with ' + book.listener + ' in the morning'
            : book.world === 'HOM'
              ? book.number <= 2
                ? 'Upstairs, listening to voices below'
                : book.number === 20
                  ? 'A basket left at the door'
                  : 'An evening at home with ' + book.teller
              : 'An evening with ' + book.teller + ' in the ' + regions[book.world].name
      }
    />
  );
}
function Invitation({ log, visit, world, chooseWorld, earned, opening, enter }) {
  const [shelf, showShelf] = useState(false);
  const book = withAudience(invitation(log.files, log.current, world), log.files);
  const file = log.files[book.id];
  const local = books.filter((b) => b.world === world);
  const done = local.filter((b) => isDone(log.files[b.id])).length;
  const trail = isDone(file) && local.find((b) => !openTo(log.files, b.id));
  const [filter, setFilter] = useState('All');
  const choices = local.filter(
    (b) =>
      filter === 'All' ||
      (filter === 'Retold'
        ? isDone(log.files[b.id])
        : filter === 'In the streets'
          ? eveningPlaces[b.id]
          : openTo(log.files, b.id) && !isDone(log.files[b.id]))
  );
  return (
    <>
      <Painting book={book} morning={file?.page === 8} />
      <section className="ev-paper">
        <div className="ev-kicker">
          {regions[world].name} · {done} of {local.length} retold
        </div>
        <h2>{book.title}</h2>
        <p>
          {privateNotes(book)
            ? book.world === 'HOM'
              ? 'Keep this one to yourself. Use your private notebook in the morning.'
              : 'Latif tells the story. Keep the morning for your own notes.'
            : book.id === 'EVE-HOM-02'
              ? 'Mum and Khadija are talking below. Decide what to tell Mum tomorrow.'
              : inWriting(book)
                ? book.teller +
                  ' tells the story. Write to ' +
                  inSentence(book.listener) +
                  ' in the morning.'
                : book.teller === book.listener
                  ? book.teller + ' tells the story. Come back with an answer in the morning.'
                  : book.teller +
                    ' tells the story. In the morning, tell it to ' +
                    inSentence(book.listener) +
                    '.'}
        </p>
        <p>{book.aim}</p>
        {trail && <p>Another story is waiting. {eveningPlaces[trail.id].clue}</p>}
        <div className="ev-actions">
          <Key first className="ev-primary" onClick={() => visit(book.id)}>
            {file
              ? isDone(file)
                ? 'Read again'
                : 'Continue · ' + progress(file, book)
              : book.world === 'HOM' && book.number <= 2
                ? 'Go upstairs'
                : book.id === 'EVE-HOM-20'
                  ? 'Wait by the door'
                  : 'Sit with ' + inSentence(book.teller)}
          </Key>
          <Key aria-expanded={shelf} onClick={() => showShelf(!shelf)}>
            {shelf ? 'Close the shelf' : 'Choose a story'}
          </Key>
        </div>
        {longTales
          .filter((t) => t.world === world)
          .map((t) =>
            t.ready(opening, log) ? (
              <Key key={t.id} onClick={() => enter(t)}>
                {t.title} · {log.series?.[t.id]?.marks.length ?? 0}/24 nights
              </Key>
            ) : (
              <small key={t.id}>{t.hint}</small>
            )
          )}
        {shelf && (
          <div className="ev-shelf">
            {earned.length > 1 && (
              <div className="ev-actions" role="group" aria-label="Reached worlds">
                {earned.map((code) => (
                  <Key
                    key={code}
                    aria-pressed={code === world}
                    onClick={() => {
                      chooseWorld(code);
                      setFilter('All');
                    }}
                  >
                    {regions[code].name} ·{' '}
                    {books.filter((b) => b.world === code && isDone(log.files[b.id])).length}/
                    {books.filter((b) => b.world === code).length}
                  </Key>
                ))}
              </div>
            )}
            <div className="ev-actions">
              {['All', 'Unfinished', 'In the streets', 'Retold'].map((name) => (
                <Key key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
                  {name}
                </Key>
              ))}
            </div>
            {!choices.length && <p>No stories here yet.</p>}
            <div className="ev-grid">
              {choices.map((b) =>
                openTo(log.files, b.id) ? (
                  <Key key={b.id} onClick={() => visit(b.id)}>
                    <strong>{b.title}</strong>
                    <small>
                      {privateNotes(b)
                        ? b.teller + ' · Private notes'
                        : b.teller + ' to ' + withAudience(b, log.files).listener}{' '}
                      · {progress(log.files[b.id], b)}
                    </small>
                  </Key>
                ) : (
                  <article key={b.id}>
                    <strong>{b.title}</strong>
                    <small>{eveningPlaces[b.id].clue}</small>
                  </article>
                )
              )}
            </div>
          </div>
        )}
      </section>
    </>
  );
}

function Words({ book }) {
  return (
    <div className="ev-words">
      {book.words.map((w) => (
        <div key={w.ar}>
          <Arabic>{w.ar}</Arabic>
          <small>
            {w.read} · {w.en}
          </small>
        </div>
      ))}
    </div>
  );
}
function Reading({ file, book, send, palace, shelf }) {
  const [n, setN] = useState(file.page);
  const [at, step] = useState(null);
  const [meaning, show] = useState(false);
  const [words, toggle] = useState(false);
  const line = book.pages[n],
    parts = line.ar.split(' ');
  function turn(delta) {
    if (delta > 0 && file.page === n) send('next');
    setN(Math.min(7, n + delta));
    step(null);
    show(false);
  }
  return (
    <>
      <div className="ev-kicker">
        {book.teller} · {n + 1} of 8
      </div>
      <Arabic className="ev-read" aria-live="polite">
        {parts.map((s, i) => (
          <span key={i}>
            {i ? ' ' : ''}
            {at === i ? <mark>{s}</mark> : s}
          </span>
        ))}
      </Arabic>
      <ReadingGuide row={line} />
      {meaning && <p className="ev-gloss">{line.en}</p>}
      {at !== null && (
        <div className="ev-feature" role="status">
          <span lang="ar" dir="rtl">
            {parts[at]}
          </span>
          <small>
            Word {at + 1} of {parts.length}
          </small>
        </div>
      )}
      <div className="ev-actions">
        <Key first className="ev-primary" onClick={() => turn(1)}>
          {n === 7
            ? privateNotes(book)
              ? 'Open your notebook'
              : inWriting(book)
                ? 'Write to ' + inSentence(book.listener)
                : book.teller === book.listener
                  ? 'Answer ' + inSentence(book.listener)
                  : 'Retell to ' + inSentence(book.listener)
            : 'Next line'}
        </Key>

        {book.id === 'EVE-CST-09' &&
          n === 7 &&
          (palace ? (
            <Key onClick={() => send('shakir')}>Retell to Shakir</Key>
          ) : (
            <Key onClick={shelf}>Keep for Shakir at the Palace</Key>
          ))}
        <Key disabled={n === 0} onClick={() => turn(-1)}>
          Previous
        </Key>
        <Key
          aria-pressed={meaning}
          onClick={() => {
            if (!meaning && n === file.page) send('help');
            show(!meaning);
          }}
        >
          Meaning
        </Key>
      </div>
      <div className="ev-actions">
        <Key onClick={() => step(at === null ? 0 : at + 1 === parts.length ? null : at + 1)}>
          {at === null ? 'Word by word' : at + 1 === parts.length ? 'Whole line' : 'Next word'}
        </Key>
        {at !== null && (
          <Key disabled={!at} onClick={() => step(at - 1)}>
            Previous word
          </Key>
        )}
        <Key aria-expanded={words} onClick={() => toggle(!words)}>
          Three words
        </Key>
      </div>
      {words && <Words book={book} />}
    </>
  );
}
function Transcript({ book, retold = false }) {
  const [meaning, show] = useState(false);
  return (
    <section className="ev-script">
      <div className="ev-actions">
        <h3>
          {retold
            ? privateNotes(book)
              ? 'Your three notes'
              : inWriting(book)
                ? 'Your letter to ' + inSentence(book.listener)
                : book.id === 'EVE-CST-22'
                  ? 'Your rehearsal with Hani'
                  : 'What you told ' + book.listener
            : book.teller + '’s story'}
        </h3>
        <Key aria-pressed={meaning} onClick={() => show(!meaning)}>
          Show English
        </Key>
      </div>
      {(retold ? book.turns : book.pages).map((line) => (
        <div key={line.ar}>
          {retold && (
            <>
              <Arabic>{line.question.ar}</Arabic>
              {meaning && <p className="ev-gloss">{line.question.en}</p>}
            </>
          )}
          <Arabic>{line.ar}</Arabic>
          {meaning && <p className="ev-gloss">{line.en}</p>}
        </div>
      ))}
      {retold && book.proof && <Citation book={book} meaning={meaning} />}
      <Words book={book} />
    </section>
  );
}
function Slate({ book, file, send, practice }) {
  const [typed, write] = useState(false);
  const [answer, setAnswer] = useState('');
  const [meaning, show] = useState(false);
  const [model, note] = useState(false);
  const [repair, setRepair] = useState('');
  const [prior, read] = useState(false);
  const [piece, step] = useState(null);
  const { turn, slate } = file;
  const prompt = book.turns[turn],
    speech = prompt.question.ar.split(' ');
  const input = useRef(null),
    area = useRef(null);
  useEffect(() => {
    if (typed) input.current.focus();
    else if (practice) area.current.querySelector('button:not([disabled])')?.focus();
  }, [typed, practice]);
  function focus() {
    requestAnimationFrame(() => {
      const first = area.current?.querySelector('button:not([disabled])');
      first?.focus({ preventScroll: true });
    });
  }
  function tell() {
    const v = typed ? answer : undefined;
    const result = attempt(prompt, slate, v);
    send('answer', v);
    if (!result.ok) {
      setRepair(result.message);
      if (typed) input.current?.focus();
      else focus();
    }
  }
  const ready = typed ? answer.trim().length > 0 : slate.length === 3;
  return (
    <>
      <div className="ev-kicker">
        {practice ? 'Practice' : 'Morning'} ·{' '}
        {privateNotes(book)
          ? 'Private note ' + (Math.floor(turn / 2) + 1) + ' of 3'
          : inWriting(book)
            ? 'Letter to ' + inSentence(book.listener)
            : book.listener}{' '}
        · {turn + 1} of 6
      </div>
      <Arabic aria-live="polite" className="ev-request">
        {speech.map((word, i) => (
          <span key={i}>
            {i ? ' ' : ''}
            {i === piece ? <mark>{word}</mark> : word}
          </span>
        ))}
      </Arabic>
      {meaning && <p className="ev-gloss">{prompt.question.en}</p>}
      {book.id === 'EVE-CMP-22' && (
        <p>{turn < 3 ? 'Answer as the thirsty traveller.' : 'Now answer as Suad.'}</p>
      )}
      {prompt.task && <p>{prompt.task}</p>}
      {meaning && <p className="ev-gloss">Your reply · {prompt.en}</p>}
      {model && (
        <div className="ev-feature">
          <small>Notebook</small>
          <Arabic>{prompt.ar}</Arabic>
        </div>
      )}
      {repair && (
        <p className="ev-message" role="status">
          {repair}
        </p>
      )}
      {typed ? (
        <>
          <label>
            Write the notebook line. Vowels are optional.
            <input
              ref={input}
              lang="ar"
              dir="rtl"
              value={answer}
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
              maxLength={190}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.repeat && !e.nativeEvent.isComposing && ready) {
                  e.preventDefault();
                  tell();
                }
              }}
            />
          </label>
        </>
      ) : (
        <>
          <div className="ev-slate" aria-live="polite">
            <small>{slate.length} / 3</small>
            {slate ? (
              <Arabic>{spoken(prompt, slate)}</Arabic>
            ) : (
              <span>Pick three pieces in order.</span>
            )}
          </div>
          <div ref={area} className="ev-pieces" dir="rtl">
            {prompt.order.map((k, i) => (
              <Key
                lang="ar"
                key={k}
                first={slate.length < 3 && i === prompt.order.findIndex((d) => !slate.includes(d))}
                disabled={slate.includes(k) || slate.length === 3}
                aria-pressed={slate.includes(k)}
                onClick={() => {
                  send('tile', k);
                  if (slate.length === 2)
                    requestAnimationFrame(() =>
                      area.current?.nextElementSibling
                        ?.querySelector('button')
                        ?.focus({ preventScroll: true })
                    );
                  else focus();
                }}
              >
                {prompt.choices[k]}
              </Key>
            ))}
          </div>
        </>
      )}
      <div className="ev-actions">
        <Key first={slate.length === 3} className="ev-primary" disabled={!ready} onClick={tell}>
          {privateNotes(book)
            ? 'Keep this line'
            : inWriting(book)
              ? 'Write this line'
              : book.teller === book.listener
                ? 'Answer ' + inSentence(book.listener)
                : 'Tell ' + inSentence(book.listener)}
        </Key>
        {!typed && (
          <Key
            disabled={!slate}
            onClick={() => {
              send('undo');
              focus();
            }}
          >
            Undo
          </Key>
        )}
        <Key onClick={() => write(!typed)}>{typed ? 'Use pieces' : 'Type instead'}</Key>
      </div>
      <div className="ev-actions">
        <Key
          aria-pressed={meaning}
          onClick={() => {
            if (!meaning) send('help');
            show(!meaning);
          }}
        >
          Meaning
        </Key>
        <Key
          onClick={() => step(piece === null ? 0 : piece + 1 === speech.length ? null : piece + 1)}
        >
          {piece === null
            ? 'Word by word'
            : piece + 1 === speech.length
              ? 'Whole question'
              : 'Next word'}
        </Key>
        <Key
          aria-pressed={model}
          onClick={() => {
            if (!model) send('help');
            note(!model);
          }}
        >
          Notebook line
        </Key>
        <Key
          aria-expanded={prior}
          onClick={() => {
            if (!prior) send('help');
            read(!prior);
          }}
        >
          Read the story
        </Key>
      </div>
      {prior && (
        <>
          <p>{book.aim}</p>
          {turn > 0 && (
            <div className="ev-before">
              <small>Last line</small>
              <Arabic>{book.turns[turn - 1].ar}</Arabic>
            </div>
          )}
          <Transcript book={book} />
        </>
      )}
    </>
  );
}
function Sequence({ book, meaning, slate, send }) {
  const {
    options,
    note: { sequence },
    right,
  } = book.proof;
  const [miss, mark] = useState(null);
  const cards = useRef(null),
    check = useRef(null);
  const short = book.id === 'EVE-FRM-13';
  const count = slate.length;
  function pick(i) {
    mark(null);
    const selected = slate.includes(String(i));
    send('card', String(i));
    if (!selected && count === 2)
      requestAnimationFrame(() => check.current?.querySelector('button')?.focus());
  }
  function prove() {
    const wrong = [...slate].findIndex((k, i) => k !== right[i]);
    if (wrong >= 0) {
      mark(wrong);
      requestAnimationFrame(() =>
        cards.current?.querySelector('button[aria-pressed="false"]')?.focus()
      );
    }
    send('prove', slate);
  }
  return (
    <>
      <div className="ev-cards" ref={cards}>
        {options.map((i, index) => {
          const position = slate.indexOf(i);
          return (
            <Key
              first={index === 0}
              key={i}
              className="ev-end"
              aria-pressed={position >= 0}
              onClick={() => pick(i)}
            >
              <small>
                {position >= 0 ? 'Step ' + (position + 1) + ' · Undo here' : 'Note ' + 'ABC'[index]}
              </small>
              <Arabic>{sequence[i].ar}</Arabic>
              {meaning && <small>{sequence[i].en}</small>}
            </Key>
          );
        })}
      </div>
      <div ref={check} className="ev-actions">
        <Key disabled={count < 3} className="ev-primary" onClick={prove}>
          Check the order
        </Key>
        <small aria-live="polite">
          {count} of 3
          {short
            ? ' · ' +
              [...slate].reduce((n, i) => n + sequence[i].ar.split(' ').length, 0) +
              ' of 10 words'
            : ''}
        </small>
      </div>
      {miss !== null && (
        <p role="status" className="ev-message">
          {short
            ? miss === 0
              ? 'Begin with what fell.'
              : 'You have the beginning. Where did it fall?'
            : miss === 0
              ? 'The first note belongs later. Start with what happened first.'
              : 'The first note is right. Swap the two that followed it.'}
        </p>
      )}
      {count > 0 && (
        <div className="ev-before" aria-live="polite">
          <small>{short ? 'Your ten words' : 'Your field notes'}</small>
          <Arabic>{[...slate].map((i) => sequence[i].ar).join(' ')}</Arabic>
          {meaning && <p className="ev-gloss">{[...slate].map((i) => sequence[i].en).join(' ')}</p>}
        </div>
      )}
    </>
  );
}
// The single-word headline leads naturally into the first fragment of the long answer.
function Heading({ book, send, onWord }) {
  const [meaning, show] = useState(false);
  const [miss, mark] = useState(null);
  const { words } = book;
  const area = useRef(null);
  useEffect(() => {
    area.current?.querySelector('button')?.focus({ preventScroll: true });
  }, []);
  return (
    <>
      <div className="ev-kicker">Dalia’s one word</div>
      <Arabic className="ev-request">{book.proof.note.lead.ar}</Arabic>
      {meaning && <p className="ev-gloss">{book.proof.note.lead.en}</p>}
      <p>Give her one word. Then give her ten.</p>
      <div ref={area} className="ev-actions">
        {words.map(({ ar, en }, i) => (
          <Key first={i === 0} key={ar} onClick={() => (i === 1 ? onWord() : mark(i))}>
            <Arabic>{ar}</Arabic>
            {meaning && <small>{en}</small>}
          </Key>
        ))}
        <Key
          aria-pressed={meaning}
          onClick={() => {
            if (!meaning) send('help');
            show(!meaning);
          }}
        >
          Meaning
        </Key>
      </div>
      {miss !== null && (
        <p role="status" className="ev-message">
          {miss === 0
            ? 'What was inside the scarecrow’s shirt?'
            : 'The children held the hat. What fell out of it?'}
        </p>
      )}
    </>
  );
}
function Amendments({ note, stop = note.edits.length, meaning }) {
  return note.edits.slice(0, stop).map((line, i) => (
    <div key={i}>
      <small>
        Correction {i + 1} · Source line {line.page + 1}
      </small>
      <Arabic>{line.ar}</Arabic>
      {meaning && <p className="ev-gloss">{line.en}</p>}
      <small>Clerk’s copy</small>
      <Arabic>
        {line.original.map((part, k) => (
          <span key={k}>
            {k ? ' ' : ''}
            {line.part === k ? <del>{part}</del> : part}
          </span>
        ))}
        .
      </Arabic>
    </div>
  ));
}
function PassItOn({ book, slate, send }) {
  const at = slate.length,
    { right, options, note } = book.proof,
    answer = right[at],
    relay = note.path?.[at],
    slip = note.manifest?.[at],
    line = Math.floor(at / 2),
    edit = note.edits?.[line],
    repairing = !!edit && at % 2 === 1,
    voice =
      (edit && { ...edit.draft, page: edit.page }) ||
      (note.home && book.pages[relay.page]) ||
      slip ||
      (relay
        ? at === 0
          ? { ar: book.proof.quote, en: book.pages[book.proof.page].en }
          : note.path[at - 1]
        : note.voices[answer]),
    page = relay ? (relay.page ?? book.proof.page) : voice.page,
    cards = edit
      ? repairing
        ? edit.choices
        : edit.original.map((ar) => ({ ar }))
      : note.trays ||
        (relay
          ? relay.choices
          : options.map((i) => ({ ar: note.voices[i].role, en: note.voices[i].name })));
  const [meaning, show] = useState(false),
    [source, open] = useState(false),
    [miss, mark] = useState(null),
    [word, step] = useState(null);
  const prompt = useRef(null),
    areas = useRef(null),
    words = voice.ar.split(' ');
  useEffect(() => {
    areas.current?.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
    if (at > 0) prompt.current?.scrollIntoView?.({ block: 'start' });
  }, [at]);
  function choose(i) {
    if (i === answer) {
      step(null);
      mark(null);
      open(false);
      send(book.proof.method, i);
    } else {
      mark(i);
      areas.current?.querySelector('button:not([disabled])')?.focus({ preventScroll: true });
      prompt.current?.scrollIntoView?.({ block: 'start' });
    }
  }
  function toggle(set, active) {
    if (!active) send('help');
    set(!active);
  }
  return (
    <>
      <div ref={prompt} className="ev-kicker">
        {edit
          ? 'Above the line · Copy ' + (line + 1) + ' of 3'
          : slip
            ? 'Quay register · Slip ' + (at + 1) + ' of ' + right.length
            : relay
              ? note.home
                ? 'Between the lines · ' + (at + 1) + ' of 3'
                : 'Terrace call · ' + (at * 2 + 1) + ' to ' + (at * 2 + 3)
              : 'At the fire · Account ' + (at + 1) + ' of 3'}
      </div>
      {edit ? (
        <p>
          {repairing
            ? 'Choose what belongs in place of the marked phrase.'
            : 'The clerk changed one detail. Choose the part that does not fit.'}
        </p>
      ) : slip ? (
        <p>
          Read as the narrator. What did you witness? What did someone tell you? What is still a
          plan?
        </p>
      ) : note.home ? (
        <p>Read a line from the evening. Which thought fits what happened?</p>
      ) : relay ? (
        <p>
          Take the call from house {at * 2 + 1} up two terraces. Change the words and keep the
          meaning.
        </p>
      ) : (
        <p>Who is telling this part? You may be the traveller or the letter writer.</p>
      )}
      {book.id === 'EVE-PAL-19' && (
        <small>Keep Afaf’s first lesson out of the copy. Sadiqa only needs the method.</small>
      )}
      {book.id === 'EVE-CMP-20' && (
        <small>These three memories stay in your notebook. You choose what to tell Sahm.</small>
      )}
      <Arabic className="ev-request">{repairing ? note.repair : note.question}</Arabic>
      {meaning && <p className="ev-gloss">{repairing ? note.replace : note.meaning}</p>}
      <div className="ev-before" aria-live="polite">
        {edit && (
          <small>
            {repairing ? 'Clerk’s copy · One change' : 'Clerk’s copy · Find the mistake'}
          </small>
        )}
        <Arabic>
          {words.map((w, i) => (
            <span key={i}>
              {i ? ' ' : ''}
              {i === word ? <mark>{w}</mark> : w}
            </span>
          ))}
        </Arabic>
        {repairing && (
          <>
            <small>Replace {meaning ? ' · ' + edit.lift : ''}</small>
            <Arabic>
              <mark>{edit.original[edit.part]}</mark>
            </Arabic>
          </>
        )}
        {meaning && (
          <p className="ev-gloss">
            {relay && !note.home && at === 0 ? 'Full line · ' : null}
            {voice.en}
          </p>
        )}
      </div>
      {miss !== null && (
        <p role="status" className="ev-message">
          {(edit || relay || voice).hint}
        </p>
      )}
      <div className="ev-cards" ref={areas}>
        {cards.map((part, k) => {
          const i = relay || slip || edit ? k : options[k];
          return (
            <Key key={i} first={k === 0} className="ev-end" onClick={() => choose(i)}>
              <Arabic>{part.ar}</Arabic>
              {meaning && part.en && <small>{part.en}</small>}
            </Key>
          );
        })}
      </div>
      <div className="ev-actions">
        <Key aria-pressed={meaning} onClick={() => toggle(show, meaning)}>
          Meaning
        </Key>
        <Key aria-expanded={source} onClick={() => toggle(open, source)}>
          Read the source
        </Key>
        <Key onClick={() => step(word === null ? 0 : word === words.length - 1 ? null : word + 1)}>
          {word === null ? 'Word by word' : word === words.length - 1 ? 'Whole line' : 'Next word'}
        </Key>
      </div>
      {source &&
        (note.home ? [page - 1, page + 1] : [page]).map(
          (i) =>
            book.pages[i] && (
              <div key={i} className="ev-before">
                <small>
                  {note.home ? (i < page ? 'Just before · ' : 'Just after · ') : ''}Line {i + 1} ·{' '}
                  {book.teller}
                </small>
                <Arabic>{book.pages[i].ar}</Arabic>
                {meaning && <p className="ev-gloss">{book.pages[i].en}</p>}
              </div>
            )
        )}
      {(edit ? line : at) > 0 && (
        <div className="ev-before">
          <small>
            {edit
              ? 'In your hand'
              : slip
                ? 'Filed in the register'
                : relay
                  ? note.home
                    ? 'What you noticed'
                    : 'Passed along'
                  : 'Already placed'}
          </small>
          {edit ? (
            <Amendments note={note} stop={line} meaning={meaning} />
          ) : slip ? (
            <Register note={note} stop={at} meaning={meaning} />
          ) : relay ? (
            note.path.slice(0, at).map((v, i) => <Arabic key={i}>{v.ar}</Arabic>)
          ) : (
            right.slice(0, at).map((i) => (
              <Arabic key={i}>
                {note.voices[i].role} · {note.voices[i].ar}
              </Arabic>
            ))
          )}
        </div>
      )}
    </>
  );
}

function Register({ note, stop = note.manifest.length, meaning }) {
  return note.trays.map((tray, i) => {
    const filed = note.manifest.slice(0, stop).filter((v) => v.right === i);
    if (!filed.length) return null;
    return (
      <section key={i}>
        <Arabic className="ev-request">{tray.ar}</Arabic>
        {meaning && <small>{tray.en}</small>}
        {filed.map((v) => (
          <div key={v.ar}>
            <Arabic>{v.ar}</Arabic>
            {meaning && <p className="ev-gloss">{v.en}</p>}
          </div>
        ))}
      </section>
    );
  });
}
function Challenge(props) {
  const { voices, path, manifest, edits } = props.book.proof.note;
  return voices || path || manifest || edits ? <PassItOn {...props} /> : <Evidence {...props} />;
}
function Evidence({ book, send, slate, practice = false }) {
  const [meaning, show] = useState(false);
  const [keyWords, point] = useState(false);
  const [miss, mark] = useState(null);
  const [at, step] = useState(null);
  const { goal, page, quote, options, note, right, heading } = book.proof;
  const { claims, sequence, lead } = note;
  const [labelled, label] = useState(!!slate);
  const lines = claims || book.pages;
  const [source, showSource] = useState(false);
  const [full, reveal] = useState(false);
  const words = note.question.split(' ');
  const reminder = useRef(null),
    tools = useRef(null);
  const help = (active, change) => {
    if (!active) send('help');
    change(!active);
  };
  useEffect(() => {
    if (practice || (lead && labelled))
      reminder.current
        ?.closest('.ev-paper')
        ?.querySelector('[data-nav-first]')
        ?.focus({ preventScroll: true });
  }, [practice, lead, labelled]);
  if (lead && !labelled) return <Heading book={book} send={send} onWord={() => label(true)} />;
  function choose(i) {
    if (i === right) {
      send('prove', i);
      return;
    }
    mark(i);
    // Keep the hint and keyboard focus together, including on a narrow display.
    tools.current?.querySelector('button')?.focus();
    reminder.current?.scrollIntoView?.({ block: 'start' });
  }
  return (
    <>
      <div ref={reminder} className="ev-kicker">
        {heading} · {book.teller}’s story
      </div>
      <p>
        {sequence
          ? book.id === 'EVE-FRM-13'
            ? 'One word for Dalia, then ten. Put the three parts of the sentence in order.'
            : 'Put the three notes in order. Select a note again to undo from there.'
          : claims
            ? 'Choose what you can fairly say. ' + book.aim
            : 'Choose the line that answers the question.'}
      </p>
      {book.id === 'EVE-FRM-13' && (
        <div className="ev-feature">
          <small>Dalia’s one word</small>
          <Arabic>{book.words[1].ar}</Arabic>
          {meaning && <small>Straw</small>}
        </div>
      )}
      <Arabic aria-live="polite" className="ev-request">
        {words.map((word, i) => (
          <span key={i}>
            {i ? ' ' : ''}
            {i === at ? <mark>{word}</mark> : word}
          </span>
        ))}
      </Arabic>
      {meaning && <p className="ev-gloss">{note.meaning || goal}</p>}
      <div ref={tools} className="ev-actions">
        <Key aria-pressed={meaning} onClick={() => help(meaning, show)}>
          Meaning
        </Key>
        <Key aria-pressed={keyWords} onClick={() => help(keyWords, point)}>
          Key words
        </Key>
        {sequence && (
          <Key aria-expanded={full} onClick={() => help(full, reveal)}>
            Whole story
          </Key>
        )}
        {(claims || sequence) && (
          <Key aria-expanded={source} onClick={() => help(source, showSource)}>
            Read the source
          </Key>
        )}
        <Key onClick={() => step(at === null ? 0 : at === words.length - 1 ? null : at + 1)}>
          {at === null ? 'Word by word' : at === words.length - 1 ? 'Whole question' : 'Next word'}
        </Key>
      </div>
      {keyWords && (
        <div className="ev-feature">
          <small>Look for</small>
          <Arabic>{quote}</Arabic>
        </div>
      )}
      {full && <Transcript book={book} />}
      {source && (
        <section className="ev-before">
          <small>
            Line {page + 1} · {book.teller}
          </small>
          <Arabic>{book.pages[page].ar}</Arabic>
          {meaning && <p className="ev-gloss">{book.pages[page].en}</p>}
        </section>
      )}
      {miss !== null && (
        <p role="status" className="ev-message">
          {claims ? (
            'Reconsider report ' + (options.indexOf(miss) + 1) + '. ' + note.repairs[miss - 1]
          ) : (
            <>
              Line {miss + 1} gives another detail.{' '}
              {keyWords ? 'Try the line with these words.' : 'Try again or look for the key words.'}
            </>
          )}
        </p>
      )}
      {sequence ? (
        <Sequence book={book} meaning={meaning} slate={slate} send={send} />
      ) : (
        options.map((i, k) => (
          <Key first={!k} className="ev-end" key={i} onClick={() => choose(i)}>
            <small>{claims ? 'Report ' + (k + 1) : 'Line ' + (i + 1)}</small>
            <Arabic>{lines[i].ar}</Arabic>
            {meaning && <small>{lines[i].en}</small>}
          </Key>
        ))
      )}
    </>
  );
}
function Citation({ book, meaning, brief = false }) {
  const { page, quote, note } = book.proof;
  return (
    <div className="ev-before">
      {note.edits && !brief && <Amendments note={note} meaning={meaning} />}
      {note.manifest && !brief && <Register note={note} meaning={meaning} />}
      {note.path && !brief && (
        <>
          <small>{note.home ? 'Between the lines' : 'Over seven terraces'}</small>
          {!note.home && <Arabic>{quote}</Arabic>}
          {note.path.map((call, i) => (
            <div key={i}>
              {note.home ? <small>Line {call.page + 1}</small> : <small>House {i * 2 + 3}</small>}
              <Arabic>{call.ar}</Arabic>
              {meaning && <p className="ev-gloss">{call.en}</p>}
            </div>
          ))}
        </>
      )}
      {note.voices && !brief && (
        <>
          <small>Three accounts</small>
          {note.voices.map((v, i) => (
            <div key={i}>
              <Arabic>
                {v.role} · {v.ar}
              </Arabic>
              {meaning && (
                <p className="ev-gloss">
                  {v.name} · {v.en}
                </p>
              )}
            </div>
          ))}
        </>
      )}
      {note.sequence && (
        <>
          <small>{book.id === 'EVE-FRM-13' ? 'Your ten words' : 'Your field notes'}</small>
          <Arabic>{note.sequence.map((line) => line.ar).join(' ')}</Arabic>
          {meaning && <p className="ev-gloss">{note.sequence.map((line) => line.en).join(' ')}</p>}
        </>
      )}
      {note.claims && (
        <>
          <small>Your account</small>
          <Arabic>{note.claims[0].ar}</Arabic>
          {meaning && <p className="ev-gloss">{note.claims[0].en}</p>}
        </>
      )}
      <small>Marked in your notebook · Line {page + 1}</small>
      <Arabic>{quote}</Arabic>
      {meaning && <p className="ev-gloss">{book.pages[page].en}</p>}
      {(!note.path || brief) && (
        <>
          <Arabic>{note.ar}</Arabic>
          {meaning && <p className="ev-gloss">{note.en}</p>}
        </>
      )}
    </div>
  );
}
function Goodbye({ book, send }) {
  const [meaning, show] = useState(false);
  const [retold, showRetold] = useState(false);
  return (
    <>
      {book.proof && <Citation book={book} meaning={meaning} brief />}
      {privateNotes(book) ? (
        <div className="ev-kicker">One last entry. Choose how to leave the page.</div>
      ) : inWriting(book) ? (
        <div className="ev-kicker">
          {book.id === 'EVE-CMP-01'
            ? 'Choose a last line and fold the story for Adil. An ear of wheat is all he needs.'
            : 'Choose a last line and send the letter to ' + inSentence(book.listener) + '.'}
        </div>
      ) : (
        <>
          {book.id === 'EVE-CST-22' ? (
            <>
              <div className="ev-kicker">At the kitchen window</div>
              <p>
                Hani has asked you to keep the cake a secret. Tell Lubaba about the label, or let
                Hani answer her.
              </p>
            </>
          ) : (
            <>
              <div className="ev-kicker">One last thing for {book.listener}</div>
              <p>Choose your last words. {book.listener} will remember.</p>
            </>
          )}
        </>
      )}
      {book.endings.map((line, i) => (
        <Key first={!i} className="ev-end" key={line.ar} onClick={() => send('end', i)}>
          <Arabic>{line.ar}</Arabic>
          {meaning && <small>{line.en}</small>}
        </Key>
      ))}
      <div className="ev-actions">
        <Key
          aria-pressed={meaning}
          onClick={() => {
            if (!meaning) send('help');
            show(!meaning);
          }}
        >
          Meaning
        </Key>
        <Key aria-expanded={retold} onClick={() => showRetold(!retold)}>
          Your retelling
        </Key>
      </div>
      {retold && <Transcript book={book} retold />}
    </>
  );
}
function Remember({ book, file, practice, shelf, pair, visit }) {
  const [meaning, show] = useState(false);
  const [page, setPage] = useState('');
  const line = book.endings[file.ending];
  return (
    <>
      <div className="ev-kicker">You</div>
      <Arabic>{line.ar}</Arabic>
      {meaning && <p className="ev-gloss">{line.en}</p>}
      <div className="ev-kicker">
        {privateNotes(book)
          ? 'In your notebook'
          : inWriting(book)
            ? book.listener + '’s reply'
            : book.listener}
      </div>
      <Arabic>{line.reply}</Arabic>
      {meaning && <p className="ev-gloss">{line.meaning}</p>}
      <p role="status">{line.consequence}</p>
      <div className="ev-actions">
        <Key first className="ev-primary" onClick={shelf}>
          Another evening
        </Key>
        <Key aria-pressed={meaning} onClick={() => show(!meaning)}>
          Meaning
        </Key>
        <Key onClick={practice}>Practise retelling</Key>
      </div>
      <div className="ev-actions">
        {['Read the story', 'Your retelling'].map((t) => (
          <Key key={t} aria-expanded={page === t} onClick={() => setPage(page === t ? '' : t)}>
            {t}
          </Key>
        ))}
      </div>
      {page && <Transcript key={page} book={book} retold={page === 'Your retelling'} />}
      {pair && (
        <aside className="ev-script">
          {pair.news ? (
            <>
              <small>
                {privateNotes(pair.book)
                  ? 'From your private notes'
                  : inWriting(pair.book)
                    ? 'Since you wrote to ' + inSentence(pair.book.listener)
                    : 'Since you told ' + pair.book.listener}
              </small>
              <Arabic>{pair.news.ar}</Arabic>
              {meaning && <p className="ev-gloss">{pair.news.en}</p>}
            </>
          ) : (
            <small>Finish the other half of this pair to see what changes in both stories.</small>
          )}
          {pair.clue ? (
            <p>{pair.clue}</p>
          ) : (
            <div className="ev-actions">
              <Key onClick={() => visit(pair.book.id)}>
                {pair.news ? 'Revisit' : 'Next door'} · {pair.book.title}
              </Key>
            </div>
          )}
        </aside>
      )}
    </>
  );
}

// A second telling is practice. Leave the first ending and the learner's history intact.
function Rehearsal({ book, finish }) {
  const [copy, set] = useState(() => action(blank(), { type: 'street', value: book.id }));
  const file = { ...copy.files[book.id], page: 8 };
  const send = (type, value) => {
    const next = action({ ...copy, files: { [book.id]: file } }, { type, value });
    if (next.files[book.id].turn === 6 && (!book.proof || next.files[book.id].proven)) finish();
    else set(next);
  };
  if (file.turn === 6) return <Challenge book={book} slate={file.slate} send={send} practice />;
  return (
    <>
      <Slate key={file.turn} book={book} file={file} send={send} practice />
    </>
  );
}
export default function Evenings({ opening, placeId, entry, onClose, onSection }) {
  const root = useRef(null);
  const [log, setLog] = useState(() => loadLog());
  const { earned, local } = shelves(opening, placeId, log.files);
  // A transferred serial can predate the local world visit. Make its shelf
  // reachable even in the absence of an ordinary single evening there.
  for (const t of longTales)
    if (log.series?.[t.id] && !earned.includes(t.world)) earned.push(t.world);
  const [serial, setSerial] = useState(() =>
    longTales.find((t) => entry === t.id && earned.includes(t.world) && t.ready(opening, log))
  );
  const [arrival] = useState(() =>
    validId(entry) && earned.includes(library[entry].world) ? entry : null
  );
  const [world, chooseWorld] = useState(
    () => library[arrival]?.world || local || library[log.current]?.world || 'OAS'
  );
  const [id, setId] = useState(arrival);
  const [practice, rehearse] = useState(false);
  const current = useRef(log);
  const book = practice && id === 'EVE-CST-22' ? library[id] : withAudience(library[id], log.files),
    file = log.files[id];
  function send(type, value) {
    commit((old) => action(old, { type, value }));
  }
  function commit(change) {
    const old = current.current,
      next = change(old);
    if (next === old) return;
    if (old.locked || !saveLog(next, old)) next.locked = true;
    current.current = next;
    setLog(next);
  }
  useEffect(() => {
    if (arrival) commit((old) => action(old, { type: 'street', value: arrival }));
  }, [arrival]);
  function visit(value) {
    if (value && !openTo(current.current.files, value)) return;
    rehearse(false);
    if (value) {
      chooseWorld(library[value].world);
      send('visit', value);
    }
    setId(value);
    onSection?.(value || undefined);
  }
  const shelf = () => visit(null);
  const back = practice ? () => rehearse(false) : book ? shelf : onClose;
  useNavKeys(root, {
    active: !serial,
    onBack: back,
    onKey: (e, el) => {
      if (e.key === 'Tab') {
        const all = Array.from(root.current.querySelectorAll('button:enabled,input:enabled'));
        const at = all.indexOf(document.activeElement);
        if (at < 0 || (e.shiftKey ? at === 0 : at === all.length - 1)) {
          e.preventDefault();
          (e.shiftKey ? all.at(-1) : all[0])?.focus();
        }
        return true;
      }
      if (el?.closest('.ev-pieces') && ['ArrowRight', 'ArrowLeft'].includes(e.code)) {
        e.preventDefault();
        const keys = Array.from(el.parentElement.querySelectorAll('button:enabled'));
        keys[
          (keys.indexOf(el) + (e.code === 'ArrowLeft' ? 1 : -1) + keys.length) % keys.length
        ]?.focus();
        return true;
      }
    },
  });
  const phase = !book
    ? 'shelf'
    : practice
      ? 'practice'
      : isDone(file)
        ? 'memory'
        : file?.page < 8
          ? 'read'
          : 'tell';
  const step = phase === 'tell' ? (file?.proven ? 7 : file?.turn) : null;
  useEffect(() => {
    if (serial) return;
    root.current.scrollTop = 0;
    root.current.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
  }, [id, phase, step, serial]);
  function enter(t) {
    setSerial(t);
    onSection?.(t.id);
  }
  const invited = id && longTales.find((t) => t.invitation === id && t.ready(opening, log));
  if (serial)
    return (
      <serial.Screen
        title={serial.title}
        Painting={Painting}
        log={log}
        commit={commit}
        onClose={onClose}
        leaveLabel={invited?.returnTo}
        leave={() => {
          setSerial(null);
          chooseWorld(serial.world);
          onSection?.(id || undefined);
        }}
      />
    );
  return (
    <div ref={root} className="ev-room" role="region" aria-label="Evening stories">
      <div className="ev-bound">
        <header>
          <Key onClick={back}>
            {practice ? 'Leave practice' : book ? 'Stories' : 'Back to game'}
          </Key>
          <h2>{book ? book.title : 'Evening stories'}</h2>
          {book && <Key onClick={onClose}>Close</Key>}
        </header>
        {log.locked && (
          <p className="ev-message" role="alert">
            This notebook has changed or cannot be saved. Your earlier copy is safe. Progress here
            lasts until you close the stories.
          </p>
        )}
        {!book ? (
          <Invitation
            opening={opening}
            enter={enter}
            log={log}
            visit={visit}
            world={world}
            chooseWorld={chooseWorld}
            earned={earned}
          />
        ) : (
          file && (
            <>
              <Painting book={book} morning={file.page === 8} />
              <section className="ev-paper" key={id}>
                {practice ? (
                  <Rehearsal book={book} finish={() => rehearse(false)} />
                ) : isDone(file) ? (
                  <Remember
                    pair={nextDoor(id, log.files)}
                    visit={visit}
                    book={book}
                    file={file}
                    practice={() => rehearse(true)}
                    shelf={shelf}
                  />
                ) : file.page < 8 ? (
                  <Reading
                    book={book}
                    file={file}
                    send={send}
                    palace={atPalace(opening, placeId)}
                    shelf={shelf}
                  />
                ) : file.turn < 6 ? (
                  <Slate key={file.turn} book={book} file={file} send={send} />
                ) : book.proof && !file.proven ? (
                  <Challenge book={book} slate={file.slate} send={send} />
                ) : (
                  <Goodbye book={book} send={send} />
                )}
                {invited && (
                  <div className="ev-before">
                    <small>{invited.ask} has another story. Your place here will be kept.</small>
                    <Key onClick={() => enter(invited)}>
                      Ask {invited.ask} · {invited.title}
                    </Key>
                  </div>
                )}
              </section>
            </>
          )
        )}
      </div>
    </div>
  );
}
