// The clerk at each dispatch has an optional bilingual work order. A seal
// needs both a vocabulary check and a second measurement in the last room.
// Each row follows its instrument's sixteen cards in commissions.js.
import { commissions } from './commissions.js';
import { mix } from '../expedition/routes.js';

const plates = [
  '0 a 5 9 4 4 1 a 8 7 6 0 0 1 0 3',
  '1001 0010 0010 0100 1001 0110 1100 1010 1111 0011 1000 0001 0011 0011 0010 0110',
  '31 00 13 31 11 04 03 41 20 13 02 01 34 14 33 10',
  '31 11 41 40 21 20 00 40 20 50 51 21 00 01 11 10',
  '51 73 13 13 82 40 a3 31 80 03 92 61 20 b1 73 82',
  '0213 2130 1032 3102 2310 1203 0312 2301 0132 2031 1320 1302 2130 2103 0312 1230',
  '00000 00011 01001 11101 10110 01011 00110 10011 11010 10010 00100 11011 00001 11110 00000 00011',
  '21 54 31 13 13 25 20 41 35 43 51 51 40 22 33 03',
  '501 240 060 303 114 204 330 330 123 105 321 105 240 420 060 420',
  '0320 1031 1020 1303 0221 3130 0322 3121 0131 2132 3030 1312 1200 3331 1033 2310',
];
const tickets = [
  'tahin sibgh mighzal miqyas fatura nawl wusul islah nazafa ubur fanus mathana qutn miqbad hadiqa ubur',
  'khubz sibgh harrHeat bab maabar qumash miftah khashab lawh ghurub hafa ruju kitab badhra qufl risala',
  'tahhan qufl athhan qita masafa raf maqad nabta ruju aghsil miqyas miqbad palaceGardensFountain sitar qumash naql',
  'qamh sibgh tin humula miqbad fath rasd islah rih asifa fanus shamal saqf qumash aghsil ufuq',
  'rahil mawid harrHeat maqad qaa madrasa ubur qita waqt takhir fajr muqarana jadwal tathbit ghurub bayt',
  'tibaa madrasa harrHeat kitab matn huzma palaceChanceryMail qita palaceChanceryDraft madkhal tabaa hashiya kitab palaceArrivalMargin sibgh matbaa',
  'wusul fanus harrHeat islah maabar fajr mahatta fanus nuas balal masar ishara rasd fath takid masafa',
  'humula mizan habl salla miqyas raf suq qita muwazana araba miqdar mizan taqsim tathbit hisab naql',
  'hadiqa maa majra habl qanaa hawd majra miqdar balal turab palaceGardensWatering ruju palaceGardensGardener jidar palaceGardensInspection qanaa',
  'saha khutta tin rabt miqbad humula masar qita saha maabar fanus tawjih muqarana lawh fahs maabar',
];
const groups = [
  'tahin qamh khubz ajin qidr milaqa',
  'islah miqbad qufl qita lawh khashab',
  'suq fatura hisab mizan araba humula',
  'hadiqa badhra nabta qanaa hawd maa',
  'masar mahatta maabar wusul rahil masafa',
  'matbaa tibaa kitab risala matn hashiya',
  'miqyas miqdar takid muqarana rasd fahs',
  'fanus ghurub fajr waqt jadwal takhir',
  'qumash sibgh nawl qutn mighzal makkuk',
  'rih asifa balal harrHeat ufuq qamh',
].map((line) => line.split(' '));
export const seals = commissions.map(({ id, shape, rule }) => {
  const target = Array.from(plates[shape].split(' ')[rule], (digit) => parseInt(digit, 16));
  const word = tickets[shape].split(' ')[rule];
  const group = groups.find((g) => g.includes(word)) ?? groups[shape];
  const other = group.filter((k) => k !== word);
  const seed = mix(id + 711);
  const answers = [other[seed % other.length], other[(seed + 2) % other.length]];
  const index = (seed >>> 10) % 3;
  answers.splice(index, 0, word);
  return { target, word, answers, index, port: (seed >>> 7) % 4 };
});
export const seal = (r) => seals[r.config.machine];
export const clerk = (r) => r.monitor === 'reading';
