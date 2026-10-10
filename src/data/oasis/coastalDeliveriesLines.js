// Original fully vowelled fictional delivery accounts. Qualified/native review pending.
import {COASTAL_TRAVEL_LINES} from './coastalTravelLines.js';
const authored={
  "cdWhatTask": {
    "ar": "مَاذَا سَنُوَصِّلُ، وَكَيْفَ سَنَحْفَظُ الْحِسَابَ الْأَصْلِيَّ؟",
    "en": "What will we deliver, and how will we keep the original account?",
    "source": "authored-coastalDeliveries-model-v1:cdWhatTask",
    "review": "pending-native-review"
  },
  "cdOneDocument": {
    "ar": "سَنُوَصِّلُ رِزْمَةً وَاحِدَةً فِيهَا وَثِيقَةٌ وَاحِدَةٌ، وَنَحْفَظُ الْخُطَّةَ الْأَصْلِيَّةَ.",
    "en": "We will deliver one packet containing one document and keep the original plan.",
    "source": "authored-coastalDeliveries-model-v1:cdOneDocument",
    "review": "pending-native-review"
  },
  "cdOtherGoods": {
    "ar": "سَنَحْمِلُ أَشْيَاءَ أُخْرَى وَنَمْحُو الْخُطَّةَ الْأَصْلِيَّةَ.",
    "en": "We will carry other things and erase the original plan.",
    "source": "authored-coastalDeliveries-model-v1:cdOtherGoods",
    "review": "pending-native-review"
  },
  "cdWhatCount": {
    "ar": "كَمْ رِزْمَةً سَنَحْمِلُ فِي هَذَا الْعَمَلِ؟",
    "en": "How many packets will we carry in this task?",
    "source": "authored-coastalDeliveries-model-v1:cdWhatCount",
    "review": "pending-native-review"
  },
  "cdOnePacket": {
    "ar": "سَنَحْمِلُ رِزْمَةً وَاحِدَةً فَقَطْ.",
    "en": "We will carry exactly one packet.",
    "source": "authored-coastalDeliveries-model-v1:cdOnePacket",
    "review": "pending-native-review"
  },
  "cdTwoPackets": {
    "ar": "سَنَحْمِلُ رِزْمَتَيْنِ.",
    "en": "We will carry two packets.",
    "source": "authored-coastalDeliveries-model-v1:cdTwoPackets",
    "review": "pending-native-review"
  },
  "cdOriginalWhere": {
    "ar": "إِلَى أَيْنَ كَانَتِ الْوِجْهَةُ فِي الْحِسَابِ الْأَصْلِيِّ؟",
    "en": "Where was the destination in the original dispatch account?",
    "source": "authored-coastalDeliveries-model-v1:cdOriginalWhere",
    "review": "pending-native-review"
  },
  "cdOriginalQuay": {
    "ar": "كَانَتِ الْوِجْهَةُ الْأَصْلِيَّةُ مَكْتَبَ الِاسْتِلَامِ عِنْدَ الرَّصِيفِ.",
    "en": "The original destination was the receiving desk at the quay.",
    "source": "authored-coastalDeliveries-model-v1:cdOriginalQuay",
    "review": "pending-native-review"
  },
  "cdOriginalHome": {
    "ar": "كَانَتِ الْوِجْهَةُ الْأَصْلِيَّةُ بَيْتَ الْعَامِلِ.",
    "en": "The original destination was the dockworker’s home.",
    "source": "authored-coastalDeliveries-model-v1:cdOriginalHome",
    "review": "pending-native-review"
  },
  "cdFirstCheck": {
    "ar": "مَا أَوَّلُ فَحْصٍ بَعْدَ حَمْلِ الرِّزْمَةِ؟",
    "en": "What is the first check after carrying the packet?",
    "source": "authored-coastalDeliveries-model-v1:cdFirstCheck",
    "review": "pending-native-review"
  },
  "cdRelayFirst": {
    "ar": "نَضَعُ الرِّزْمَةَ عَلَى مِقْعَدِ الْفَحْصِ، ثُمَّ نَفْحَصُ غِلَافَهَا وَرِبَاطَهَا.",
    "en": "We put the packet on the relay bench, then inspect its wrapper and binding.",
    "source": "authored-coastalDeliveries-model-v1:cdRelayFirst",
    "review": "pending-native-review"
  },
  "cdDeliverFirst": {
    "ar": "نُسَلِّمُ الرِّزْمَةَ قَبْلَ فَحْصِهَا.",
    "en": "We deliver the packet before inspecting it.",
    "source": "authored-coastalDeliveries-model-v1:cdDeliverFirst",
    "review": "pending-native-review"
  },
  "cdCordInstructions": {
    "ar": "احْمِلِ الرِّزْمَةَ، وَضَعْهَا عَلَى مِقْعَدِ الْفَحْصِ. إِذَا انْزَلَقَ الرِّبَاطُ، فَلَا تُضِفْ وَثِيقَةً أُخْرَى.",
    "en": "Carry the packet and put it on the relay bench. If its binding slips, do not add another document.",
    "source": "authored-coastalDeliveries-model-v1:cdCordInstructions",
    "review": "pending-native-review"
  },
  "cdWrapperInstructions": {
    "ar": "احْمِلِ الرِّزْمَةَ، وَضَعْهَا عَلَى مِقْعَدِ الْفَحْصِ. إِذَا ابْتَلَّ الْغِلَافُ، فَلَا تُضِفْ وَثِيقَةً أُخْرَى.",
    "en": "Carry the packet and put it on the relay bench. If its wrapper gets wet, do not add another document.",
    "source": "authored-coastalDeliveries-model-v1:cdWrapperInstructions",
    "review": "pending-native-review"
  },
  "cdWhatHappened": {
    "ar": "مَاذَا حَدَثَ لِلرِّزْمَةِ عِنْدَ الْفَحْصِ؟",
    "en": "What happened to the packet at the relay inspection?",
    "source": "authored-coastalDeliveries-model-v1:cdWhatHappened",
    "review": "pending-native-review"
  },
  "cdCordSlipped": {
    "ar": "انْزَلَقَ الرِّبَاطُ وَانْفَصَلَ طَرَفُهُ، وَبَقِيَتِ الْوَثِيقَةُ فِي الرِّزْمَةِ.",
    "en": "The binding slipped and its end separated; the document stayed in the packet.",
    "source": "authored-coastalDeliveries-model-v1:cdCordSlipped",
    "review": "pending-native-review"
  },
  "cdWrapperWet": {
    "ar": "ابْتَلَّ الْغِلَافُ وَتَمَزَّقَ طَرَفُهُ، وَبَقِيَتِ الْوَثِيقَةُ فِي الرِّزْمَةِ.",
    "en": "The wrapper became wet and its edge tore; the document stayed in the packet.",
    "source": "authored-coastalDeliveries-model-v1:cdWrapperWet",
    "review": "pending-native-review"
  },
  "cdWhatContents": {
    "ar": "مَا الْمُحْتَوَى بَعْدَ هَذَا الْفَحْصِ؟",
    "en": "What is the content after this inspection?",
    "source": "authored-coastalDeliveries-model-v1:cdWhatContents",
    "review": "pending-native-review"
  },
  "cdContentsOne": {
    "ar": "بَقِيَتْ وَثِيقَةٌ وَاحِدَةٌ فِي الرِّزْمَةِ نَفْسِهَا.",
    "en": "One document remained in the same packet.",
    "source": "authored-coastalDeliveries-model-v1:cdContentsOne",
    "review": "pending-native-review"
  },
  "cdContentsLost": {
    "ar": "ضَاعَتِ الْوَثِيقَةُ وَأَضَفْنَا وَثِيقَةً أُخْرَى.",
    "en": "The document was lost and we added another document.",
    "source": "authored-coastalDeliveries-model-v1:cdContentsLost",
    "review": "pending-native-review"
  },
  "cdCorrectedWhere": {
    "ar": "مَا الْوِجْهَةُ بَعْدَ التَّصْحِيحِ؟",
    "en": "What is the destination after the dispatch correction?",
    "source": "authored-coastalDeliveries-model-v1:cdCorrectedWhere",
    "review": "pending-native-review"
  },
  "cdNowHome": {
    "ar": "أَصْبَحَتِ الْوِجْهَةُ بَيْتَ الْعَامِلِ؛ لَيْسَ مَكْتَبَ الِاسْتِلَامِ عِنْدَ الرَّصِيفِ.",
    "en": "The destination is now the dockworker’s home, rather than the quay receiving desk.",
    "source": "authored-coastalDeliveries-model-v1:cdNowHome",
    "review": "pending-native-review"
  },
  "cdNowQuay": {
    "ar": "أَصْبَحَتِ الْوِجْهَةُ مَكْتَبَ الِاسْتِلَامِ عِنْدَ الرَّصِيفِ؛ لَيْسَ بَيْتَ الْعَامِلِ.",
    "en": "The destination is now the quay receiving desk, rather than the dockworker’s home.",
    "source": "authored-coastalDeliveries-model-v1:cdNowQuay",
    "review": "pending-native-review"
  },
  "cdWhatRetain": {
    "ar": "مَاذَا نُبْقِي إِلَى جَانِبِ التَّصْحِيحِ؟",
    "en": "What do we keep beside the dispatch correction?",
    "source": "authored-coastalDeliveries-model-v1:cdWhatRetain",
    "review": "pending-native-review"
  },
  "cdKeepOriginal": {
    "ar": "نُبْقِي الْحِسَابَ الْأَصْلِيَّ إِلَى جَانِبِ التَّصْحِيحِ.",
    "en": "We keep the original dispatch account beside the correction.",
    "source": "authored-coastalDeliveries-model-v1:cdKeepOriginal",
    "review": "pending-native-review"
  },
  "cdEraseOriginal": {
    "ar": "نَمْحُو الْحِسَابَ الْأَصْلِيَّ بَعْدَ التَّصْحِيحِ.",
    "en": "We erase the original dispatch account after the correction.",
    "source": "authored-coastalDeliveries-model-v1:cdEraseOriginal",
    "review": "pending-native-review"
  },
  "cdWhatReplace": {
    "ar": "أَيُّ مَادَّةٍ نَسْتَبْدِلُهَا فِي هَذِهِ الرِّزْمَةِ؟",
    "en": "Which material do we replace in this packet?",
    "source": "authored-coastalDeliveries-model-v1:cdWhatReplace",
    "review": "pending-native-review"
  },
  "cdReplaceCord": {
    "ar": "نَسْتَبْدِلُ الرِّبَاطَ فَقَطْ، وَنَحْفَظُ الرِّبَاطَ الَّذِي انْزَلَقَ.",
    "en": "We replace only the binding and retain the binding that slipped.",
    "source": "authored-coastalDeliveries-model-v1:cdReplaceCord",
    "review": "pending-native-review"
  },
  "cdReplaceWrapper": {
    "ar": "نَسْتَبْدِلُ الْغِلَافَ فَقَطْ، وَنَحْفَظُ الْغِلَافَ الَّذِي ابْتَلَّ.",
    "en": "We replace only the wrapper and retain the wrapper that became wet.",
    "source": "authored-coastalDeliveries-model-v1:cdReplaceWrapper",
    "review": "pending-native-review"
  },
  "cdWhatLabel": {
    "ar": "أَيُّ وِجْهَةٍ يَحْمِلُهَا الْمُلْصَقُ الْجَدِيدُ؟",
    "en": "Which destination does the new packet sticker carry?",
    "source": "authored-coastalDeliveries-model-v1:cdWhatLabel",
    "review": "pending-native-review"
  },
  "cdLabelHome": {
    "ar": "يَحْمِلُ الْمُلْصَقُ الْجَدِيدُ وِجْهَةَ بَيْتِ الْعَامِلِ.",
    "en": "The new sticker carries the dockworker’s home destination.",
    "source": "authored-coastalDeliveries-model-v1:cdLabelHome",
    "review": "pending-native-review"
  },
  "cdLabelQuay": {
    "ar": "يَحْمِلُ الْمُلْصَقُ الْجَدِيدُ وِجْهَةَ مَكْتَبِ الِاسْتِلَامِ عِنْدَ الرَّصِيفِ.",
    "en": "The new sticker carries the quay receiving desk destination.",
    "source": "authored-coastalDeliveries-model-v1:cdLabelQuay",
    "review": "pending-native-review"
  },
  "cdWhereEnded": {
    "ar": "أَيْنَ وَصَلَتِ الرِّزْمَةُ بَعْدَ هَذَا الْعَمَلِ؟",
    "en": "Where did the packet arrive after this work?",
    "source": "authored-coastalDeliveries-model-v1:cdWhereEnded",
    "review": "pending-native-review"
  },
  "cdReachedHome": {
    "ar": "وَصَلَتِ الرِّزْمَةُ إِلَى بَيْتِ الْعَامِلِ وَوُضِعَتْ عَلَى مَنْضَدَةِ الِاسْتِلَامِ.",
    "en": "The packet reached the dockworker’s home and was placed on the receiving table.",
    "source": "authored-coastalDeliveries-model-v1:cdReachedHome",
    "review": "pending-native-review"
  },
  "cdReachedQuay": {
    "ar": "وَصَلَتِ الرِّزْمَةُ إِلَى الرَّصِيفِ وَوُضِعَتْ عَلَى مَنْضَدَةِ الِاسْتِلَامِ.",
    "en": "The packet reached the quay and was placed on the receiving table.",
    "source": "authored-coastalDeliveries-model-v1:cdReachedQuay",
    "review": "pending-native-review"
  },
  "cdOnlyIntended": {
    "ar": "نَوَيْنَا تَسْلِيمَ الرِّزْمَةِ، وَلَمْ نَضَعْهَا عَلَى مَنْضَدَةِ الِاسْتِلَامِ.",
    "en": "We intended to deliver the packet but did not put it on the receiving table.",
    "source": "authored-coastalDeliveries-model-v1:cdOnlyIntended",
    "review": "pending-native-review"
  },
  "cdRouteOrder": {
    "ar": "مَاذَا حَدَثَ قَبْلَ التَّسْلِيمِ النِّهَائِيِّ؟",
    "en": "What happened before the final delivery?",
    "source": "authored-coastalDeliveries-model-v1:cdRouteOrder",
    "review": "pending-native-review"
  },
  "cdRelayBeforeDelivery": {
    "ar": "فَحَصْنَا الرِّزْمَةَ وَأَصْلَحْنَاهَا وَصَحَّحْنَا وِجْهَتَهَا قَبْلَ التَّسْلِيمِ.",
    "en": "We inspected and repaired the packet and corrected its destination before delivery.",
    "source": "authored-coastalDeliveries-model-v1:cdRelayBeforeDelivery",
    "review": "pending-native-review"
  },
  "cdDeliveryBeforeRelay": {
    "ar": "سَلَّمْنَا الرِّزْمَةَ قَبْلَ الْفَحْصِ وَالتَّصْحِيحِ.",
    "en": "We delivered the packet before inspection and correction.",
    "source": "authored-coastalDeliveries-model-v1:cdDeliveryBeforeRelay",
    "review": "pending-native-review"
  },
  "cdCordReplaced": {
    "ar": "اسْتَعْمَلْنَا الرِّبَاطَ الِاحْتِيَاطِيَّ، وَبَقِيَ غِلَافٌ احْتِيَاطِيٌّ.",
    "en": "We used the spare binding, and a spare wrapper remained.",
    "source": "authored-coastalDeliveries-model-v1:cdCordReplaced",
    "review": "pending-native-review"
  },
  "cdWrapperReplaced": {
    "ar": "اسْتَعْمَلْنَا الْغِلَافَ الِاحْتِيَاطِيَّ، وَبَقِيَ رِبَاطٌ احْتِيَاطِيٌّ.",
    "en": "We used the spare wrapper, and a spare binding remained.",
    "source": "authored-coastalDeliveries-model-v1:cdWrapperReplaced",
    "review": "pending-native-review"
  },
  "cdWhatNext": {
    "ar": "مَاذَا نَسْأَلُ قَبْلَ تَوْصِيلٍ آخَرَ؟",
    "en": "What do we ask before another delivery?",
    "source": "authored-coastalDeliveries-model-v1:cdWhatNext",
    "review": "pending-native-review"
  },
  "cdAskDestination": {
    "ar": "نَسْأَلُ عَنِ الْوِجْهَةِ وَالْمُحْتَوَى قَبْلَ حَمْلِ الرِّزْمَةِ.",
    "en": "We ask about the destination and contents before carrying the packet.",
    "source": "authored-coastalDeliveries-model-v1:cdAskDestination",
    "review": "pending-native-review"
  },
  "cdAssumeDestination": {
    "ar": "نَفْتَرِضُ أَنَّ الْوِجْهَةَ لَمْ تَتَغَيَّرْ.",
    "en": "We assume that the destination has not changed.",
    "source": "authored-coastalDeliveries-model-v1:cdAssumeDestination",
    "review": "pending-native-review"
  },
  "cdReport": {
    "ar": "أَخْبِرْنِي أَيْنَ ذَهَبَتِ الرِّزْمَةُ وَمَاذَا حَدَثَ فِي الطَّرِيقِ.",
    "en": "Tell me where the packet went and what happened on the way.",
    "source": "authored-coastalDeliveries-model-v1:cdReport",
    "review": "pending-native-review"
  },
  "cdCordReport": {
    "ar": "كَانَتِ الْوِجْهَةُ الرَّصِيفَ. انْزَلَقَ الرِّبَاطُ، فَاسْتَبْدَلْنَاهُ. ثُمَّ وَصَلَتِ الرِّزْمَةُ إِلَى بَيْتِ الْعَامِلِ.",
    "en": "The destination was the quay. The binding slipped, so we replaced it. Then the packet reached the dockworker’s home.",
    "source": "authored-coastalDeliveries-model-v1:cdCordReport",
    "review": "pending-native-review"
  },
  "cdWrapperReport": {
    "ar": "كَانَتِ الْوِجْهَةُ بَيْتَ الْعَامِلِ. ابْتَلَّ الْغِلَافُ، فَاسْتَبْدَلْنَاهُ. ثُمَّ وَصَلَتِ الرِّزْمَةُ إِلَى الرَّصِيفِ.",
    "en": "The destination was the dockworker’s home. The wrapper became wet, so we replaced it. Then the packet reached the quay.",
    "source": "authored-coastalDeliveries-model-v1:cdWrapperReport",
    "review": "pending-native-review"
  },
  "cdWhatVoyage": {
    "ar": "هَلْ أَبْحَرَتْ سَفِينَةٌ فِي هَذَا التَّوْصِيلِ؟",
    "en": "Did a ship sail during this delivery?",
    "source": "authored-coastalDeliveries-model-v1:cdWhatVoyage",
    "review": "pending-native-review"
  },
  "cdNoVoyage": {
    "ar": "لَمْ تُبْحِرْ سَفِينَةٌ؛ حَمَلْنَا الرِّزْمَةَ بَيْنَ الْأَمَاكِنِ عَلَى الْيَابِسَةِ.",
    "en": "No ship sailed; we carried the packet between places on dry land.",
    "source": "authored-coastalDeliveries-model-v1:cdNoVoyage",
    "review": "pending-native-review"
  },
  "cdInventVoyage": {
    "ar": "أَبْحَرَتْ سَفِينَةٌ بِالرِّزْمَةِ.",
    "en": "A ship sailed with the packet.",
    "source": "authored-coastalDeliveries-model-v1:cdInventVoyage",
    "review": "pending-native-review"
  }
};
export const COASTAL_DELIVERIES_LINES={...authored,...Object.fromEntries(['caRepeatMale','caRepeatFemale','mhUnderstood'].map(id=>[id,COASTAL_TRAVEL_LINES[id]]))};
export const coastalDeliveriesLine=id=>COASTAL_DELIVERIES_LINES[id]||null;
