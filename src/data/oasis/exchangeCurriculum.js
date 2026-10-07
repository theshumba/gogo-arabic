const word=(ar,tr,en,id)=>({ar,tr,en,icon:'exchange-'+id,source:'inspected local Kaikki canonical noun/adjective/number or active first-person indicative form; docs/complete-game/exchange.md',review:'pending-native-review'});
export const EXCHANGE_WORDS={
 hisab:word('حِسَابٌ','ḥisāb','account','hisab'),fatura:word('فَاتُورَةٌ','fātūra','bill','fatura'),majmu:word('مَجْمُوعٌ','majmūʿ','total','majmu'),baqin:word('بَاقٍ','bāq','remainder','baqin'),
 zaid:word('زَائِدٌ','zāʾid','extra','zaid'),sir:word('سِعْرٌ','siʿr','unit price','sir'),naqd:word('نَقْدٌ','naqd','cash','naqd'),umla:word('عُمْلَةٌ','ʿumla','coin','umla'),nuqud:word('نُقُودٌ','nuqūd','money','nuqud'),
 num_12:word('اِثْنَا عَشَرَ','ithnā ʿashar','twelve','num_12'),num_16:word('سِتَّةَ عَشَرَ','sitta ʿashar','sixteen','num_16'),num_20:word('عِشْرُونَ','ʿishrūn','twenty','num_20'),
 adfa:word('أَدْفَعُ','adfaʿu','I pay','adfa'),ahsub:word('أَحْسُبُ','aḥsubu','I calculate','ahsub'),uraji:word('أُرَاجِعُ','urājiʿu','I review','uraji'),usahhih:word('أُصَحِّحُ','uṣaḥḥiḥu','I correct','usahhih'),
};
export const EXCHANGE_DISTRICT={words:[...Object.keys(EXCHANGE_WORDS),'khata','sahih','dirham','num_8'],strong:.97};
export const EXCHANGE_STUDY={
 exchangeplaza:{title:'The bill desk',words:['hisab','fatura','khata','sahih']},
 ledgerlane:{title:'Checking and correcting',words:['uraji','usahhih','ahsub','adfa']},
 exchangehouse:{title:'The original order',words:['sir','majmu','num_12','num_16']},
 accountroom:{title:'The corrected account',words:['zaid','baqin','num_8']},
 sharedcounter:{title:'Cash and change',words:['naqd','umla','nuqud','num_20','dirham']},
 accountanthome:{title:'Your receipt marker',words:['fatura','hisab','sahih','uraji']},
};
