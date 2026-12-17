// These are observations for the game, not wildlife handling advice.
// First and second observation, a witness statement, a public stop and
// the home of the returning animal. Signs always stay off the crossing.
function watch(title, brief, signs, testimony, answer, stop, filed, after, later) {
  return { title, brief, signs, testimony, answer, stop, filed, after, later };
}
export const notes = {
  duck: watch(
    'The smaller footprints',
    'A line of ducklings has gone across the path. The keeper asks where to put the new boardwalk.',
    [
      [
        0,
        'اُنْظُرْ إِلَى التُّرَابِ تَحْتَ النَّخْلَةِ.',
        'Look at the soil under the palm.',
        'There are large webbed prints up against the trunk.',
      ],
      [
        4,
        'تَابِعِ الْأَثَرَ إِلَى الْمِصْبَاحِ فِي الصَّفِّ الثَّانِي.',
        'Follow the track to the lamp in the second row.',
        'The little prints stop under the brass lamp.',
      ],
    ],
    [
      ['رَأَيْتُ آثَارًا صَغِيرَةً عِنْدَ الْقَارِبِ.', 'I saw little prints beside the boat.'],
      ['رَأَيْتُ آثَارًا صَغِيرَةً تَحْتَ الْمِصْبَاحِ.', 'I saw little prints under the lamp.'],
      ['رَأَيْتُ آثَارًا كَبِيرَةً فَقَطْ.', 'I saw only large prints.'],
    ],
    1,
    [2, 'لِيَمُرَّ النَّاسُ مِنْ تَحْتِ الْقَوْسِ.', 'Let people pass under the arch.'],
    'The keeper lets the family stay together. The class needs a route outside the nesting ground.',
    'One duck stays under the palm as a trail of wet marks appears in the dust.',
    'The class takes its shoes off at the arch. From here the children can count six little wakes without going down to the water.'
  ),
  frog: watch(
    'An empty box',
    'The ranger has a report of illegal collection. Look through the screen from the safe bank. Only the patrol approaches the box.',
    [
      [
        2,
        'اُرْقُبِ الْمَاءَ عِنْدَ دَرَجِ الْقَوْسِ.',
        'Watch the water by the steps of the arch.',
        'A frog has surfaced at the lower step. A box stands above it.',
      ],
      [
        1,
        'اِبْحَثْ عَنْ قَارِبٍ ذِي شِرَاعٍ أَبْيَضَ بَيْنَ النَّخْلَةِ وَالْقَوْسِ.',
        'Find a boat with a white sail between the palm and the arch.',
        'The boat is tied up. A second box lies open on the seat. Nobody is in sight.',
      ],
    ],
    [
      ['لَا شَيْءَ فِي الْقَارِبِ.', 'There is nothing in the boat.'],
      ['رَأَيْتُ صَيَّادًا يَحْمِلُ الصُّنْدُوقَ.', 'I saw a hunter carrying the box.'],
      ['رَأَيْتُ صُنْدُوقَيْنِ وَلَمْ أَرَ أَحَدًا.', 'I saw two boxes and did not see anyone.'],
    ],
    2,
    [
      0,
      'يَبْدَأُ الْمَمَرُّ الْجَدِيدُ عِنْدَ النَّخْلَةِ.',
      'The new walkway starts at the palm.',
    ],
    'Report lodged with the patrol. The boxes are removed and the keeper records what was found. Nobody is accused on a guess.',
    'A small green back breaks the surface again at the arch.',
    'There is a little notch beside the bottom step now. The keeper sets a level mark in the stone each time the water rises.'
  ),
  horse: watch(
    'A loose shoe',
    'A mare is reluctant to leave the water. The stable has closed the lane until a farrier can come. Observe from the rail.',
    [
      [
        0,
        'اِبْدَأْ مِنَ الْعَيْنِ الَّتِي تَفِيضُ بِالْمَاءِ.',
        'Start at the spring that overflows with water.',
        'Three sharp horseshoe marks at the spring. The fourth mark is a plain crescent.',
      ],
      [
        5,
        'اُنْظُرْ تَحْتَ الْمِصْبَاحِ الَّذِي أَمَامَ الْقَارِبِ.',
        'Look under the lamp in front of the boat.',
        'A loose iron shoe is lying in the light.',
      ],
    ],
    [
      ['رَأَيْتُ حَدْوَةً وَاحِدَةً تَحْتَ الْمِصْبَاحِ.', 'I saw one horseshoe under the lamp.'],
      ['وَجَدْتُ أَرْبَعَ حَدَوَاتٍ عِنْدَ الْعَيْنِ.', 'I found four horseshoes at the spring.'],
      ['رَأَيْتُ الْفَرَسَ تَرْكُضُ فِي السُّوقِ.', 'I saw the mare running in the market.'],
    ],
    0,
    [
      4,
      'يَنْتَظِرُ الْحَدَّادُ تَحْتَ الْقَوْسِ. أَوْصِلِ الْمَمَرَّ إِلَيْهِ.',
      'The farrier is waiting under the arch. Take the walkway to him.',
    ],
    'The stable sends a groom. The farrier asks that riders keep away from the spring until he has checked the shoe.',
    'The mare takes a drink. Her keeper walks her back at a gentle pace.',
    'The little crescent has gone. Four complete marks curve around the spring now, and a spare shoe hangs inside the stable.'
  ),
  swan: watch(
    'The ribbon in the branches',
    'Someone has tried to take a swan from the pier. The keeper has already called the patrol. Record only what can be seen.',
    [
      [
        1,
        'اُنْظُرْ إِلَى أَغْصَانِ التِّينَةِ فِي وَسَطِ الصَّفِّ الْأَوَّلِ.',
        'Look at the branches of the fig tree in the middle of the first row.',
        'A white feather is caught on a low branch. A length of red ribbon hangs beside it.',
      ],
      [
        2,
        'تَحَوَّلْ بِبَصَرِكَ إِلَى الْقَارِبِ عَنْ يَمِينِهَا.',
        'Look across to the boat on its right.',
        'A second length of red ribbon hangs over the side. A ferryman is ringing his bell, well away from the boat.',
      ],
    ],
    [
      ['رَأَيْتُ رِيشَةً سَوْدَاءَ فِي الْقَارِبِ.', 'I saw a black feather in the boat.'],
      ['رَأَيْتُ شَرِيطًا أَحْمَرَ فِي مَوْضِعَيْنِ.', 'I saw red ribbon in two places.'],
      ['عَرَفْتُ مَنْ رَبَطَ الشَّرِيطَ.', 'I recognised the person who tied the ribbon.'],
    ],
    1,
    [
      0,
      'مُرَّ بِالْعَيْنِ لِتَزْوِيدِ الزُّوَّارِ بِالْمَاءِ.',
      'Pass the spring to supply visitors with water.',
    ],
    'The patrol checks the boat and the branch separately. A ranger stays at the pier. The ferryman is asked about the bell as a witness.',
    'A long white neck rises beside the fig tree. The boat stays empty.',
    'The ferryman ties a different ribbon to the safe route, a strip of blue so wide that the children use it as a wind flag.'
  ),
  camel: watch(
    'The thirsty caravan',
    'The last camel has stopped on the way back from the shallows. The herder wants to know whether the delivery arrived.',
    [
      [
        4,
        'تَأَمَّلِ الْحَوْضَ عِنْدَ الْعَيْنِ أَسْفَلَ النَّخْلَةِ.',
        'Examine the basin at the spring below the palm.',
        'The spring is running. The trough beside it is still empty.',
      ],
      [
        3,
        'اُنْظُرْ إِلَى مَا فِي الْقَارِبِ إِلَى يَسَارِ الْعَيْنِ.',
        'Look in the boat to the left of the spring.',
        'Both water skins are still in the boat. Neither has been carried up to the yard.',
      ],
    ],
    [
      [
        'جَفَّتِ الْعَيْنُ قَبْلَ وُصُولِ الْقَافِلَةِ.',
        'The spring dried up before the caravan arrived.',
      ],
      ['رَأَيْتُ الْحَوْضَ مَمْلُوءًا.', 'I saw the trough full.'],
      ['الْمَاءُ يَجْرِي وَالْحَوْضُ فَارِغٌ.', 'Water is running and the trough is empty.'],
    ],
    2,
    [
      5,
      'يَنْتَهِي الطَّرِيقُ عِنْدَ الْقَوْسِ قُرْبَ السُّوقِ.',
      'The path ends at the arch near the market.',
    ],
    'The herder takes water to the yard. The camel rests while two helpers bring the load back by hand.',
    'After a long drink the camel settles beside the water.',
    'This time the first skin has gone up to the trough before the bells of the caravan have reached the hill.'
  ),
  vulture: watch(
    'Two shadows on the ridge',
    'The watch has reported bird trapping above the shallows. The safest place to help is behind the ranger’s screen.',
    [
      [
        2,
        'رَاقِبْ أَعْلَى التِّينَةِ عَنْ يَمِينِ النَّخْلَةِ.',
        'Watch the top of the fig tree to the right of the palm.',
        'A large bird is resting above the fruit. Its shadow falls on the ground.',
      ],
      [
        0,
        'تَفَقَّدِ الْمِصْبَاحَ فِي الطَّرَفِ الْآخَرِ مِنَ الصَّفِّ.',
        'Check the lamp at the other end of the row.',
        'A second shadow stretches below the lamp. It comes from a folded cloth that flaps in the breeze.',
      ],
    ],
    [
      ['رَأَيْتُ طَائِرًا وَاحِدًا وَظِلَّيْنِ.', 'I saw one bird and two shadows.'],
      ['رَأَيْتُ طَائِرَيْنِ عَلَى التِّينَةِ.', 'I saw two birds in the fig tree.'],
      ['رَأَيْتُ شَخْصًا يَصِيدُ طَائِرًا.', 'I saw a person catching a bird.'],
    ],
    0,
    [4, 'خُذِ الطَّرِيقَ الَّذِي يَمُرُّ بِالْعَيْنِ.', 'Take the route that passes the spring.'],
    'The team takes charge of the report. The observer’s count is one. The cloth and the bird both have space while the ranger inspects the ridge.',
    'A vulture settles by the tree. The path below is quiet.',
    'A little girl watches the same shadow from below. When the cloth falls still she can tell which of the two is moving.'
  ),
  goose: watch(
    'The call across the water',
    'A goose keeps calling from the far bank. The keeper wants to know which way the younger birds went.',
    [
      [
        0,
        'اِبْدَأْ بِالْقَارِبِ وَانْظُرْ إِلَى مَا خَلْفَهُ.',
        'Start at the boat and look behind it.',
        'A low call comes from the stern. The boat is still tied to the ring.',
      ],
      [
        4,
        'اُنْظُرْ عِنْدَ أَصْلِ النَّخْلَةِ تَحْتَ الْقَوْسِ فِي الصُّورَةِ.',
        'Look at the foot of the palm below the arch in the picture.',
        'Two higher calls answer from the palm. A third sound comes from a squeaky ferry hinge.',
      ],
    ],
    [
      [
        'تَحَرَّكَ الْقَارِبُ قَبْلَ أَنْ أَسْمَعَ شَيْئًا.',
        'The boat moved before I heard anything.',
      ],
      [
        'سَمِعْتُ صَوْتَيْنِ عِنْدَ النَّخْلَةِ بَعْدَ النِّدَاءِ.',
        'I heard two calls by the palm after the first call.',
      ],
      ['لَمْ أَسْمَعْ إِلَّا صَوْتَ الْبَابِ.', 'All I heard was the gate.'],
    ],
    1,
    [
      5,
      'أَنْهِ الْمَمَرَّ عِنْدَ الْمِصْبَاحِ، فَقَدِ اقْتَرَبَ اللَّيْلُ.',
      'End the crossing at the lamp. Night is close.',
    ],
    'The keeper holds the ferry. A gate between the two banks is kept open for the family.',
    'A goose appears by the boat. The two higher voices fall quiet at once.',
    'Someone puts a drop of oil on the hinge. Next time the keeper has no trouble counting the two replies.'
  ),
  mouse: watch(
    'The hole behind the step',
    'A bag has split near the path. The cook wants the grain swept up. The keeper wants to leave the little bank intact.',
    [
      [
        2,
        'فِي الصَّفِّ الْأَوَّلِ عَيْنٌ. تَأَمَّلْ حَافَتَهَا.',
        'There is a spring in the first row. Look at its edge.',
        'A tiny mouse has left prints in a dusting of flour. The prints lead away from the water.',
      ],
      [
        1,
        'تَتَبَّعِ الْآثَارَ نَحْوَ الْقَوْسِ الْمُجَاوِرِ.',
        'Follow the marks towards the neighbouring arch.',
        'The trail stops at a round hole behind the dry step. The step itself is sound.',
      ],
    ],
    [
      [
        'اِنْتَهَتِ الْآثَارُ عِنْدَ ثُقْبٍ وَرَاءَ الدَّرَجَةِ.',
        'The prints ended at a hole behind the step.',
      ],
      ['سَقَطَتِ الدَّرَجَةُ فِي الْمَاءِ.', 'The step fell in the water.'],
      ['رَأَيْتُ الْفَأْرَ يَشُقُّ الْكِيسَ.', 'I saw the mouse split the bag.'],
    ],
    0,
    [
      3,
      'اِبْدَأْ مِنَ التِّينَةِ فِي الصَّفِّ الثَّانِي.',
      'Start from the fig tree in the second row.',
    ],
    'The cook moves the bags to the store. The keeper leaves the hole and the dry step as they are. No one knows how the bag split.',
    'A small mouse comes out by the spring. The flour has been swept away.',
    'A patch from an old sail covers the hole in the bag. The hole in the bank is still there.'
  ),
  sheep: watch(
    'The quiet way down',
    'The flock has come to the stone steps. A lamb has answered a call from the other side. The shepherd needs a clear way between them.',
    [
      [
        4,
        'اِبْحَثْ عَنْ خَيْطِ صُوفٍ عَلَى غُصْنِ التِّينَةِ.',
        'Look for a thread of wool on a branch of the fig tree.',
        'A twist of white wool catches in a low branch. A ewe stands beneath it.',
      ],
      [
        2,
        'اُنْظُرْ إِلَى الْمِصْبَاحِ فِي أَعْلَى الصُّورَةِ عَنِ الْيَمِينِ.',
        'Look at the lamp on the top right of the picture.',
        'At the lamp a smaller animal calls. The shepherd recognises the lamb.',
      ],
    ],
    [
      [
        'رَأَيْتُ الْأُمَّ وَصَغِيرَهَا مَعًا تَحْتَ الشَّجَرَةِ.',
        'I saw the mother and her young together under the tree.',
      ],
      ['رَأَيْتُ الْحَمَلَ عِنْدَ الْقَارِبِ.', 'I saw the lamb by the boat.'],
      [
        'كَانَتِ النَّعْجَةُ عِنْدَ التِّينَةِ وَالْحَمَلُ عِنْدَ الْمِصْبَاحِ.',
        'The ewe was at the fig tree and the lamb at the lamp.',
      ],
    ],
    2,
    [
      0,
      'خُذِ الزُّوَّارَ إِلَى الْقَوْسِ عِنْدَ أَوَّلِ الطَّرِيقِ.',
      'Take the visitors to the arch at the start of the path.',
    ],
    'The shepherd walks down alone while the class waits at the arch. The flock has room to move again.',
    'The ewe stands still beside the tree. A small voice answers close by.',
    'The shepherd brings a tuft of wool for the class. It is the same white twist, now caught in the corner of a woven mat.'
  ),
  capybara: watch(
    'The second passenger',
    'A patrol has stopped an illegal wildlife shipment. The ranger is looking at the return register. Help distinguish what was seen from what was written.',
    [
      [
        5,
        'اِقْرَأِ الْعَدَدَ عَلَى لَوْحِ الْقَارِبِ فِي الصَّفِّ الثَّانِي.',
        'Read the number on the boat’s board in the second row.',
        'The chalk mark lists two passengers. It does not say whether they were people or animals.',
      ],
      [
        0,
        'رَاقِبِ الْبِرْكَةَ تَحْتَ الْقَوْسِ فِي أَقْصَى الْيَسَارِ.',
        'Watch the pool under the arch on the far left.',
        'Only one brown head breaks the surface. The ranger says a second passenger has not been identified.',
      ],
    ],
    [
      ['وَصَلَ حَيَوَانَانِ إِلَى الْبِرْكَةِ.', 'Two animals reached the pool.'],
      [
        'قَرَأْتُ الرَّقْمَ اثْنَيْنِ وَرَأَيْتُ رَأْسًا وَاحِدًا.',
        'I read the number two and saw one head.',
      ],
      ['كَانَ اللَّوْحُ خَالِيًا مِنَ الْأَرْقَامِ.', 'There were no numbers on the board.'],
    ],
    1,
    [
      4,
      'لِيَسْتَرِحِ الزُّوَّارُ عِنْدَ التِّينَةِ أَمَامَ الْعَيْنِ.',
      'Let visitors rest by the fig tree in front of the spring.',
    ],
    'The patrol keeps the second entry open. The field register records one animal in the care of the ranger.',
    'The capybara surfaces by the boat again. The little backwater is still.',
    'The second passenger was the boatman’s daughter. She shows the ranger the two names written on the back of the board. The patrol keeps the shipment report on file.'
  ),
  cow: watch(
    'The wrong ferry',
    'Two ferries are leaving. A keeper with a brown cow has sent a request across the water. Work out where the cattle gate needs to open.',
    [
      [
        3,
        'قِفْ بِبَصَرِكَ عِنْدَ الْقَوْسِ تَحْتَ التِّينَةِ.',
        'Rest your gaze on the arch below the fig tree.',
        'The gate at the arch is wide enough for cattle. A large blue sign hangs on it.',
      ],
      [
        1,
        'اِقْرَأِ الْعَلَامَةَ تَحْتَ الْمِصْبَاحِ بَيْنَ الشَّجَرَتَيْنِ.',
        'Read the sign under the lamp between the two trees.',
        'The sign says blue for cattle, white for foot passengers. The white boat is ready to go.',
      ],
    ],
    [
      ['الْعَلَامَةُ الزَّرْقَاءُ لِلْمَاشِيَةِ.', 'The blue sign is for cattle.'],
      ['الْعَلَامَةُ الْبَيْضَاءُ لِلْمَاشِيَةِ.', 'The white sign is for cattle.'],
      ['أَغْلَقَ الْحَارِسُ الْبَابَيْنِ.', 'The keeper closed both gates.'],
    ],
    0,
    [
      2,
      'مُرَّ بِالنَّخْلَةِ عَنْ يَمِينِ الْمِصْبَاحِ.',
      'Pass the palm on the right of the lamp.',
    ],
    'The keeper waits for the blue ferry. The captain waves the smaller boat through and gives the cattle time to board.',
    'A cow waits at the blue gate while the last passengers cross.',
    'The keeper has added a picture of a hoof to the blue board. From halfway up the bank it is easier to see than the words.'
  ),
  chicken: watch(
    'The count at the gate',
    'The keeper counted four chicks in the yard. A minute later the boatman counted three. The ferry will wait for a clear report.',
    [
      [
        2,
        'تَفَقَّدْ ظِلَّ النَّخْلَةِ فِي نِهَايَةِ الصَّفِّ الْأَوَّلِ.',
        'Check the shade of the palm at the end of the first row.',
        'Three chicks are sheltering under the palm. The hen keeps looking towards the water.',
      ],
      [
        4,
        'اُنْظُرْ إِلَى الْقَارِبِ بَيْنَ الْقَوْسِ وَالْعَيْنِ.',
        'Look at the boat between the arch and the spring.',
        'One chick is standing by the bow. The three under the palm are still visible.',
      ],
    ],
    [
      ['رَأَيْتُ ثَلَاثَةَ فِرَاخٍ فَقَطْ.', 'I saw only three chicks.'],
      ['كَانَتِ الْفِرَاخُ كُلُّهَا فِي الْقَارِبِ.', 'All the chicks were in the boat.'],
      [
        'رَأَيْتُ ثَلَاثَةً تَحْتَ النَّخْلَةِ وَوَاحِدًا عِنْدَ الْقَارِبِ.',
        'I saw three under the palm and one at the boat.',
      ],
    ],
    2,
    [
      0,
      'اِجْعَلِ التِّينَةَ أَوَّلَ مَحَطَّةٍ لِلْمُشَاةِ.',
      'Make the fig tree the first stop for people on foot.',
    ],
    'The boatman keeps the plank in place until the keeper has gathered the family. All four return together.',
    'The hen waits under the palm. The last chick toddles in just as the gate closes.',
    'The keeper has made a board with four little sliding pegs. The boatman moves across the last one and lifts the plank.'
  ),
};
