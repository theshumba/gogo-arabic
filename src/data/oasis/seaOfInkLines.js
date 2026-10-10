// Original fully vowelled fictional fusha models, not quotations. Qualified/native review pending.
const rows = {
  siTakeSheets: [
    'خُذْ وَرَقَتَيْنِ مِنَ الْوَرَقِ الْمَوْجُودِ.',
    'Take two sheets from the existing paper stock.',
  ],
  siLiftWet: [
    'اِرْفَعِ الْوَرَقَتَيْنِ، فَالْحِبْرُ لَمْ يَجِفَّ بَعْدُ.',
    'Lift the two sheets, because the ink has not dried yet.',
  ],
  siDryWait: [
    'اِنْتَظِرْ حَتَّى يَجِفَّ الْحِبْرُ عَلَى هَذَا الْحَامِلِ.',
    'Wait until the ink dries on this support.',
  ],
  siLiftDry: [
    'اِرْفَعِ الْوَرَقَتَيْنِ الْجَافَّتَيْنِ مِنَ الْحَامِلِ.',
    'Lift the two dry sheets from the support.',
  ],
  siPlaceCopy: [
    'ضَعِ الْكُرَّاسَةَ الْمُكْتَمِلَةَ عَلَى حَامِلِ الطَّبْعَةِ.',
    'Put the completed booklet on the edition stand.',
  ],
  siInvitation: ['مَاذَا سَنَصْنَعُ لِلْقُرَّاءِ؟', 'What will we make for the readers?'],
  siThreeBooklets: [
    'سَنَصْنَعُ ثَلَاثَ كُرَّاسَاتٍ بِتَعْلِيمَاتٍ وَاضِحَةٍ.',
    'We will make three booklets with clear instructions.',
  ],
  siEndlessCopies: [
    'سَنَصْنَعُ نُسَخًا بِلَا عَدَدٍ.',
    'We will make copies without a fixed number.',
  ],
  siOriginalQuestion: [
    'مَاذَا نَفْعَلُ بِالْمُسْوَدَّةِ الْأُولَى؟',
    'What do we do with the first draft?',
  ],
  siKeepDraft: [
    'نَحْفَظُ الْمُسْوَدَّةَ، وَنَفْحَصُ التَّعْلِيمَاتِ.',
    'We keep the draft and check the instructions.',
  ],
  siEraseDraft: ['نَمْحُو الْمُسْوَدَّةَ قَبْلَ الْفَحْصِ.', 'We erase the draft before checking.'],
  siWorkshopFirst: [
    'اُدْخُلِ الْوَرْشَةَ أَوَّلًا، ثُمَّ زُرْ جَزِيرَةَ الْقِرَاءَةِ.',
    'Enter the workshop first, then visit the reading islet.',
  ],
  siIsletFirst: [
    'زُرْ جَزِيرَةَ الْقِرَاءَةِ أَوَّلًا، ثُمَّ اُدْخُلِ الْوَرْشَةَ.',
    'Visit the reading islet first, then enter the workshop.',
  ],
  siWitnessQuestion: ['مَاذَا قَرَأْتَ عَلَى اللَّافِتَةِ؟', 'What did you read on the sign?'],
  siObservedWorkshop: [
    'قَرَأْتُ أَنَّ الْوَرْشَةَ قَبْلَ جَزِيرَةِ الْقِرَاءَةِ.',
    'I read that the workshop comes before the reading islet.',
  ],
  siObservedIslet: [
    'قَرَأْتُ أَنَّ جَزِيرَةَ الْقِرَاءَةِ قَبْلَ الْوَرْشَةِ.',
    'I read that the reading islet comes before the workshop.',
  ],
  siClarifyQuestion: [
    'هَلْ تَقْصِدُ التَّرْتِيبَ عَلَى اللَّافِتَةِ؟',
    'Do you mean the order on the sign?',
  ],
  siClarifyYes: [
    'نَعَمْ، أَقْصِدُ التَّرْتِيبَ الَّذِي قَرَأْتُهُ.',
    'Yes, I mean the order that I read.',
  ],
  siInventOrder: ['أَقْصِدُ تَرْتِيبًا لَمْ أَقْرَأْهُ.', 'I mean an order that I did not read.'],
  siRepeatQuestion: [
    'هَلْ تَسْتَطِيعُ أَنْ تَطْلُبَ إِعَادَةَ التَّعْلِيمَاتِ؟',
    'Can you ask for the instructions to be repeated?',
  ],
  siRepeat: [
    'أَعِدِ التَّعْلِيمَاتِ بِبُطْءٍ، مِنْ فَضْلِكَ.',
    'Repeat the instructions slowly, please.',
  ],
  siNoRepeat: [
    'لَا أُرِيدُ إِعَادَةَ التَّعْلِيمَاتِ.',
    'I do not want the instructions repeated.',
  ],
  siProofQuestion: ['هَلْ تُوَافِقُ عَلَى هَذَا التَّصْحِيحِ؟', 'Do you agree to this correction?'],
  siAcknowledge: [
    'أُوَافِقُ، فَهَذَا التَّصْحِيحُ يُوَافِقُ اللَّافِتَةَ.',
    'I agree, because this correction matches the sign.',
  ],
  siUnwitnessedProof: [
    'أُوَافِقُ عَلَى تَصْحِيحٍ لَمْ أَفْحَصْهُ.',
    'I agree to a correction that I have not checked.',
  ],
  siDraftProofQuestion: [
    'هَلِ الْمُسْوَدَّةُ هِيَ النُّسْخَةُ النِّهَائِيَّةُ؟',
    'Is the draft the final copy?',
  ],
  siSeparateVersions: [
    'لَا، الْمُسْوَدَّةُ وَالتَّصْحِيحُ وَالطَّبْعَةُ أَشْيَاءُ مُخْتَلِفَةٌ.',
    'No, the draft, correction and edition are different things.',
  ],
  siMergeVersions: [
    'نَعَمْ، لَا فَرْقَ بَيْنَ الْمُسْوَدَّةِ وَالطَّبْعَةِ.',
    'Yes, there is no difference between draft and edition.',
  ],
  siCopyInstruction: [
    'اُنْسَخِ التَّعْلِيمَاتِ الْمُصَحَّحَةَ عَلَى الْوَرَقَتَيْنِ.',
    'Copy the corrected instructions onto the two sheets.',
  ],
  siDryInstruction: [
    'ضَعِ الْوَرَقَتَيْنِ عَلَى حَامِلِ التَّجْفِيفِ.',
    'Put the two sheets on the drying support.',
  ],
  siBindInstruction: [
    'اِرْبِطِ الْوَرَقَتَيْنِ الْجَافَّتَيْنِ بِخَيْطٍ وَاحِدٍ.',
    'Bind the two dry sheets with one cord.',
  ],
  siOutcomeQuestion: [
    'مَاذَا صَنَعْتَ، وَمَا الَّذِي حَفِظْتَهُ؟',
    'What did you make, and what did you keep?',
  ],
  siOutcome: [
    'صَنَعْتُ ثَلَاثَ كُرَّاسَاتٍ، وَحَفِظْتُ الْمُسْوَدَّةَ وَالتَّصْحِيحَ.',
    'I made three booklets and kept the draft and correction.',
  ],
  siFalseOutcome: [
    'صَنَعْتُ أَرْبَعَ كُرَّاسَاتٍ، وَمَحَوْتُ الْمُسْوَدَّةَ.',
    'I made four booklets and erased the draft.',
  ],
  siNextQuestion: [
    'كَيْفَ يَسْتَخْدِمُ الْقَارِئُ هَذِهِ الطَّبْعَةَ؟',
    'How does the reader use this edition?',
  ],
  siNext: [
    'يَقْرَأُ التَّعْلِيمَاتِ، وَيَسْأَلُ إِذَا لَمْ يَفْهَمْ.',
    'The reader reads the instructions and asks if they do not understand.',
  ],
  siCertificate: [
    'هَذِهِ الطَّبْعَةُ تُثْبِتُ أَنَّهُ يَتَكَلَّمُ بِطَلَاقَةٍ.',
    'This edition proves that the reader speaks fluently.',
  ],
  siDraftReading: [
    'هَذِهِ مُسْوَدَّةٌ أُولَى، وَهِيَ مَحْفُوظَةٌ لِلْمُقَارَنَةِ.',
    'This is a first draft, kept for comparison.',
  ],
  siProofReading: [
    'هَذَا تَصْحِيحٌ أُقِرَّ بَعْدَ قِرَاءَةِ اللَّافِتَةِ.',
    'This is a correction acknowledged after reading the sign.',
  ],
  siDryReading: [
    'لَا نَرْبِطُ الْوَرَقَ حَتَّى يَجِفَّ.',
    'We do not bind the paper until it dries.',
  ],
  siEditionReading: [
    'هَذِهِ ثَلَاثُ كُرَّاسَاتٍ مِنْ طَبْعَةٍ وَاحِدَةٍ.',
    'These are three booklets from one edition.',
  ],
  siReadingWrong: [
    'هَذَا وَرَقٌ جَافٌّ لَمْ نَسْتَخْدِمْهُ.',
    'This is dry paper that we have not used.',
  ],
  siReturnNadia: [
    'مَا زِلْنَا نَحْفَظُ الْمُسْوَدَّةَ الْأُولَى.',
    'We still keep the first draft.',
  ],
  siReturnMazin: [
    'اِسْتَخْدَمْنَا سِتَّ وَرَقَاتٍ لِثَلَاثِ كُرَّاسَاتٍ.',
    'We used six sheets for three booklets.',
  ],
  siReturnLina: ['اللَّافِتَةُ وَالتَّصْحِيحُ مُتَّفِقَانِ.', 'The sign and the correction agree.'],
  siReturnSalim: ['جَفَّ الْوَرَقُ قَبْلَ الرَّبْطِ.', 'The paper dried before binding.'],
  siReturnHuda: ['لِكُلِّ كُرَّاسَةٍ خَيْطٌ وَاحِدٌ.', 'Each booklet has one cord.'],
  siReturnRana: ['أَسْتَطِيعُ أَنْ أَقْرَأَ وَأَنْ أَسْأَلَ.', 'I can read and ask questions.'],
  siRest: [
    'سَأَسْتَرِيحُ قَلِيلًا، ثُمَّ أَعُودُ إِلَى الْقِرَاءَةِ.',
    'I will rest a little, then return to reading.',
  ],
  siDiscovery: [
    'هَذِهِ الْعَلَامَةُ تُفَرِّقُ بَيْنَ الْمُسْوَدَّةِ وَالطَّبْعَةِ.',
    'This mark distinguishes the draft from the edition.',
  ],
  siDiscoveryWrong: [
    'هَذِهِ الْعَلَامَةُ تَعُدُّ الْأَوْرَاقَ الْجَافَّةَ.',
    'This mark counts the dry sheets.',
  ],
  siPartner: ['سَأَقْرَأُ مَعَ قَارِئٍ آخَرَ.', 'I will read with another reader.'],
  siCompare: [
    'سَأُقَارِنُ التَّعْلِيمَاتِ مَرَّةً أُخْرَى.',
    'I will compare the instructions again.',
  ],
};
export const SEA_OF_INK_LINES = Object.fromEntries(
  Object.entries(rows).map(([id, [ar, en]]) => [
    id,
    {
      ar,
      en,
      source: 'authored-seaOfInk-fiction-v1:' + id,
      review: 'pending-qualified-native-review',
    },
  ])
);
export const seaOfInkLine = (id) => SEA_OF_INK_LINES[id] || null;
export const seaOfInkRoute = (variant) =>
  variant === 'workshop-first' ? 'siWorkshopFirst' : 'siIsletFirst';
export const seaOfInkOriginal = (variant) =>
  variant === 'workshop-first' ? 'siIsletFirst' : 'siWorkshopFirst';
export const seaOfInkObservation = (variant) =>
  variant === 'workshop-first' ? 'siObservedWorkshop' : 'siObservedIslet';
