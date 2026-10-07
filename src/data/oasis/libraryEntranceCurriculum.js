const word=(ar,tr,en,icon,source='authored fusha teaching noun; qualified review pending')=>({ar,tr,en,icon,source,review:'pending-native-review'});
export const LIBRARY_WORDS={
  ghurfa:word('غُرْفَةٌ','ghurfa','room','library-room','src/data/vocabulary.json#num_3.exampleSentence; authored singular nominative'),
  kursi:word('كُرْسِيٌّ','kursiyy','chair','library-chair','src/data/vocabulary.json#sit_1.exampleSentence; authored nominative'),
  raff:word('رَفٌّ','raff','shelf','bookshelf'),
  risala:word('رِسَالَةٌ','risāla','letter, message','library-letter','src/data/vocabulary.json#write_1.exampleSentence; authored nominative'),
  qiraa:word('قِرَاءَةٌ','qirāʾa','reading','library-reading','src/data/vocabulary.json#glasses_w11.exampleSentence; authored nominative'),
  kitaba:word('كِتَابَةٌ','kitāba','writing','library-writing'),
  shay:word('شَايٌ','shāy','tea','library-tea'),
  hadha:word('هٰذَا','hādhā','this, masculine','library-this-book','src/data/vocabulary.json#small_1.exampleSentence'),
  hadhihi:word('هٰذِهِ','hādhihi','this, feminine','library-this-paper'),
  kabir:word('كَبِيرٌ','kabīr','big','library-big','src/data/vocabulary.json#big_1'),
  saghir:word('صَغِيرٌ','ṣaghīr','small','library-small','src/data/vocabulary.json#small_1'),
  jadid:word('جَدِيدٌ','jadīd','new','library-new','src/data/vocabulary.json#new_1'),
  qadim:word('قَدِيمٌ','qadīm','old','library-old','src/data/vocabulary.json#old_1'),
};
export const LIBRARY_STUDY={
  librarycourt:{title:'Huda’s entrance words',words:['ghurfa','maktaba','bab','hadha','hadhihi']},
  readerlane:{title:'The reader lane words',words:['kursi','tawila','raff']},
  librarywelcome:{title:'Words at the reading desks',words:['kitab','qiraa','hadha']},
  librarybookstall:{title:'Compare Basim’s books',words:['kabir','saghir','jadid','qadim']},
  librarytearoom:{title:'Rima’s table words',words:['maa','waraqa','hadhihi','shay']},
  librarycourier:{title:'Adil’s correspondence words',words:['risala','kitaba','qalam']},
};
export const LIBRARY_ENTRANCE_DISTRICT={words:[...new Set(Object.values(LIBRARY_STUDY).flatMap(s=>s.words))],strong:.97};
