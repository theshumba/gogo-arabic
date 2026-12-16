// Each reply arranges a different kind of return visit. A work connection
// introduces a person on this lane. A family connection crosses the town.
const responses = {
  Baker: [
    [
      'Who shares your early shift?',
      'My neighbour is often the only one up when the first tray comes out. Let me introduce you.',
      'I kept the corner piece for our visitor. There is some left for you too.',
    ],
    [
      'Does anyone else in your family bake?',
      'Our family can argue for an hour about the right shape for a roll. Come back and meet one of us.',
      'We have agreed on a shape at last. Round for breakfast, long for lunch.',
    ],
  ],
  Weaver: [
    [
      'Could a neighbour help with a pattern?',
      'The person I ask first walks past my door. A visitor notices things I miss at the loom.',
      'We tried looking at the rug from the doorway. I had missed a whole row of leaves.',
    ],
    [
      'Do you share patterns at home?',
      'Every household in our family keeps a different border. I know who has one to show you.',
      'My relative brought a sample with a little corner in the same colours as mine.',
    ],
  ],
  Courier: [
    [
      'Who knows these streets as well as you?',
      'One of my neighbours can draw this lane in a single line. We should ask for a copy.',
      'Here is our lane on a scrap of paper. Look for two dots where we met.',
    ],
    [
      'Does your family keep your letters?',
      'One relative keeps even the little slips I tuck inside parcels. I’ll make an introduction.',
      'I saw a slip in my own handwriting this morning. It said I would be back before dark.',
    ],
  ],
  Gardener: [
    [
      'Who stops to admire the garden?',
      'One neighbour can tell the time by the shade beside our door. You two should talk.',
      'We checked the time without looking at the clock. We were only ten minutes out.',
    ],
    [
      'Does your family share the harvest?',
      'My family bring a basket and take home whichever herbs they can name. Meet my best customer.',
      'We brought herbs to the table today. Someone remembered all the names before I even sat down.',
    ],
  ],
  Bookbinder: [
    [
      'Who reads the finished books first?',
      'A neighbour reads the last line to make sure I have included the ending. Shall we ask together?',
      'We found a book with a question on the last line. That was almost an hour ago.',
    ],
    [
      'What does your family like to read?',
      'A relative asks for books small enough to slip in a pocket. I’ll ask for a recommendation.',
      'Our guest brought a book of walks. The shortest one begins at this very table.',
    ],
  ],
  Potter: [
    [
      'Who tries your new cups?',
      'Someone on this lane can tell how a handle feels before the tea is even poured. I’ll ask them over.',
      'Our guest chose the smallest cup. I had been so proud of the big one!',
    ],
    [
      'Which pieces stay in the family?',
      'I know a relative who keeps every crooked bowl I make. I’ll see if they can join us.',
      'A bowl came back to me today, filled with figs. It still leans a little to the left.',
    ],
  ],
  Beekeeper: [
    [
      'Who notices the first flowers?',
      'A neighbour always beats me to the first blossom. We could look through our notes together.',
      'We compared the dates. My notes begin exactly one day after our guest’s notes.',
    ],
    [
      'Is there a family favourite?',
      'My family each have a favourite jar. There is somebody I want you to meet who keeps the lids.',
      'Our visitor has made a little display of lids in every shade of gold.',
    ],
  ],
  Carpenter: [
    [
      'Who tries the new benches?',
      'One neighbour sits on every one and tells me whether there is room for a friend. I’ll invite them.',
      'We sat down with a bag between us. There is definitely room for one more.',
    ],
    [
      'What have you built for your family?',
      'One little stool has been round the whole family. I know who has it this week. Come back for an introduction.',
      'The little stool has gained a cushion. I think it may be time for a second stool.',
    ],
  ],
  'Tea seller': [
    [
      'Who stays after the last cup?',
      'One neighbour helps stack cups and tells me everything I missed outside. You should meet.',
      'Today we finished stacking before the conversation ended. We had to get the cups out again.',
    ],
    [
      'Do you serve tea at family gatherings?',
      'One relative insists I sit down and enjoy a cup. Come back and we’ll have one together.',
      'Somebody else made the tea today. I had quite forgotten what a treat that is.',
    ],
  ],
  Dyer: [
    [
      'Who helps you name the shades?',
      'A neighbour has a name for every shade of blue between the sky and the sea. I’ll invite them.',
      'We invented a new blue today. Our guest named it after a shadow on the fountain.',
    ],
    [
      'What colour would your family choose?',
      'I have a relative with strong opinions on this subject. I’ll invite them and you can ask.',
      'Our guest brought a strip of green and asked for my favourite blue. We put them side by side.',
    ],
  ],
};
export const replies = (p) => responses[p.job];
