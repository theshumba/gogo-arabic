const review = 'pending-native-review';
const word = (ar,tr,en,icon,source) => ({ ar,tr,en,icon,source,review });
const path = (n) => `docs/learning-journey/letter-path.json:steps[${n}]`;
export const SOUK_WORDS = {
  suq: word('سُوقٌ','sūq','market','souk-market',path(18)),
  shukran: word('شُكْرًا','shukran','thank you','souk-thanks',path(19)),
  asal: word('عَسَلٌ','ʿasal','honey','souk-honey',path(20)),
  dirham: word('دِرْهَمٌ','dirham','a dirham coin','souk-coin',path(22)),
  sabun: word('صَابُونٌ','ṣābūn','soap','souk-soap',path(23)),
  thaman: word('ثَمَنٌ','thaman','price','souk-price','src/data/vocabulary.json#price_w31; authored nominative teaching form'),
  qumash: word('قُمَاشٌ','qumāsh','cloth','souk-cloth','src/data/vocabulary.json#cloth_w42; authored nominative teaching form'),
  khayt: word('خَيْطٌ','khayṭ','thread','souk-thread','authored noun; qualified review pending'),
  miftah: word('مِفْتَاحٌ','miftāḥ','key','souk-key','src/data/vocabulary.json#open_1.exampleSentence; authored nominative teaching form'),
  haddad: word('حَدَّادٌ','ḥaddād','blacksmith','souk-hammer','authored noun; qualified review pending'),
  dayf: word('ضَيْفٌ','ḍayf','guest','bed','src/data/vocabulary.json#come_1.exampleSentence; authored nominative teaching form'),
};
export const SOUK_LETTERS = [
  ['س','sīn','l_sin','suq','ش','Find the letter with three teeth and no dots. ش has three dots.'],
  ['ش','shīn','l_shin','shukran','س','Find the three dots above the teeth in the whole thanks word.'],
  ['ع','ʿayn','l_ayn','asal','غ','Find the rounded beginning of honey, without a dot above.'],
  ['د','dāl','l_dal','daqiq','ذ','The small angled letter has no dot. ذ has one dot above.'],
  ['ه','hāʾ','l_haa','dirham','ح','Find the small loop in the middle of the coin word.'],
  ['ص','ṣād','l_sad','sabun','ض','Find the broad bowl with no dot. ض has a dot above.'],
].map(([letter,name,sound,id,twin,tip],i) => ({ letter,name,sound,word:id,twin,tip,source:path(18+i),review }));
export const SOUK_STUDY = {
  souksquare: { title:'Hassan’s market notes',words:['suq','shukran','thaman','dirham'] },
  producelane: { title:'Zahra’s order counter',words:['asal','jarra','tamr','num_2','num_4','num_5','num_8'] },
  weaverworkshop: { title:'Maryam’s loom notes',words:['qumash','khayt','tawila'] },
  smithworkshop: { title:'The smith’s tool bench',words:['haddad','miftah','sabun'] },
  soukbakery: { title:'The meal bakery',words:['daqiq','khubz'] },
  travellersinn: { title:'Words for a guest',words:['dayf'] },
};
export const SOUK_DISTRICT = { words:Object.values(SOUK_STUDY).flatMap((s) => s.words),strong:0.97 };
export const SOUK_AUDIO = { ...Object.fromEntries(Object.entries(SOUK_WORDS).filter(([id]) => id!=='shukran')),...Object.fromEntries([['l_sin','سِين'],['l_shin','شِين'],['l_ayn','عَيْن'],['l_dal','دَال'],['l_haa','هَاء'],['l_sad','صَاد']].map(([id,ar]) => [id,{ ar,review,source:'authored letter name from the approved Souk path' }])) };
