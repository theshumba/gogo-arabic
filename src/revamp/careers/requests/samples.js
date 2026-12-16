// Small shop-window records for a completed conversation. Each label is
// a description of a drawn object, not an extra item in the player's bag.
import { inks, tools } from '../../life/pixels.js';
const {
  ink,
  dark,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  blush,
  night,
  violet,
  plum,
  jade,
  sea,
  air,
  water,
  pine,
  leaf,
  lime,
  shade,
  linen,
  deepShade,
} = inks;
export const shelfSize = [160, 44];

const singles = {
  'SCR-PAL-01': ['sapling leaf door', 'jug slip seat'],
  'SCR-PAL-02': ['inkwell pen seal', 'key book drawers'],
  'SCR-PAL-03': ['slip inkwell pen', 'door seat book'],
  'SCR-PAL-04': ['leaf seat door', 'sunset slip key'],
  'SCR-PAL-05': ['bowl cup leaf', 'tray slip door'],
  'SCR-PAL-06': ['tray bowl dates', 'seat cup sunset'],
  'SCR-PAL-07': ['seat pen slip', 'book mark ticket'],
  'SCR-PAL-08': ['book seat seal', 'slip door pen'],
  'SCR-PAL-09': ['leaf book mark', 'slip twice key'],
  'SCR-PAL-10': ['tile card book', 'seat cup leaf'],
  'SCR-PAL-11': ['door leaf path', 'sign right house'],
  'SCR-PAL-12': ['door wave book', 'slip pen sunset'],
  'SCR-CST-01': ['slip sisters tab', 'pen sail card'],
  'SCR-CST-02': ['sail wind house', 'door card board'],
  'SCR-CST-03': ['sail basket seat', 'slip wave seal'],
  'SCR-CST-04': ['lid ruler slip', 'pen book mark'],
  'SCR-CST-05': ['bowl jug olive', 'sail cup tray'],
  'SCR-CST-06': ['wave sign door', 'sail path seat'],
  'SCR-CST-07': ['slip seal pen', 'ticket mark book'],
  'SCR-CST-08': ['sail wave slip', 'wind mark pen'],
  'SCR-CST-09': ['sail door pen', 'cup seat seal'],
  'SCR-CST-10': ['case key house', 'cup seat door'],
  'SCR-CST-11': ['jar pen book', 'sail house slip'],
  'SCR-CST-12': ['sunset sail table', 'cups tray dates'],
  'SCR-MTN-01': ['bowl peaks cup', 'path mark wind'],
  'SCR-MTN-02': ['blank seal door', 'slip case pen'],
  'SCR-MTN-03': ['house wind door', 'board cart slip'],
  'SCR-MTN-04': ['wind door sunset', 'cup house peg'],
  'SCR-MTN-05': ['linen peaks slip', 'thread card road'],
  'SCR-MTN-06': ['seat linen book', 'door cups card'],
  'SCR-MTN-07': ['bag jar mark', 'mill book pen'],
  'SCR-MTN-08': ['door peg carpet', 'cup seat linen'],
  'SCR-MTN-09': ['fruit path peaks', 'cup house card'],
  'SCR-MTN-10': ['door sunset card', 'key peaks pen'],
  'SCR-MTN-11': ['book house pen', 'card clip cradle'],
  'SCR-MTN-12': ['fruit peaks slip', 'card house pen'],
  'SCR-CMP-01': ['leaf road house', 'cup seat path'],
  'SCR-CMP-02': ['knot card twice', 'dates tray house'],
  'SCR-CMP-03': ['jug jar slip', 'leaf cup path'],
  'SCR-CMP-04': ['cup linen card', 'door pen seal'],
  'SCR-CMP-05': ['blue cup drawers', 'house dates card'],
  'SCR-CMP-06': ['book cup linen', 'road pen seat'],
  'SCR-CMP-07': ['jug slip sunset', 'sign card pen'],
  'SCR-CMP-08': ['path pen peaks', 'road sketch card'],
  'SCR-CMP-09': ['blue thread bag', 'shop sign pen'],
  'SCR-CMP-10': ['seat thread goldWeave', 'cup carpet frame'],
  'SCR-CMP-11': ['sunset path jug', 'wind pen dot'],
  'SCR-CMP-12': ['bag slip door', 'cup seat path'],
  'SCR-FRM-01': ['door leaf peg', 'house string path'],
  'SCR-FRM-02': ['fruit basket apple', 'cart apple sign'],
  'SCR-FRM-03': ['sunset leaf path', 'jug leaf card'],
  'SCR-FRM-04': ['leaf jug pen', 'book path slip'],
  'SCR-FRM-05': ['bag slip pen', 'tray dot card'],
  'SCR-FRM-06': ['mill path house', 'book pen bag'],
  'SCR-FRM-07': ['apple house cart', 'leaf basket path'],
  'SCR-FRM-08': ['cradle card linen', 'slip house cup'],
  'SCR-FRM-09': ['cart ruler path', 'peaks sunset bag'],
  'SCR-FRM-10': ['ruler board sisters', 'book pen case'],
  'SCR-FRM-11': ['basket table roll', 'board dot cups'],
  'SCR-FRM-12': ['cups tray mill', 'roll house slip'],
  'SCR-MKT-01': ['bowl cup slip', 'door pen seal'],
  'SCR-MKT-02': ['ticket bag mark', 'card cart shop'],
  'SCR-MKT-03': ['jar ticket shop', 'cups card sunset'],
  'SCR-MKT-04': ['sign shop house', 'card cups book'],
  'SCR-MKT-05': ['ticket mark board', 'book slip pen'],
  'SCR-MKT-06': ['linen thread book', 'card shop border'],
  'SCR-MKT-07': ['leaf pen seal', 'book slip tab'],
  'SCR-MKT-08': ['door cart leaf', 'sign blue shop'],
  'SCR-MKT-09': ['roll parcel shop', 'pen book card'],
  'SCR-MKT-10': ['blank roll pen', 'card seat door'],
  'SCR-MKT-11': ['cups card basket', 'mark blue book'],
  'SCR-MKT-12': ['board ruler pen', 'door peg house'],
  'SCR-LIB-01': ['pen book blank', 'slip tab seat'],
  'SCR-LIB-02': ['dot pen book', 'sisters card slip'],
  'SCR-LIB-03': ['book tab pen', 'card inkwell leaf'],
  'SCR-LIB-04': ['book slip pen', 'tab leaf blank'],
  'SCR-LIB-05': ['drawers tab card', 'book pen case'],
  'SCR-LIB-06': ['sketch wave dot', 'book tab chip'],
  'SCR-LIB-07': ['slip door pen', 'cup table card'],
  'SCR-LIB-08': ['bag seal pen', 'book slip mark'],
  'SCR-LIB-09': ['ruler pen board', 'sisters slip linen'],
  'SCR-LIB-10': ['blank dot book', 'pen frame card'],
  'SCR-LIB-11': ['left right sign', 'blue knot card'],
  'SCR-LIB-12': ['pen book seal', 'case key card'],
  'SCR-OAS-01': ['case pen door', 'seat house cup'],
  'SCR-OAS-02': ['blank pen seal', 'roll cup house'],
  'SCR-OAS-03': ['jar slip card', 'shop book seal'],
  'SCR-OAS-04': ['seat blank book', 'sketch house sisters'],
  'SCR-OAS-05': ['basket path leaf', 'cart card mark'],
  'SCR-OAS-06': ['cups card seat', 'house dates basket'],
  'SCR-OAS-07': ['sail pen cup', 'parcel ticket wave'],
  'SCR-OAS-09': ['shop house cup', 'book seal pen'],
  'SCR-OAS-10': ['cup slip table', 'book pen ticket'],
  'SCR-OAS-11': ['parcel blank door', 'card path seal'],
  'SCR-OAS-12': ['cup blank pen', 'slip card house'],
  'PET-PAL-1': ['leaf bowl path', 'benchTable cup sign'],
  'PET-PAL-2': ['seat door table', 'pen slip cups'],
  'PET-PAL-3': ['blank pen door', 'slip clip seat'],
  'PET-PAL-4': ['door seal tab', 'key house sunset'],
  'PET-PAL-5': ['seat card seal', 'pen book tab'],
  'PET-PAL-6': ['blank seat pen', 'slip door seal'],
  'PET-CST-1': ['wave pen dot', 'sail slip house'],
  'PET-CST-2': ['net parcel sunset', 'sail ticket path'],
  'PET-CST-3': ['net roll slip', 'card basket house'],
  'PET-CST-4': ['sail ticket house', 'book card bag'],
  'PET-CST-5': ['basket wave pen', 'slip dot book'],
  'PET-CST-6': ['sail pen seal', 'wave card sign'],
  'PET-MTN-1': ['string ruler peg', 'knot seal ticket'],
  'PET-MTN-2': ['cushion house tab', 'book dot pen'],
  'PET-MTN-3': ['board leaf path', 'house slip seal'],
  'PET-MTN-4': ['path sunset pen', 'house ticket book'],
  'PET-MTN-5': ['knot ticket parcel', 'mark card peg'],
  'PET-MTN-6': ['card pen peaks', 'cups tab house'],
  'PET-CMP-1': ['leaf path pen', 'slip seal door'],
  'PET-CMP-2': ['jug card path', 'door pen seal'],
  'PET-CMP-3': ['dot pen house', 'path sign sunset'],
  'PET-CMP-4': ['book case cart', 'carpet card house'],
  'PET-CMP-5': ['leaf book pen', 'cups card sunset'],
  'PET-CMP-6': ['board ruler pen', 'door card sisters'],
  'PET-FRM-1': ['cart ruler board', 'path basket left'],
  'PET-FRM-2': ['book pen house', 'jug path sign'],
  'PET-FRM-3': ['sapling bowl leaf', 'door knot slip'],
  'PET-FRM-4': ['slip dates pen', 'cart leaf seal'],
  'PET-FRM-5': ['path leaf sign', 'door left right'],
  'PET-FRM-6': ['ruler dot board', 'book pen path'],
  'PET-MKT-1': ['cups ruler board', 'jar mark seal'],
  'PET-MKT-2': ['table door cups', 'card sunset house'],
  'PET-MKT-3': ['cart sign path', 'ticket sunset basket'],
  'PET-MKT-4': ['sign cart door', 'board bag shop'],
  'PET-MKT-5': ['pen blank table', 'card house seat'],
  'PET-MKT-6': ['slip pen dot', 'bag tray card'],
  'PET-LIB-1': ['book table jar', 'cups slip door'],
  'PET-LIB-2': ['sign door book', 'seat pen card'],
  'PET-LIB-3': ['blue book tab', 'case house seal'],
  'PET-LIB-4': ['seat table book', 'door benchTable cups'],
  'PET-LIB-5': ['slip tab book', 'pen clip blank'],
  'PET-LIB-6': ['pen dot seal', 'card book tab'],
  'PET-OAS-1': ['door peg card', 'shop pen sign'],
  'PET-OAS-2': ['tile cart path', 'jar door sign'],
  'PET-OAS-4': ['cart leaf path', 'seat blank pen'],
  'PET-OAS-5': ['sapling jug benchTable', 'seat path leaf'],
  'PET-OAS-6': ['door cup card', 'pen sunset slip'],
  'JOU-PAL-1': ['door seal slip', 'book pen house'],
  'JOU-PAL-2': ['sketch pen dot', 'book blank clip'],
  'JOU-PAL-3': ['string blue bag', 'sapling slip basket'],
  'JOU-PAL-4': ['pen path house', 'slip table road'],
  'JOU-PAL-5': ['seat path door', 'sketch house dot'],
  'JOU-PAL-6': ['key drawers slip', 'card inkwell case'],
  'JOU-CST-1': ['wave seat twice', 'sail wave ticket'],
  'JOU-CST-2': ['ticket parcel book', 'door parcel twice'],
  'JOU-CST-3': ['sapling seat sapling', 'sail ruler leaf'],
  'JOU-CST-4': ['wave thread blue', 'book pen chip'],
  'JOU-CST-5': ['wind wave path', 'benchTable cup door'],
  'JOU-CST-6': ['sign wave slip', 'cups house sail'],
  'JOU-MTN-1': ['bowl benchTable slip', 'pen house bowl'],
  'JOU-MTN-2': ['sign seat house', 'ticket path sign'],
  'JOU-MTN-3': ['leaf sketch seat', 'sketch door card'],
  'JOU-MTN-4': ['door ticket house', 'pen ticket card'],
  'JOU-MTN-5': ['card house pen', 'door blank leaf'],
  'JOU-MTN-6': ['door card pen', 'slip road door'],
  'JOU-CMP-1': ['peg bag card', 'knot case peg'],
  'JOU-CMP-2': ['jug cups path', 'bag bag cup'],
  'JOU-CMP-3': ['path cart peg', 'sketch seat sign'],
  'JOU-CMP-4': ['thread mark book', 'string card slip'],
  'JOU-CMP-5': ['peg bowl card', 'slip dates parcel'],
  'JOU-CMP-6': ['peaks road house', 'sapling card jug'],
  'JOU-FRM-1': ['jug road sapling', 'card leaf jug'],
  'JOU-FRM-2': ['string seat house', 'parcel pen door'],
  'JOU-FRM-3': ['mill dot book', 'pen mill roll'],
  'JOU-FRM-4': ['sign book slip', 'path peg house'],
  'JOU-FRM-5': ['sail blank house', 'slip sail leaf'],
  'JOU-FRM-6': ['sketch sapling jug', 'pen sapling card'],
  'JOU-MKT-1': ['sign door book', 'house slip key'],
  'JOU-MKT-2': ['tin ruler slip', 'basket cart twice'],
  'JOU-MKT-3': ['tile lid jar', 'jug chip slip'],
  'JOU-MKT-4': ['book pen slip', 'ticket basket book'],
  'JOU-MKT-5': ['sign jug left', 'cup shop slip'],
  'JOU-MKT-6': ['cup cups ticket', 'tray cups card'],
  'JOU-LIB-1': ['parcel linen door', 'case cart blank'],
  'JOU-LIB-2': ['book clip drawers', 'case book slip'],
  'JOU-LIB-3': ['book pen book', 'sketch book case'],
  'JOU-LIB-4': ['leaf sketch road', 'card frame pen'],
  'JOU-LIB-6': ['blank pen sign', 'book card path'],
  'JOU-OAS-2': ['sapling path sapling', 'sapling road pen'],
  'JOU-OAS-3': ['tile sign jug', 'book tile sapling'],
  'JOU-OAS-4': ['parcel leaf knot', 'door parcel slip'],
  'JOU-OAS-5': ['jug card road', 'ticket jug house'],
  'JOU-OAS-6': ['door seat leaf', 'book road house'],
  'JOU-OAS-1': ['road slip cart', 'cart road ticket'],
  'JOU-LIB-5': ['sapling card door', 'book road border'],
  'PET-OAS-3': ['pen book jug', 'slip book card'],
  'SCR-OAS-08': ['ticket blueDoor blank', 'thread leaf ticket'],
};
const goods = {
  'WRK-BIN': [
    ['book blank pen', 'string book thread'],
    ['book seal book', 'book tab card'],
    ['inkwell key ticket', 'clasp blank book'],
    ['wave tab slip', 'blue book wave'],
    ['road tab pen', 'slip book case'],
    ['tab glove tab', 'knot clasp glove'],
    ['case linen case', 'pen slip drawers'],
    ['clasp clasp clasp', 'ticket parcel clasp'],
  ],
  'WRK-GUI': [
    ['path road bag', 'road dot road'],
    ['mill road house', 'sign road house'],
    ['ticket sunset pen', 'sunset road twice'],
    ['peaks card path', 'peaks seat bag'],
    ['thread shop carpet', 'door roll book'],
    ['wind leaf wind', 'sapling board sapling'],
    ['slip twice path', 'pen blank shop'],
    ['jug road door', 'road sign road'],
  ],
  'WRK-JOI': [
    ['ruler seat sketch', 'sketch benchTable cushion'],
    ['thread door ruler', 'door ruler door'],
    ['ticket case seat', 'seat case case'],
    ['peg cradle board', 'slip cradle case'],
    ['frame sapling ruler', 'path frame peg'],
    ['seat ruler benchTable', 'benchTable cushion seat'],
    ['frame card pen', 'slip frame ticket'],
    ['book ladder card', 'ladder sapling door'],
  ],
  'WRK-FIS': [
    ['wave net slip', 'card net basket'],
    ['blank basket blank', 'clip slip peg'],
    ['bowl tin tray', 'leaf tray fruit'],
    ['slip net slip', 'knot net twice'],
    ['pen wave book', 'wave book wave'],
    ['pen sail blank', 'pen ruler sail'],
    ['basket mark basket', 'basket ruler tray'],
    ['bag net tin', 'card twice blank'],
  ],
  'WRK-GRO': [
    ['linen sapling thread', 'sapling table twice'],
    ['jug peg door', 'sapling card leaf'],
    ['leaf door leaf', 'jug leaf sapling'],
    ['basket door cart', 'road cart board'],
    ['blank leaf pen', 'sapling slip twice'],
    ['apple tray apple', 'fruit bowl slip'],
    ['road sapling road', 'jug sapling ruler'],
    ['slip bag ticket', 'jug bag card'],
  ],
  'WRK-BAK': [
    ['bag roll slip', 'roll pieces bowl'],
    ['road tray bag', 'roll bowl tin'],
    ['slip basket tray', 'table roll board'],
    ['leaf long bag', 'dough rise board'],
    ['peg basket slip', 'ticket roll bag'],
    ['blue twice blue', 'blue cart ticket'],
    ['tin tray olive', 'olive tin slip'],
    ['pen parcel slip', 'bowl roll blank'],
  ],
  'WRK-POT': [
    ['cup jar mark', 'linen jar cup'],
    ['sapling left right', 'left sapling right'],
    ['ruler cups mark', 'cups jug cup'],
    ['chip bowl linen', 'apple fruit apple'],
    ['slip lid jar', 'thread lid string'],
    ['ticket jug ticket', 'cup slip left'],
    ['tile jar dot', 'book jar pen'],
    ['bowl dates bowl', 'slip bowl bowl'],
  ],
  'WRK-WEA': [
    ['peaks wave door', 'door blueDoor door'],
    ['darkRug path carpet', 'path cushion door'],
    ['thread goldWeave string', 'thread sunset card'],
    ['cup bag left', 'linen bag roll'],
    ['thread shop string', 'thread sisters thread'],
    ['thread carpet knot', 'card border string'],
    ['belt ruler belt', 'belt thread sash'],
    ['card corners card', 'card middle card'],
  ],
};
export function displayFor(id, choice) {
  const k = id.lastIndexOf('-');
  const key =
    singles[id]?.[choice] ?? goods[id.slice(0, k)]?.[Number(id.slice(k + 1)) - 1]?.[choice];
  return key ? key.split(' ') : null;
}
function render(t, x, y, k) {
  const { r, box, dot, line, oval, gem, sprig, tile } = t;
  const foot = (w = 13) => oval(x + 1, y, w, 2, deepShade);
  const stripe = (a, b, w, c = gold) => {
    r(a, b, w, 1, c);
    r(a, b + 2, w, 1, c);
  };
  const loaf = (a, b, w, h, cut = 3) => {
    oval(a, b, w, h, edge);
    oval(a, b - 1, w - 1, h - 1, ochre);
    oval(a, b - 2, w - 2, h - 2, sand);
    r(a - w + 3, b + 1, w * 2 - 7, 2, rust);
    for (let j = 0; j < cut; j++) {
      const u = a - Math.floor((cut * 3) / 2) + j * 3;
      line(u, b - 2, u + 2, b - h + 2, edge);
      line(u + 1, b - 2, u + 3, b - h + 2, cream);
    }
  };
  const apple = (u, v, c = red) => {
    oval(u, v, 5, 4, dark);
    oval(u, v, 4, 4, c);
    oval(u - 2, v - 2, 2, 1, blush);
    dot(u - 3, v - 2, glint);
    r(u, v - 6, 1, 3, oak);
    r(u + 1, v - 6, 3, 2, pine);
    dot(u + 3, v - 6, lime);
  };
  const cup = (a, b, sign, w = 8, h = 11, c = jade) => {
    oval(a + sign * w, b - Math.floor(h / 2), 5, 5, ink);
    oval(a + sign * w, b - Math.floor(h / 2), 4, 4, gold);
    oval(a + sign * w, b - Math.floor(h / 2), 3, 3, dark);
    box(a - w, b - h, 2 * w + 1, h, c);
    r(a - w + 2, b - h + 2, 2, h - 4, sea);
    r(a - w + 2, b - 1, 2 * w - 3, 2, dark);
    r(a - w + 3, b - 1, 2 * w - 5, 1, sand);
    oval(a, b - h, w, 2, ink);
    oval(a, b - h, w - 1, 1, cream);
    r(a - w + 2, b - h, w * 2 - 3, 1, edge);
    if (w > 6) {
      gem(a, b - 5, glint);
      for (let z of [-4, 4]) dot(a + z, b - 6, gold);
    }
  };
  const hook = (c) => {
    r(x - 1, y - 26, 3, 7, ink);
    r(x, y - 26, 1, 6, ochre);
    gem(x, y - 25, gold);
    for (const u of [-6, 6]) {
      line(x, y - 21, x + u, y - 14, ink);
      line(x, y - 22, x + u, y - 15, sand);
    }
    box(x - 10, y - 15, 21, 15, c);
    r(x - 11, y - 15, 23, 3, ink);
    r(x - 10, y - 14, 21, 2, cream);
    stripe(x - 9, y - 5, 19, linen);
    for (const u of [-6, 6]) r(x + u, y - 12, 2, 10, shade);
    gem(x, y - 8, gold);
  };
  foot();
  switch (k) {
    case 'roll':
      loaf(x, y - 6, 13, 7, 4);
      break;
    case 'rise':
      loaf(x, y - 9, 13, 10, 4);
      break;
    case 'long':
      loaf(x, y - 4, 16, 6, 5);
      break;
    case 'dough':
      oval(x, y - 5, 13, 5, linen);
      oval(x - 1, y - 7, 11, 4, cream);
      r(x - 6, y - 10, 6, 2, glint);
      break;
    case 'pieces':
    case 'tray':
    case 'board': {
      box(x - 15, y - 9, 31, 10, ochre);
      r(x - 13, y - 8, 27, 6, oak);
      if (k === 'pieces') {
        for (let i = -9; i <= 9; i += 6)
          for (let j = 0; j < 2; j++)
            box(x + i - 2 - j, y - 13 + 6 * j, 6, 6, j === 1 ? sand : cream, edge);
      } else if (k === 'tray') {
        for (let i = -8; i <= 8; i += 8)
          for (let j = 0; j < 2; j++) loaf(x + i - 1 + j, y - 12 + 6 * j, 5, 4, 1);
      } else {
        r(x - 7, y - 6, 15, 1, sand);
        r(x - 3, y - 4, 8, 1, ochre);
      }
      break;
    }
    case 'tin': {
      box(x - 4, y - 22, 9, 12, leaf);
      box(x - 5, y - 24, 11, 4, sand);
      oval(x, y - 8, 8, 8, ink);
      oval(x, y - 8, 7, 7, pine);
      oval(x - 1, y - 9, 5, 6, leaf);
      r(x - 4, y - 12, 2, 3, lime);
      box(x - 6, y - 9, 13, 6, linen);
      r(x - 3, y - 7, 7, 2, rust);
      break;
    }
    case 'basket':
    case 'parcel': {
      const basket = k === 'basket';
      if (basket) {
        oval(x, y - 11, 11, 12, edge);
        oval(x, y - 11, 9, 10, oak);
        oval(x, y - 11, 8, 9, dark);
        for (let z of [-8, 0, 8]) loaf(x + z, y - 12, z === 0 ? 6 : 5, z === 0 ? 8 : 5, 2);
      }
      box(x - 13, y - 13, 27, 13, ochre);
      if (basket) {
        tile(x - 12, y - 12, 25, 10, 9, ochre, sand);
        box(x - 15, y - 13, 31, 4, sand);
      } else {
        r(x - 3, y - 12, 5, 11, red);
        r(x - 12, y - 8, 25, 2, red);
        box(x + 1, y - 12, 8, 7, cream);
        gem(x + 4, y - 9, leaf);
      }
      break;
    }
    case 'blue':
    case 'bag':
      hook(k === 'blue' ? jade : red);
      break;
    case 'twice': {
      oval(x, y - 12, 12, 12, ink);
      oval(x, y - 12, 11, 11, ochre);
      oval(x, y - 12, 9, 9, cream);
      for (let i of [-1, 1]) {
        dot(x + i * 8, y - 12, plum);
        dot(x, y - 12 + i * 8, plum);
      }
      r(x, y - 19, 1, 8, edge);
      r(x - 6, y - 12, 6, 1, edge);
      gem(x, y - 12, red);
      break;
    }
    case 'cart': {
      box(x - 15, y - 14, 28, 11, ochre);
      stripe(x - 14, y - 11, 26, sand);
      r(x + 12, y - 10, 5, 2, edge);
      for (let u of [-8, 7]) {
        oval(x + u, y - 3, 5, 5, ink);
        oval(x + u, y - 3, 4, 4, oak);
        gem(x + u, y - 3, gold);
      }
      break;
    }
    case 'table': {
      for (const u of [-11, 8]) box(x + u, y - 11, 4, 12, oak);
      box(x - 15, y - 14, 31, 6, sand);
      loaf(x, y - 17, 9, 6, 2);
      break;
    }
    case 'left':
    case 'right':
    case 'cup':
      cup(x, y - 1, k === 'left' ? -1 : 1, 9, 14, k === 'cup' ? rust : jade);
      break;
    case 'cups':
      cup(x - 1, y - 11, 1, 7, 9);
      cup(x - 6, y - 1, -1, 6, 9, sea);
      cup(x + 6, y - 1, 1, 6, 9, sea);
      break;
    case 'jar':
    case 'jug': {
      if (k === 'jug') {
        oval(x + 8, y - 14, 7, 7, ink);
        oval(x + 8, y - 14, 6, 6, sand);
        oval(x + 8, y - 14, 4, 4, dark);
      }
      const c = k === 'jar' ? jade : plum;
      oval(x, y - 10, 11, 10, ink);
      oval(x, y - 10, 10, 9, c);
      box(x - 6, y - 23, 13, 7, c);
      r(x - 8, y - 24, 17, 3, ink);
      r(x - 7, y - 23, 15, 1, sand);
      r(x - 6, y - 16, 2, 7, glint);
      r(x - 9, y - 9, 19, 3, cream);
      r(x - 6, y - 2, 13, 3, ink);
      r(x - 5, y - 2, 11, 1, gold);
      for (let j of [-6, 0, 6]) gem(x + j, y - 8, rust);
      break;
    }
    case 'lid':
    case 'chip': {
      oval(x, y - 4, 13, 4, ink);
      oval(x, y - 5, 12, 4, sea);
      r(x - 8, y - 3, 17, 2, jade);
      if (k === 'lid') {
        box(x - 4, y - 13, 9, 6, gold);
        r(x - 6, y - 14, 13, 2, edge);
      } else {
        r(x + 2, y - 10, 11, 9, dark);
        line(x - 4, y - 8, x - 1, y - 2, ink);
        line(x - 2, y - 8, x + 1, y - 2, air);
      }
      break;
    }
    case 'apple':
      apple(x, y - 5);
      break;
    case 'bowl':
    case 'fruit': {
      for (let i = 0; i < 10; i++) {
        const w = Math.round(13 * Math.sqrt(1 - (i * i) / 100));
        r(x - w, y - 10 + i, 2 * w + 1, 1, ink);
        r(x - w + 1, y - 10 + i, 2 * w - 1, 1, jade);
      }
      oval(x, y - 10, 14, 4, ink);
      oval(x, y - 10, 13, 3, air);
      oval(x, y - 10, 11, 2, linen);
      r(x - 8, y - 4, 17, 2, water);
      r(x - 6, y - 1, 13, 2, ink);
      r(x - 5, y - 1, 11, 1, ochre);
      if (k === 'fruit')
        for (let j of [-6, 6]) {
          apple(x + j, y - 13);
          apple(x + j / 2, y - 18, rust);
        }
      break;
    }
    case 'dates':
      oval(x, y - 3, 13, 3, cream);
      for (let j = 0; j < 3; j++)
        for (let i = -2 + j; i < 3 - j; i++) {
          oval(x + i * 4, y - 5 - j * 3, 3, 3, edge);
          oval(x + i * 4, y - 6 - j * 3, 2, 2, rust);
          dot(x + i * 4, y - 7 - j * 3, cream);
        }
      break;
    case 'sapling':
    case 'olive':
    case 'leaf': {
      box(x - 6, y - 7, 13, 8, rust);
      box(x - 7, y - 9, 15, 4, ochre);
      sprig(x, y - 8, k === 'leaf' ? 9 : 13);
      for (let z of [-5, 5]) sprig(x + z, y - 9, 7);
      if (k === 'olive') for (let j of [-6, -2, 5]) gem(x + j, y - 15, night);
      break;
    }
    case 'string':
    case 'knot':
    case 'thread':
    case 'pen': {
      if (k === 'pen') {
        box(x - 8, y - 9, 17, 10, night);
        box(x - 10, y - 12, 21, 5, oak);
        for (let i = -2; i <= 1; i++)
          line(x + i, y - 10, x + 10 + i, y - 26, i === -2 ? ink : i === 0 ? cream : gold);
      } else {
        const c = k === 'thread' ? red : k === 'knot' ? linen : jade;
        box(x - 7, y - 23, 15, 7, ochre);
        box(x - 9, y - 5, 19, 6, ochre);
        box(x - 6, y - 18, 13, 13, c);
        for (let i = 0; i < 12; i += 3)
          line(
            x - 5,
            y - 15 + i,
            x + 5,
            y - 17 + i,
            k === 'thread' ? blush : k === 'knot' ? glint : water
          );
        line(x + 5, y - 9, x + 12, y - 1, c);
        r(x + 11, y, 5, 1, c);
      }
      break;
    }
    case 'ruler':
    case 'mark':
    case 'peg': {
      box(x - 5, y - 24, 11, 25, sand);
      for (let j = 0; j < 6; j++) r(x - 4, y - 20 + 3 * j, j % 2 ? 3 : 5, 1, edge);
      if (k === 'mark') r(x - 11, y - 13, 22, 2, red);
      if (k === 'peg') {
        box(x - 6, y - 22, 13, 6, ochre);
        gem(x, y - 20, night);
        r(x - 1, y - 6, 3, 7, dark);
      }
      break;
    }
    case 'belt':
    case 'sash':
    case 'border': {
      if (k === 'border') box(x - 8, y - 22, 17, 22, cream);
      const c = k === 'belt' ? red : k === 'sash' ? pine : plum;
      box(x - 15, y - 12, 31, 9, c);
      tile(x - 14, y - 11, 29, 7, 2, c, cream);
      if (k !== 'border') {
        box(x - 5, y - 13, 11, 11, ochre);
        box(x - 4, y - 12, 9, 9, gold);
        box(x - 3, y - 11, 7, 7, c);
        r(x - 3, y - 8, 5, 1, gold);
      }
      break;
    }
    case 'door':
    case 'blueDoor':
    case 'shop': {
      box(x - 12, y - 23, 25, 24, sand);
      box(x - 8, y - 18, 17, 19, k === 'door' ? linen : jade);
      r(x - 8, y - 17, 2, 17, deepShade);
      if (k === 'shop') {
        for (let i = -12; i <= 12; i += 4) box(x + i - 2, y - 25, 6, 9, i % 8 === 0 ? red : cream);
        box(x - 11, y - 7, 23, 8, oak);
        stripe(x - 9, y - 5, 19, sand);
      } else {
        gem(x + 5, y - 8, edge);
        box(x - 13, y - 25, 27, 5, ochre);
      }
      break;
    }
    case 'darkRug':
    case 'path':
    case 'cushion':
    case 'carpet':
    case 'peaks':
    case 'wave':
    case 'goldWeave':
    case 'sunset':
    case 'corners':
    case 'middle':
    case 'sisters':
    case 'linen': {
      const [pattern, c, trim] = {
        darkRug: [1, plum, blush],
        path: [3, red, gold],
        cushion: [0, plum, gold],
        carpet: [5, jade, cream],
        peaks: [7, rust, cream],
        wave: [9, sea, glint],
        goldWeave: [4, gold, rust],
        sunset: [3, blush, cream],
        corners: [4, sea, jade],
        middle: [0, linen, glint],
        sisters: [1, violet, cream],
        linen: [4, cream, linen],
      }[k];
      const h = k === 'cushion' || k === 'linen' ? 12 : 22;
      box(x - 14, y - h, 29, h, c);
      tile(x - 13, y - h + 1, 27, h - 3, pattern, c, trim);
      r(x - 13, y - 4, 27, 2, dark);
      r(x - 13, y - h + 2, 27, 1, glint);
      for (let j = -12; j < 13; j += 3) r(x + j, y - 2, 1, 4, linen);
      if (k === 'path') r(x - 3, y - h + 1, 7, h - 1, cream);
      if (k === 'sunset') {
        oval(x, y - 11, 5, 5, gold);
        r(x - 13, y - 9, 27, 5, red);
      }
      if (k === 'corners' || k === 'middle') {
        for (let z = 0; z < 4; z++)
          box(x + (z % 2 === 0 ? -13 : 7), y - (z < 2 ? 21 : 9), 7, 7, [gold, red, plum, pine][z]);
      }
      break;
    }
    case 'book':
    case 'card':
    case 'blank':
    case 'slip':
    case 'road':
    case 'tile':
    case 'dot':
    case 'ticket': {
      const card = k === 'book' || k === 'road';
      if (card) box(x - 15, y - 20, 31, 21, plum);
      box(x - (card ? 14 : 10), y - 22, card ? 29 : 21, 21, cream);
      if (k === 'road') {
        for (let j of [-6, 6]) r(x + j, y - 21, 1, 18, linen);
        for (let i = 0; i < 8; i++) r(x - 11 + i * 3, y - 6 - Math.floor(i / 2) * 3, 2, 1, oak);
        gem(x + 10, y - 15, pine);
      } else if (k === 'dot' || k === 'tile') {
        tile(x - 8, y - 20, 17, 16, k === 'tile' ? 0 : 4, sea, air);
        if (k === 'dot') oval(x, y - 13, 3, 3, night);
      } else if (k !== 'blank') {
        for (let i = 0; i < 4; i++) r(x - 7, y - 18 + i * 3, 13 - (i % 2) * 4, 1, oak);
        if (k === 'book') r(x, y - 21, 2, 20, linen);
        if (k === 'ticket') oval(x + 4, y - 7, 3, 3, red);
        if (k === 'slip' || k === 'card') gem(x, y - 5, jade);
      }
      break;
    }
    case 'benchTable': {
      for (const u of [-11, 8]) box(x + u, y - 11, 4, 12, oak);
      box(x - 15, y - 14, 31, 6, sand);
      box(x - 9, y - 18, 18, 5, cream);
      r(x - 6, y - 16, 9, 1, edge);
      break;
    }

    case 'net': {
      box(x - 13, y - 20, 27, 19, jade);
      tile(x - 12, y - 19, 25, 17, 1, sea, air);
      for (let i = -12; i <= 12; i += 6) {
        box(x + i - 2, y - 22, 5, 5, gold);
        r(x + i, y - 4, 1, 5, linen);
      }
      break;
    }
    case 'sail': {
      r(x - 2, y - 25, 2, 21, ink);
      r(x - 1, y - 24, 1, 20, gold);
      r(x, y - 25, 7, 3, red);
      for (let j = 1; j < 16; j++) {
        r(x, y - 23 + j, Math.ceil(j * 0.7), 1, cream);
        r(x - 3 - Math.ceil(j * 0.5), y - 23 + j, Math.ceil(j * 0.5), 1, sand);
      }
      for (let j = 0; j < 7; j++)
        r(x - 15 + j, y - 7 + j, 31 - j * 2, 1, j < 2 ? oak : j === 3 ? gold : edge);
      r(x - 13, y, 27, 2, sea);
      r(x - 7, y + 1, 9, 1, water);
      break;
    }
    case 'inkwell': {
      box(x - 10, y - 16, 21, 16, night);
      box(x - 7, y - 20, 15, 7, plum);
      box(x - 6, y - 24, 13, 6, ochre);
      r(x - 6, y - 12, 13, 8, linen);
      gem(x, y - 8, plum);
      break;
    }
    case 'ladder': {
      for (let i = 0; i < 2; i++) box(x - 10 + i * 16, y - 26, 5, 27, sand);
      for (let i = 0; i < 4; i++) box(x - 7, y - 24 + i * 6, 15, 4, ochre);
      box(x + 5, y - 10, 9, 6, cream);
      r(x + 7, y - 7, 5, 1, red);
      break;
    }
    case 'seat': {
      box(x - 10, y - 24, 21, 16, sand);
      for (let u = -2; u < 3; u++) r(x + u * 3, y - 20, 2, 8, oak);
      box(x - 10, y - 9, 5, 10, oak);
      box(x + 6, y - 9, 5, 10, oak);
      box(x - 12, y - 13, 25, 7, ochre);
      box(x - 10, y - 15, 21, 6, red);
      break;
    }
    case 'cradle': {
      oval(x, y - 14, 14, 10, ink);
      oval(x, y - 14, 13, 9, linen);
      for (let i = -14; i <= 14; i++) r(x + i, y - Math.round(Math.abs(i * i) / 40), 1, 2, edge);
      box(x - 15, y - 14, 31, 10, sand);
      r(x - 11, y - 4, 22, 4, oak);
      for (let u = -3; u <= 3; u++) r(x + u * 4, y - 12, 2, 6, edge);
      box(x - 14, y - 17, 28, 5, ochre);
      break;
    }
    case 'sketch':
    case 'frame': {
      box(x - 14, y - 23, 29, 23, k === 'frame' ? gold : linen);
      box(x - 11, y - 20, 23, 17, cream);
      if (k === 'frame') {
        oval(x + 5, y - 15, 3, 3, gold);
        r(x - 10, y - 9, 21, 5, leaf);
        sprig(x - 4, y - 7, 7);
        r(x + 2, y - 6, 7, 1, pine);
      } else {
        r(x - 7, y - 14, 16, 3, ochre);
        r(x - 7, y - 11, 2, 6, edge);
        r(x + 4, y - 11, 2, 6, edge);
        r(x - 5, y - 17, 9, 1, oak);
      }
      break;
    }
    case 'seal': {
      oval(x, y - 10, 10, 10, ink);
      oval(x, y - 11, 9, 9, rust);
      oval(x, y - 10, 7, 7, red);
      gem(x, y - 10, cream);
      gem(x + 4, y - 13, gold);
      gem(x - 4, y - 7, gold);
      break;
    }
    case 'clip':
    case 'key': {
      oval(x - 8, y - 7, 7, 7, ink);
      oval(x - 8, y - 8, 6, 6, ochre);
      oval(x - 8, y - 8, 4, 4, gold);
      oval(x - 8, y - 8, 3, 3, edge);
      box(x - 4, y - 10, 20, 5, sand);
      if (k === 'key') {
        r(x + 7, y - 6, 3, 5, gold);
        r(x + 12, y - 6, 3, 3, gold);
      } else box(x - 3, y - 15, 18, 5, linen);
      break;
    }
    case 'tab':
    case 'clasp': {
      box(x - 10, y - 24, 21, 25, k === 'tab' ? pine : edge);
      box(x - 8, y - 22, 17, 20, k === 'tab' ? jade : oak);
      r(x - 6, y - 21, 1, 17, shade);
      if (k === 'tab') {
        box(x + 6, y - 15, 10, 9, cream);
        gem(x + 11, y - 11, jade);
        box(x - 4, y - 17, 9, 5, linen);
      } else {
        r(x - 9, y - 13, 19, 4, edge);
        box(x - 2, y - 15, 7, 8, gold);
        r(x, y - 12, 2, 3, edge);
      }
      break;
    }
    case 'glove': {
      for (let j = -1; j < 3; j++) box(x - 6 + j * 5, y - 21 + Math.abs(j - 1) * 2, 6, 15, linen);
      box(x + 7, y - 14, 7, 10, sand);
      r(x - 10, y - 12, 19, 8, linen);
      box(x - 10, y - 6, 20, 7, red);
      stripe(x - 9, y - 4, 18, cream);
      break;
    }
    case 'case':
    case 'drawers': {
      box(x - 14, y - 18, 29, 18, edge);
      if (k === 'drawers') {
        for (let j = 0; j < 2; j++) {
          box(x - 13, y - 17 + 8 * j, 27, 8, ochre);
          box(x - 4, y - 15 + 8 * j, 9, 5, gold);
        }
      } else {
        box(x - 15, y - 21, 31, 9, ochre);
        for (let j of [-10, 9]) r(x + j, y - 20, 2, 18, dark);
        box(x - 3, y - 15, 7, 7, gold);
        r(x - 1, y - 13, 2, 3, dark);
      }
      break;
    }
    case 'sign':
    case 'wind': {
      box(x - 3, y - 25, 6, 26, oak);
      if (k === 'sign') {
        box(x - 14, y - 22, 23, 9, sand);
        box(x - 9, y - 12, 23, 9, sand);
        for (let j = 0; j < 5; j++) {
          r(x - 17 + j, y - 18 - j, 1, 1 + j * 2, ochre);
          r(x + 16 - j, y - 8 - j, 1, 1 + j * 2, ochre);
        }
        r(x - 10, y - 18, 14, 1, edge);
        r(x - 6, y - 8, 15, 1, edge);
      } else {
        for (let j = 0; j < 15; j++) {
          const k = Math.floor(j / 4);
          r(x + j, y - 24 + k, 1, 11 - k * 2, k % 2 ? cream : red);
        }
        gem(x - 1, y - 25, gold);
      }
      break;
    }
    case 'mill':
    case 'house': {
      box(x - 11, y - 14, 23, 15, cream);
      for (let i = 0; i < 10; i++) r(x - 3 - i, y - 24 + i, 7 + i * 2, 1, i % 3 ? rust : red);
      box(x - 4, y - 10, 9, 11, plum);
      if (k === 'mill') {
        for (let i of [-1, 1])
          for (let j of [-1, 1]) {
            line(x, y - 14, x + 10 * i, y - 14 + 10 * j, ink);
            box(x + 7 * i - 3, y - 17 + 8 * j, 7, 6, sand);
          }
        gem(x, y - 14, glint);
      } else for (let i of [-7, 7]) box(x - 2 + i, y - 12, 5, 7, jade);
      break;
    }
    default:
      throw new Error('Unknown counter display ' + k);
  }
}

