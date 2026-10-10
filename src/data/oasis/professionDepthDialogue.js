// Original fictional fully-vowelled fusha. Qualified language/model review is pending.
// These are commission turns, not new dictionary forms or claims of spoken competence.
import {PROFESSION_DEPTH_PATHS,professionDepthJob} from './professionDepthDefinitions.js';
const requests={
 'shelf-labels':'أُرِيدُ بَطَاقَتَيْنِ لِلرَّفَّيْنِ.', 'copy-card':'أُرِيدُ نُسْخَةً وَاضِحَةً مِنْ هَذِهِ الْوَرَقَةِ.', 'receipt-card':'أُرِيدُ وَرَقَةً تَحْفَظُ الثَّمَنَ الْمُتَّفَقَ عَلَيْهِ.',
 'bread-table':'أُرِيدُ قِطْعَتَيْنِ مِنَ الْخُبْزِ لِهَذِهِ الْمَائِدَةِ.', 'bank-meal':'أُرِيدُ سَمَكَةً وَاحِدَةً لِهَذِهِ الْوَجْبَةِ.', 'changed-order':'أُرِيدُ الْخُبْزَ، وَلَا أُرِيدُ سَمَكَةً أُخْرَى.',
 'table-fastening':'أُرِيدُ مِسْمَارَيْنِ لِهَذِهِ الْمَائِدَةِ.', 'tool-repair':'أُرِيدُ إِصْلَاحَ هَذِهِ الْأَدَاةِ.', 'hardware-set':'أُرِيدُ قِطْعَتَيْنِ مُتَوَافِقَتَيْنِ مِنَ الْحَدِيدِ.',
 'seed-bed':'أُرِيدُ زَرْعَ هَذِهِ الْبَذْرَةِ فِي هَذَا التُّرَابِ.', 'plant-sort':'أُرِيدُ فَصْلَ هَاتَيْنِ النَّبْتَتَيْنِ.', 'bed-return':'أُرِيدُ مُقَارَنَةَ النَّبْتَةِ بِسِجِلِّهَا السَّابِقِ.',
 'cloth-width':'أُرِيدُ قُمَاشًا يُوَافِقُ هَذَا الْمِقْيَاسَ.', 'mended-cloth':'أُرِيدُ إِصْلَاحَ هَذَا الْقُمَاشِ.', 'paired-bands':'أُرِيدُ قِطْعَتَيْنِ بِتَرْتِيبَيْنِ مُخْتَلِفَيْنِ.',
 'supported-shelf':'أُرِيدُ رَفًّا لَهُ دِعَامَتَانِ.', 'survey-route':'أُرِيدُ فَحْصَ نُقْطَتَيْنِ عَلَى هَذَا الْمَسَارِ.', 'repair-plan':'أُرِيدُ إِصْلَاحَ هَذِهِ الْقِطْعَةِ مِنَ الْخَشَبِ.',
};
const clarification={
 'shelf-labels':'أَعْنِي بَطَاقَتَيْنِ مُخْتَلِفَتَيْنِ، لَا نُسْخَتَيْنِ مُتَشَابِهَتَيْنِ.', 'copy-card':'أَعْنِي أَنْ تَأْتِيَ مُلَاحَظَةُ الْقَلَمِ بَعْدَ مُلَاحَظَةِ الْحِبْرِ.', 'receipt-card':'أَعْنِي أَنَّ الْوَرَقَةَ دَاخِلَةٌ فِي الثَّمَنِ.',
 'bread-table':'أَعْنِي قِطْعَتَيْنِ مُنْفَصِلَتَيْنِ، لَا قِطْعَةً وَاحِدَةً كَبِيرَةً.', 'bank-meal':'أَعْنِي سَمَكَةً وَاحِدَةً فَقَطْ.', 'changed-order':'أَعْنِي الْخُبْزَ فَقَطْ فِي هَذَا الطَّلَبِ.',
 'table-fastening':'أَعْنِي مِسْمَارَيْنِ يُوَافِقَانِ هَذِهِ الْفَتْحَتَيْنِ.', 'tool-repair':'أَعْنِي إِصْلَاحَ التَّثْبِيتِ، لَا صُنْعَ أَدَاةٍ جَدِيدَةٍ.', 'hardware-set':'أَعْنِي زَوْجًا يَبْقَى مَعًا.',
 'seed-bed':'أَعْنِي هَذِهِ الْبَذْرَةَ، لَا الْمَحْصُولَ الْقَدِيمَ.', 'plant-sort':'أَعْنِي فَصْلَ الْعَيِّنَتَيْنِ، لَا وَصْفَ عِلَاجٍ.', 'bed-return':'أَعْنِي أَنْ يَبْقَى السِّجِلُّ الْقَدِيمُ مَعَ الْمُلَاحَظَةِ الْجَدِيدَةِ.',
 'cloth-width':'أَعْنِي هَذَا الْعَرْضَ الْمُقَاسَ.', 'mended-cloth':'أَعْنِي الْقُمَاشَ نَفْسَهُ، لَا قُمَاشًا جَدِيدًا.', 'paired-bands':'أَعْنِي أَنْ يَخْتَلِفَ تَرْتِيبُ الْقِطْعَةِ الثَّانِيَةِ.',
 'supported-shelf':'أَعْنِي أَنْ تَكُونَ الدِّعَامَتَانِ مَوْجُودَتَيْنِ أَوَّلًا.', 'survey-route':'أَعْنِي أَنْ تَفْحَصَ النُّقْطَتَيْنِ ثُمَّ تَرْجِعَ.', 'repair-plan':'أَعْنِي هَذِهِ الْقِطْعَةَ فَقَطْ، لَا الْمَسَارَ كُلَّهُ.',
};
const numbers={3:'ثَلَاثُ',4:'أَرْبَعُ',5:'خَمْسُ',6:'سِتُّ',7:'سَبْعُ',8:'ثَمَانِي'};
export function professionDepthConversation(path,index,phase){const j=professionDepthJob(path,index);if(!j)return null;const original=j.continuing?j.id.slice(0,-7):j.id,ar=phase==='request'?requests[original]:phase==='clarify'?clarification[original]:phase==='offer'?`الثَّمَنُ ${numbers[j.price]} وَحَدَاتٍ. هَلْ نَتَّفِقُ؟`:phase==='report'?'هَذَا هُوَ الْعَمَلُ الْمُتَّفَقُ عَلَيْهِ. بَقِيَ السِّجِلُّ الْأَصْلِيُّ مَعَ التَّصْحِيحِ.':null;if(!ar)return null;return {id:`professionDepth:${path}:${index}:${phase}`,ar,en:phase==='request'?j.request:phase==='clarify'?j.clarification:phase==='offer'?`The agreed total is ${j.price} units.`:'The agreed result is here, with original and correction retained.',source:'src/data/oasis/professionDepthDialogue.js:original-fiction',review:'pending-qualified-fusha-review',nativeHumanRecording:false};}
export const PROFESSION_DEPTH_DIALOGUE=Object.fromEntries(Object.keys(PROFESSION_DEPTH_PATHS).flatMap(path=>Array.from({length:6},(_,index)=>['request','clarify','offer','report'].map(phase=>professionDepthConversation(path,index,phase))).flat()).map(line=>[line.id,line]));