export function paintDisplay(g, objects, x = 0, y = 0) {
  const t = tools(g);
  const { box, r, gem } = t;
  box(x, y, 160, 44, edge);
  r(x + 3, y + 2, 154, 39, oak);
  const list = [];
  for (let i = 0; i < 3; i++) {
    const u = x + 32 + i * 48;
    box(u - 24, y + 3, 49, 34, dark);
    for (let j = 0; j < 4; j++) r(u - 23, y + 6 + j * 7, 47, 6, j % 2 ? oak : edge);
    box(u - 23, y + 28, 47, 9, ochre);
    r(u - 22, y + 30, 45, 4, sand);
    r(u - 21, y + 32, 41, 2, shade);
    render(t, u, y + 31, objects[i]);
    list.push({
      name: objects[i],
      kind: 'sample',
      x: (u - 17) / 16,
      y: (y + 5) / 16,
      w: 34 / 16,
      h: 30 / 16,
      note: 'The customer’s choice',
    });
  }
  for (let i = 0; i < 4; i++) {
    const u = x + 8 + i * 48;
    box(u - 3, y + 3, 7, 35, ochre);
    r(u - 2, y + 5, 2, 29, sand);
    for (let j of [1, 30]) {
      box(u - 4, y + j, 9, 9, edge);
      gem(u, y + j + 4, gold);
    }
  }
  box(x + 1, y + 37, 158, 7, oak);
  r(x + 3, y + 39, 154, 1, sand);
  for (let i = 0; i < 3; i++) {
    r(x + 18 + i * 48, y + 40, 29, 1, ochre);
    gem(x + 32 + i * 48, y + 40, cream);
  }
  return list;
}
