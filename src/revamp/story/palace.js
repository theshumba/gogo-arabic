import { authorNote } from '../bookshelf/packet.js';
import { letHimTell } from '../road/palace.js';
import { firstMorning, lining } from './basket.js';
import { remember } from './morning.js';
import { district, villager, worldMaster, mergeStories } from './district.js';

// The Royal Palace, the eighth world, kept from Codex's six Palace districts (palace_arrival,
// palace_chancery, palace_gallery, palace_gardens, palace_council, palace_audience), Rashida's world
// challenge and the assembled manuscript. As in Codex's story, a petition received is not a petition
// granted, a correction never erases the original, and the player presents only what was really done.
const P = (who, whoAr) => ({ who, whoAr });
const ready = (trial, payload) => ({ trial, readyAction: 'rememberCoastalPlayerIntegration', readyPayload: payload, readyFact: `${payload}Ready` });

const ARRIVAL = district({
  ...ready('palace_arrival', 'palaceArrival'), label: 'Petition court',
  teacher: { ...P('Shakir', 'شَاكِر'), place: 'palace-gate', id: 'shakir' },
  intro: ['Welcome to the palace. Anyone may bring a petition here, and every one is read.', 'Lina in the forecourt has brought two. Help them reach the right offices.'],
  introLessons: [['palaceArrivalSummary', 'Shakir taps a blank sheet: when you are done, bring me a summary.']],
  firstHint: 'Mundhir the gatekeeper will let you in.',
  steps: [
    { place: 'palace-gate', talk: 'mundhir', who: P('Mundhir', 'مُنْذِر'), hint: 'Mundhir the gatekeeper will let you in.',
      lines: ['Peace be upon you. Petitions are heard today. Come through.'],
      lessons: [['palaceArrivalGatekeeper', 'Mundhir bows at the gate: the gatekeeper.'], ['palaceArrivalReception', 'Reception is through the arch.'], ['palaceArrivalSession', 'The petition session has begun.'], ['palaceArrivalJustice', 'He points at the word carved over the arch: justice.']],
      end: ['Lina is waiting in the forecourt.'], after: 'Every petition is read. That is the rule of this gate.' },
    { place: 'palace-gate', talk: 'lina', who: P('Lina', 'لِينَا'), hint: 'Lina in the forecourt has two petitions.',
      lines: ['Two petitions, and I do not know where either one goes.'],
      lessons: [['palaceArrivalPetition', 'Lina holds up two sheets: written petitions.'], ['talab', 'Each one is a request,'], ['mawdu', 'with its own topic.'], ['maktaba', 'This one asks the library for a copy of a book.'], ['hadiqa', 'This one asks the garden for a door in the wall.']],
      ask: { en: 'Which office does each petition go to?', options: [{ label: 'The book to the library, the door to the garden', right: true }, { label: 'Both to the library' }], wrong: 'A garden door is not the library\'s business.' },
      end: ['Ruwayda keeps the petition register. She writes them in first.'], after: 'The library for the book, the garden for the door. Thank you.' },
    { place: 'petition-register', talk: 'ruwayda', who: P('Ruwayda', 'رُوَيْدَة'), hint: 'Ruwayda keeps the petition register.',
      lines: ['The register already sends both petitions to the library. That is wrong for the second one.'],
      lessons: [['palaceArrivalClerk', 'Ruwayda dips her pen: the clerk.'], ['wathiqa', 'Each petition is a document,'], ['nuskha', 'and she keeps a copy.'], ['satr', 'One line for each.'], ['palaceArrivalAmendment', 'She writes an amendment,'], ['palaceArrivalMargin', 'in the margin, beside the old line.']],
      ask: { en: 'What happens to the old line?', options: [{ label: 'It stays, with the amendment in the margin', right: true }, { label: 'Tear the page out' }], wrong: 'A register with torn pages cannot be trusted. Keep the line.' },
      end: ['Take the book petition to Saleh in the library office, and the door petition to Hiba in the garden office.'], after: 'The old line and the amendment, both in the register.' },
    { place: 'library-office', talk: 'saleh', who: P('Saleh', 'صَالِح'), hint: 'Saleh in the library office receives the book petition.',
      lines: ['A copy of a book? Received. The librarians will decide.'],
      lessons: [['jawab', 'Saleh writes a reply: an answer.'], ['dalil', 'His stamp is the evidence it was received.']],
      end: ['Received is not granted. Remember that.'], after: 'Received, not yet granted.' },
    { place: 'garden-office', talk: 'hiba', who: P('Hiba', 'هِبَة'), hint: 'Hiba in the garden office receives the door petition.',
      lines: ['A door in the garden wall. Received.'],
      lessons: [['palaceArrivalStatement', 'Hiba reads out a statement: received today.'], ['qarar', 'The decision comes later.']],
      end: ['Tell Shakir what happened, exactly.'], after: 'The gardeners will look at the wall next week.' },
  ],
  find: { hadiqa: 'in the palace garden' },
  readyLine: 'Two petitions, two offices, one amendment and two receipts. And nothing granted that was not. A fair summary.',
  passedLine: 'Every word of the petition court. Maha in the chancery has two letters to send.', doneLine: 'The chancery court is down the palace road.',
});

const CHANCERY = district({
  ...ready('palace_chancery', 'palaceChancery'), label: 'Chancery',
  teacher: { ...P('Maha', 'مَهَا'), place: 'chancery-court', id: 'maha' },
  intro: ['Two letters today: one to the library, one to the garden. Each must reach its own recipient.'],
  introLessons: [['risala', 'Maha holds up two blank sheets: letters.'], ['mustalim', 'Each has its own recipient.']],
  firstHint: 'Raif at the address desk writes the envelopes.',
  steps: [
    { place: 'address-desk', talk: 'raif', who: P('Raif', 'رَائِف'), hint: 'Raif at the address desk writes the envelopes.',
      lines: ['Two envelopes. The addresses come first, before a single word of the letters.'],
      lessons: [['unwan', 'Raif writes the heading on each: the title.'], ['palaceChanceryEnvelope', 'An envelope for each letter.'], ['palaceChanceryMail', 'The palace mail goes out twice a day,'], ['sabahTime', 'in the morning'], ['masa', 'and in the evening.']],
      ask: { en: 'Which address goes on which envelope?', options: [{ label: 'The library letter to the library, the garden letter to the garden', right: true }, { label: 'The same address on both' }], wrong: 'Then one letter goes to the wrong place.' },
      end: ['Jumana in the writing room writes the letters.'], after: 'Two envelopes, two addresses, and neither will change.' },
    { place: 'writing-room', talk: 'jumana', who: P('Jumana', 'جُمَانَة'), hint: 'Jumana writes the letters in the writing room.',
      lines: ['A palace letter has its parts, always in the same order.'],
      lessons: [['palaceChanceryDraft', 'Jumana sketches it first: a draft.'], ['palaceChanceryGreeting', 'It opens with a greeting,'], ['palaceChanceryBody', 'then the body of the letter,'], ['palaceChanceryText', 'the whole text'], ['tartib', 'in its order,'], ['tawqi', 'and a signature at the end.']],
      ask: { en: 'What comes between the greeting and the signature?', options: [{ label: 'The body of the letter', right: true }, { label: 'Another greeting' }], wrong: 'One greeting is enough. What carries the message?' },
      end: ['Talal will check them before they go.'], after: 'Greeting, body, signature. Every time.' },
    { place: 'collation-room', talk: 'talal', who: P('Talal', 'طَلَال'), hint: 'Talal checks every letter in the collation room.',
      lines: ['The library letter has one attachment, the garden letter has two. Let us check.'],
      lessons: [['palaceChanceryScrutiny', 'Talal checks every word: scrutiny.'], ['satr', 'Line by line.'], ['palaceArrivalAttachment', 'He counts each attachment.'], ['nuskha', 'A copy of each letter stays here.']],
      ask: { en: 'How many attachments go with the garden letter?', options: [{ label: 'Two', right: true }, { label: 'One' }], wrong: 'One is the library letter. Count again.' },
      end: ['Marwa in the court will send them.'], after: 'Checked, counted and copied.' },
    { place: 'chancery-court', talk: 'marwa', who: P('Marwa', 'مَرْوَة'), hint: 'Marwa in the chancery court sends the letters.',
      lines: ['Both letters, out with the evening mail.'],
      lessons: [['palaceChanceryDespatch', 'Marwa hands them to the runner: despatch.'], ['palaceChanceryNotification', 'A notification comes back: both received.'], ['palaceChanceryInvitation', 'And the library sends an invitation to visit.']],
      end: ['Received, both of them. Tell Maha.'], after: 'Both letters arrived. Nothing more, nothing less.' },
  ],
  readyLine: 'Two letters, rightly addressed, rightly ordered, checked and sent. That is the chancery.',
  passedLine: 'Every word of the chancery. Husayn in the reading gallery has three passages to compare.', doneLine: 'The reading gallery is down the palace road.',
});

const GALLERY = district({
  ...ready('palace_gallery', 'palaceGallery'), label: 'Reading gallery',
  teacher: { ...P('Husayn', 'حُسَيْن'), place: 'gallery-court', id: 'husayn' },
  intro: ['Three short passages, written for the gallery. Read them closely, and never rub out what was first written.'],
  introLessons: [['qiraa', 'Husayn opens his hands like a page: reading.'], ['kitab', 'Each passage comes from a book.']],
  firstHint: 'Rasha in the endings room reads the little marks.',
  steps: [
    { place: 'endings-room', talk: 'rasha', who: P('Rasha', 'رَشَا'), hint: 'Rasha in the endings room reads the little marks.',
      lines: ['The small marks over and under the letters tell you how to read them.'],
      lessons: [['palaceGalleryVowel', 'Rasha points to a small mark: a vowel.'], ['palaceGalleryFatha', 'A short stroke above the letter: fatha.'], ['palaceGalleryKasra', 'A short stroke below: kasra.'], ['palaceGalleryDamma', 'A little curl above: damma.'], ['palaceGalleryTanwin', 'Doubled at the end of a word: nunation.'], ['palaceGalleryDiacritics', 'All the marks together: the diacritics.']],
      ask: { en: 'Which mark sits below the letter?', options: [{ label: 'Kasra', right: true }, { label: 'Fatha' }], wrong: 'Fatha sits above. Look again.' },
      end: ['Now Anas will show you two copies side by side.'], after: 'Above, below, a curl, a double. Four marks, and you know them.' },
    { place: 'comparison-room', talk: 'anas', who: P('Anas', 'أَنَس'), hint: 'Anas in the comparison room has two copies of one passage.',
      lines: ['Two copies of the same passage. Find what is different.'],
      lessons: [['palaceGalleryComparison', 'Anas lays them side by side: a comparison.'], ['palaceGalleryDifference', 'One small difference,'], ['palaceGalleryWording', 'in the wording,'], ['maana', 'and it changes the meaning.']],
      ask: { en: 'What do you do with the original?', options: [{ label: 'Keep it, beside the other reading', right: true }, { label: 'Throw it away' }], wrong: 'Then nobody could check the reading again.' },
      end: ['Thurayya keeps the corrections.'], after: 'Two copies, one difference, both kept.' },
    { place: 'amendment-room', talk: 'thurayya', who: P('Thurayya', 'ثُرَيَّا'), hint: 'Thurayya keeps the corrections in the amendment room.',
      lines: ['The second passage has a mistake. I write the correction above the line, never over it.'],
      lessons: [['tasheeh', 'Thurayya writes a correction,'], ['satr', 'above the line,'], ['nuskha', 'in her own copy,'], ['palaceGalleryAccuracy', 'for accuracy.']],
      end: ['Rawan in the gallery court has the third passage.'], after: 'The correction above, the original below. Nothing hidden.' },
    { place: 'gallery-court', talk: 'rawan', who: P('Rawan', 'رَوَان'), hint: 'Rawan in the gallery court has the third passage.',
      lines: ['The third passage is not from a whole book. Look.'],
      lessons: [['waraqa', 'Rawan holds up a single sheet of paper.'], ['dalil', 'That is the evidence: it is one page, not the book.'], ['tartib', 'Keep the three passages in order,'], ['jawab', 'then give Husayn your answer.']],
      ask: { en: 'Where does the third passage come from?', options: [{ label: 'One sheet taken from a book', right: true }, { label: 'A whole book' }], wrong: 'Look at what Rawan is holding.' },
      end: ['Tell Husayn.'], after: 'One sheet. The evidence was in my hand all along.' },
  ],
  readyLine: 'The marks read, the copies compared, the correction kept above the line. You read like a scholar.',
  passedLine: 'Every word of the gallery. Naima in the palace gardens is short of water.', doneLine: 'The gardens are down the palace road.',
});

const GARDENS = district({
  ...ready('palace_gardens', 'palaceGardens'), label: 'Palace gardens',
  teacher: { ...P('Naima', 'نَعِيمَة'), place: 'palace-gardens', id: 'naima' },
  intro: ['Visitors come this afternoon, and there is not much water today. We plan carefully.'],
  introLessons: [['hadiqa', 'Naima spreads her arms: the palace garden.'], ['palaceGardensResponsibility', 'It is in my charge: my responsibility.']],
  firstHint: 'Hazim the gardener is in the keeper\'s room.',
  steps: [
    { place: 'keeper-room', talk: 'hazim', who: P('Hazim', 'حَازِم'), hint: 'Hazim the gardener is in the keeper\'s room.',
      lines: ['Two units of water left today, and two beds that need it.'],
      lessons: [['palaceGardensGardener', 'Hazim wipes his hands: the gardener.'], ['palaceGardensFountain', 'The fountain is paused today,'], ['maa', 'to save water.'], ['palaceGardensAllocation', 'He divides what is left: an allocation,'], ['palaceGardensWatering', 'for watering.']],
      ask: { en: 'Two units of water, two beds. How do you share them?', options: [{ label: 'One unit for each bed', right: true }, { label: 'Both for the nearest bed' }], wrong: 'Then the far bed goes dry.' },
      end: ['Nashwa in the seed room knows which beds need it most.'], after: 'One each. Fair to both beds.' },
    { place: 'seed-room', talk: 'nashwa', who: P('Nashwa', 'نَشْوَى'), hint: 'Nashwa looks after the seedlings in the seed room.',
      lines: ['These two beds were planted last week. They come first.'],
      lessons: [['palaceGardensSeedling', 'Nashwa lifts a tray of seedlings.'], ['nabta', 'Each little plant'], ['palaceGardensPriority', 'has priority today,'], ['siyana', 'and needs care.']],
      end: ['Now look at the two water channels in the garden.'], after: 'The young ones first. They cannot wait.' },
    { place: 'palace-gardens', look: 'the water channels', hint: 'Look at the two water channels in the garden.',
      lines: ['Two channels run through the garden.'],
      lessons: [['palaceGardensInspection', 'You inspect both of them.'], ['sharq', 'The east channel runs clear.'], ['gharb', 'The west channel is shut for repair.'], ['dalil', 'A notice on its gate is the evidence.']] },
    { place: 'palace-gardens', talk: 'zuhair', who: P('Zuhair', 'زُهَيْر'), hint: 'Zuhair the visitor is at the pavilion.',
      lines: ['I booked a walk this afternoon. Which way do we go?'],
      lessons: [['zaair', 'Zuhair waves: a visitor.'], ['palaceGardensReservation', 'He has a reservation for the afternoon.'], ['zill', 'He wants the shade of the pavilion.'], ['khutta', 'So: the plan,'], ['tasheeh', 'with one correction to the route.']],
      ask: { en: 'Which way should the visitors walk?', options: [{ label: 'Along the east channel', right: true }, { label: 'Along the west channel' }], wrong: 'The west channel is shut for repair.' },
      end: ['East it is. Thank you.'], after: 'Along the east channel, then the pavilion. A good walk.' },
  ],
  readyLine: 'Water shared fairly, the young plants first, and the visitors sent the open way. The garden thanks you.',
  passedLine: 'Every word of the gardens. Nizar in the council court has two proposals and one session.', doneLine: 'The council court is down the palace road.',
});

const COUNCIL = district({
  ...ready('palace_council', 'palaceCouncil'), label: 'Council',
  teacher: { ...P('Nizar', 'نِزَار'), place: 'consultation-court', id: 'nizar' },
  intro: ['Two proposals for the reading circles, and only one free session. Hear both before anything is decided.'],
  introLessons: [['palaceCouncilDiscussion', 'Nizar gestures at the hall: a discussion today.'], ['palaceCouncilDeliberation', 'And then deliberation.']],
  firstHint: 'Sadiqa in the small council room has the first proposal.',
  steps: [
    { place: 'small-council', talk: 'sadiqa', who: P('Sadiqa', 'صَادِقَة'), hint: 'Sadiqa in the small council room has the first proposal.',
      lines: ['Two circles, one for beginners and one for readers. Each needs its own time.'],
      lessons: [['iqtirah', 'Sadiqa unrolls a sheet: her suggestion,'], ['khutta', 'a plan for two reading circles,'], ['kitab', 'each with its own book,'], ['waqt', 'and its own time.']],
      end: ['Afaf disagrees. Hear her too.'], after: 'Two circles. I still think so, whatever is decided.' },
    { place: 'consultation-court', talk: 'afaf', who: P('Afaf', 'عَفَاف'), hint: 'Afaf waits in the council court.',
      lines: ['One circle is enough. Beginners learn from readers.'],
      lessons: [['palaceCouncilOpinion', 'Afaf shakes her head: in her opinion,'], ['palaceCouncilObjection', 'she has an objection:'], ['palaceCouncilDisagreement', 'a disagreement, honestly held.'], ['palaceCouncilClaim', 'Her claim: one circle is enough.']],
      end: ['Read the session notice before anyone decides.'], after: 'Both proposals stay on the table. That is only fair.' },
    { place: 'consultation-court', look: 'the session notice', hint: 'The session notice is pinned on the board in the court.',
      lines: ['A notice pinned to the board.'],
      lessons: [['waraqa', 'A single sheet.'], ['maana', 'Its meaning is plain:'], ['dalil', 'the evidence that only one session is free this month.'], ['palaceCouncilVerification', 'You read it twice: verification.']] },
    { place: 'waiting-room', talk: 'abeer', who: P('Abeer', 'عَبِير'), hint: 'Abeer records the decision in the waiting room.',
      lines: ['So, both proposals and one session. What do we write?'],
      lessons: [['palaceCouncilRecommendation', 'Abeer writes the recommendation:'], ['palaceCouncilAgreement', 'an understanding both can accept,'], ['qarar', 'the decision, one shared circle now and a second next month,'], ['nuskha', 'a copy for each of them,'], ['tasheeh', 'the earlier plan kept beside the correction,'], ['jawab', 'and that is the answer.']],
      ask: { en: 'Did everyone agree?', options: [{ label: 'No, but both proposals are kept and the decision recorded', right: true }, { label: 'Yes, everyone agreed at once' }], wrong: 'Afaf and Sadiqa still disagree. Write what really happened.' },
      end: ['Tell Nizar.'], after: 'Recorded as it happened. No more, no less.' },
  ],
  readyLine: 'Both heard, the notice checked, and an honest decision that does not pretend everyone agreed. Well done.',
  passedLine: 'Every word of the council. Rafid in the audience court is ready to hear your journey.', doneLine: 'The audience court is at the end of the palace road.',
});

const AUDIENCE = district({
  ...ready('palace_audience', 'palaceAudience'), label: 'Audience',
  teacher: { ...P('Rafid', 'رَافِد'), place: 'audience-court', id: 'rafid' },
  intro: ['You have come a long way. Present your journey: what you did, in order, and nothing you did not do.'],
  introLessons: [['palaceAudienceExperience', 'Rafid nods at your bag: your experience on the road.'], ['palaceAudiencePortfolio', 'Gather it into a portfolio.']],
  firstHint: 'Zakiyya in the audience hall has the frame for your pages.',
  steps: [
    { place: 'audience-hall', talk: 'zakiyya', who: P('Zakiyya', 'زَكِيَّة'), hint: 'Zakiyya in the audience hall has the frame for your pages.',
      lines: ['Eight places in the frame, one for each world.'],
      lessons: [['itar', 'Zakiyya shows you the frame.'], ['tasalsul', 'The pages go in sequence,'], ['palaceAudienceOrganization', 'putting them in order.'], ['palaceAudienceCompleteness', 'Completeness can wait: the eighth place stays empty for now.']],
      ask: { en: 'How many pages do you place?', options: [{ label: 'Seven, the ones I earned', right: true }, { label: 'Eight' }], wrong: 'The eighth page is not yours yet.' },
      end: ['Ghassan in the manuscript room will check your account.'], after: 'Seven pages and an empty place. An honest frame.' },
    { place: 'manuscript-room', talk: 'ghassan', who: P('Ghassan', 'غَسَّان'), hint: 'Ghassan checks your account in the manuscript room.',
      lines: ['Your account of the journey. Let me see it beside the pages.'],
      lessons: [['palaceAudienceFile', 'Ghassan opens your file.'], ['kitab', 'An old book of journeys,'], ['waraqa', 'one sheet for each world,'], ['nuskha', 'a copy of your account,'], ['dalil', 'and evidence for every page.']],
      end: ['Afnan in the teachers\' room found one line that needs looking at.'], after: 'Every page has its evidence. Good.' },
    { place: 'teachers-room', talk: 'afnan', who: P('Afnan', 'أَفْنَان'), hint: 'Afnan in the teachers\' room found one wrong line.',
      lines: ['The draft of your account says you reached the coast before the mountain. That cannot be right.'],
      lessons: [['palaceAudienceClarification', 'Afnan asks for a clarification:'], ['maana', 'the meaning of one line is wrong,'], ['waqt', 'the time you reached the coast,'], ['tasheeh', 'so a correction goes beside it,'], ['jawab', 'and your answer fixes it.']],
      ask: { en: 'What happens to the wrong line?', options: [{ label: 'It stays, with the correction beside it', right: true }, { label: 'It is scratched out' }], wrong: 'Scratched out, nobody can see what was fixed.' },
      end: ['Now the account is right. Hilal in the court is waiting.'], after: 'The mountain first, then the coast. Now it reads true.' },
    { place: 'audience-court', talk: 'hilal', who: P('Hilal', 'هِلَال'), hint: 'Hilal waits for you in the audience court.',
      lines: ['Seven pages, an honest account, one line corrected. Here is what happens now.'],
      lessons: [['palaceAudienceOutcome', 'Hilal smiles: the outcome,'], ['qarar', 'a decision:'], ['khutta', 'the plan from here,'], ['palaceAudienceContinuation', 'and continuation: the journey goes on.']],
      end: ['Tell Rafid you are ready.'], after: 'The journey goes on. It always does.' },
  ],
  readyLine: 'Your journey, in order, true in every line. Rashida in the palace scholar\'s room is ready for you.',
  passedLine: 'Every word of the audience. Rashida, the palace scholar, has the eighth page.', doneLine: 'Rashida is in the palace scholar\'s room.',
});

// Villagers who teach the words of Rashida's challenge that the errands do not.
const M = 'palaceMaster';
const VILLAGERS = {
  'palace-gate': { talk: {
    faris: villager('Faris', 'فَارِس', M, [['palaceArrivalPalace', 'Faris, the guard, nods up at the walls: the palace.'], ['palaceArrivalCourt', 'And everyone who serves in it: the royal court.'], ['palaceArrivalVizier', 'The vizier works in the tall tower.'], ['palaceArrivalDuty', 'My duty is this gate.'], ['palaceArrivalRespect', 'Everyone is greeted with respect,'], ['palaceArrivalTitle', 'whatever their title.'], ['palaceArrivalMeeting', 'Every meeting is written down,'], ['palaceArrivalRegister', 'in the register book.']], 'Nobody passes without a greeting.'),
  } },
  'petition-register': { talk: {
    nuri: villager('Nuri', 'نُورِيّ', M, [['palaceArrivalOpening', 'Nuri shows you how a petition begins: the opening.'], ['palaceArrivalIntroduction', 'Then an introduction: who is asking.'], ['palaceArrivalParagraph', 'One paragraph for the request,'], ['palaceArrivalArgument', 'one for the supporting argument,'], ['palaceArrivalConclusion', 'and a conclusion.']], 'Short petitions are read first. Remember that.'),
  } },
  'chancery-court': { talk: {
    wafiq: villager('Wafiq', 'وَفِيق', M, [['palaceChanceryCorrespondence', 'Wafiq waves at the stacks: the correspondence.'], ['palaceChanceryFormula', 'Every letter opens with a set formula,'], ['palaceChancerySentence', 'then sentence after sentence.'], ['palaceChanceryExpression', 'Choose each expression carefully,'], ['palaceChanceryPronoun', 'and every pronoun, so it is clear who is meant.'], ['palaceChanceryPunctuation', 'Punctuation marks the pauses,'], ['palaceChanceryBracket', 'and a bracket holds an aside.']], 'A letter is read by people who were not in the room. Write for them.'),
  } },
  'writing-room': { talk: {
    badia: villager('Badia', 'بَدِيعَة', M, [['palaceChanceryEditing', 'Badia crosses out a word: editing.'], ['palaceChanceryComment', 'She writes a comment in the margin.'], ['palaceChanceryAbbreviation', 'No abbreviations in a palace letter.'], ['palaceChanceryStyle', 'Every scribe has a writing style,'], ['palaceChanceryConciseness', 'but conciseness is the best of them.'], ['palaceChanceryStamp', 'A postage stamp on the envelope,'], ['palaceChanceryPostscript', 'and if you forgot something, a postscript.']], 'Say it once, say it plainly.'),
  } },
  'gallery-court': { talk: {
    kinda: villager('Kinda', 'كِنْدَة', M, [['palaceGalleryPassage', 'Kinda points at the stand: a passage of text.'], ['palaceGalleryShadda', 'This mark doubles a letter: shadda.'], ['palaceGalleryInflection', 'The ending of a word changes with its job: inflection.'], ['palaceGalleryAccusative', 'With a fatha on the end, the accusative.'], ['palaceGalleryGenitive', 'With a kasra, the genitive.'], ['palaceGalleryMatching', 'The ending must match the word\'s job: matching.']], 'The ending of a word tells you what it is doing.'),
  } },
  'comparison-room': { talk: {
    muadh: villager('Muadh', 'مُعَاذ', M, [['palaceGalleryAnalysis', 'Muadh takes a sentence apart: analysis.'], ['palaceGallerySingular', 'One book: singular.'], ['palaceGalleryPlural', 'Many books: plural.'], ['palaceGalleryGrammar', 'The rules of it all: grammar.'], ['palaceGalleryPronunciation', 'Then say it aloud: pronunciation.'], ['palaceGalleryClarity', 'Aim for clarity,'], ['palaceGalleryInference', 'and from the whole passage, make an inference.']], 'Read it, take it apart, put it back together.'),
  } },
  'palace-gardens': { talk: {
    wajdi: villager('Wajdi', 'وَجْدِي', M, [['palaceGardensCustodian', 'Wajdi taps his chest: the custodian of the east beds.'], ['palaceGardensPermission', 'Ask permission before you pick anything.'], ['palaceGardensBoundary', 'The low wall is the boundary,'], ['palaceGardensHedge', 'and the hedge behind it.'], ['palaceGardensPergola', 'Vines climb the pergola.'], ['palaceGardensPrecaution', 'Mind the steps: a precaution.'], ['palaceGardensRecreation', 'The garden is for recreation, for everyone.']], 'A garden belongs to whoever looks after it.'),
    yasmin: villager('Yasmin', 'يَاسَمِين', M, [['palaceGardensBlossoms', 'Yasmin cups a branch: blossoms.'], ['palaceGardensFragrance', 'Smell that: their fragrance.'], ['palaceGardensModeration', 'Water in moderation,'], ['palaceGardensSufficiency', 'just enough: sufficiency.'], ['palaceGardensCapacity', 'Each bed has its capacity,'], ['palaceGardensPreservation', 'and we keep the old trees: preservation.']], 'Enough is better than too much. Plants know it.'),
  } },
  'consultation-court': { talk: {
    lama: villager('Lama', 'لَمَى', M, [['palaceCouncilSession', 'Lama points to the hall: a session of the council.'], ['palaceCouncilSpeaker', 'One speaker at a time,'], ['palaceCouncilListener', 'and every listener quiet.'], ['palaceCouncilParticipation', 'Everyone has the right of participation.'], ['palaceCouncilMediation', 'When it gets heated, mediation.'], ['palaceCouncilConsent', 'Nothing passes without consent,'], ['palaceCouncilConsensus', 'and the best decisions have consensus.']], 'Listen twice as much as you speak.'),
    ghaydaa: villager('Ghaydaa', 'غَيْدَاء', M, [['palaceCouncilCircle', 'Ghaydaa sits in a ring of cushions: a discussion circle.'], ['palaceCouncilArgument', 'She makes her argument,'], ['palaceCouncilPersuasion', 'with persuasion, not pressure.'], ['palaceCouncilContribution', 'Every contribution counts.'], ['palaceCouncilConsequence', 'Think of the consequence,'], ['palaceCouncilCommitment', 'then keep your commitment.'], ['maqsid', 'Remember the goal.']], 'A good argument changes minds. A loud one only changes the volume.'),
  } },
  'audience-court': { talk: {
    hamid: villager('Hamid', 'حَامِد', M, [['palaceAudienceAchievement', 'Hamid looks at your pages: an achievement.'], ['palaceAudienceContribution', 'Your contribution to the manuscript.'], ['palaceAudienceConnection', 'Each page has a connection to the last.'], ['palaceAudienceAuthentication', 'They are signed: authentication.'], ['palaceAudienceImpression', 'They leave an impression,'], ['palaceAudienceReturn', 'and one day, a return to where you started.']], 'Every traveller goes home changed.'),
    sumayya: villager('Sumayya', 'سُمَيَّة', M, [['palaceAudienceBooklet', 'Sumayya hands you a booklet.'], ['palaceAudienceSkill', 'Each world taught you a skill.'], ['palaceAudiencePractice', 'Keep it with practice,'], ['palaceAudienceAcquisition', 'because acquisition is only the start.'], ['palaceAudienceInterpretation', 'Your interpretation of the road is your own,'], ['palaceAudienceIndication', 'and every page is an indication of it.']], 'Practise a little every day. That is the whole secret.'),
  } },
};

const RASHIDA = worldMaster({ who: 'Rashida', whoAr: 'رَشِيدَة', trial: 'palaceMaster', world: 'palace', page: 'eighth',
  notYet: 'When your journey has been heard in the audience court, come and see me.', after: 'The eighth page. Take it to Sakina in the manuscript hall, and see the whole manuscript together.',
  helpers: ' The people of the palace can teach you the rest.' });

const SAKINA = P('Sakina', 'سَكِينَة');
function sakina(o) {
  const f = o.facts || {};
  if (!f.royalMasterPassed) return [{ kind: 'line', ...SAKINA, en: 'This is where the manuscript is put together. The frame has eight places, and some are still empty.' }];
  const margins = [
    ...(f.toldKhadija ? [{kind:'line',...SAKINA,en:'Khadija sent a note with your pages. “You remembered my loaf. I remembered your name.”'}] : []),
    ...(f.guidedSami ? [{kind:'line',...SAKINA,en:'Sami drew a well in the margin. Look closely. Can you see the little sandals behind it?'}] : []),
  ];
  if (f.boundManuscript) {
    const message = f.heardMumRoad
      ? 'I left room for an eighth sheet in your mother’s lining. What did she say when she saw the thread?'
      : 'The stitching is holding. Look at the book on the stand, or take yours back to your mother.';
    return [
      {kind:'line',...SAKINA,en:'There you are again. The book opens at the first page all by itself now.'},
      ...margins,
      {kind:'ask',...SAKINA,en:message,options:[
        {key:'stay',label:'Stay and read',then:()=>[{kind:'line',...SAKINA,en:'The book on the stand is yours to open. Choose any page.'},
          ...(f.heardMumRoad?[{kind:'line',...SAKINA,...authorNote()}]:[]) ]},
        ...(f.heardMumRoad?[{
          key:'knots',label:'Tell her about the knots',then:()=>[
            {kind:'line',...SAKINA,ar:'مَاذَا قَالَتْ أُمُّكِ؟',en:'What did your mother say?'},
            {kind:'line',who:'Amal',ar:'قَالَتْ إِنَّكِ مَا زِلْتِ تَشُدِّينَ الْعُقَدَ كَثِيرًا.',en:'She said you still pull the knots too tight.'},
            {kind:'line',en:'Sakina looks at the loose end of the thread. She gives it one more little tug.'},
            {kind:'line',...SAKINA,ar:'مَا زَالَتْ تَذْكُرُ ذَلِكَ.',en:'She still remembers that.'},
          ],
        }]:[]),
        {key:'home',label:f.heardMumRoad?'Go home':'Show Mum the book',then:()=>[{kind:'travel',to:'downstairs'}]},
      ]},
    ];
  }
  return [
    { kind: 'line', ...SAKINA, en: 'Eight pages. The Oasis, the Library, the Marketplace, the Farmland, the Camp, the Mountain, the Coast and the Palace.' },
    { kind: 'line', ...SAKINA, en: 'Every one of them earned word by word. Look at how far you have come since that first bread for your mother.' },
    ...margins,
    ...(!f.toldFaris?[{kind:'line',...SAKINA,en:'Faris has come up from the gate. He has one question.'},...firstMorning(f,true)]:[]),
    ...(f.toldFaris && !f.farisRecited?letHimTell(f,true):[]),
    ...lining(f),
    {kind:'line',...SAKINA,en:'The thread goes through the last page. There. Your book is ready to take home.'},
    remember('boundManuscript'),
    {kind:'ask',...SAKINA,en:'Six trades have work for you. You can visit them from Work in the menu.', options:[
      {key:'home',label:'Show Mum the book',then:()=>[{kind:'travel',to:'downstairs'}]},
      {key:'stay',label:'Stay in the hall'}
    ]},
  ];
}

export const PALACE_STORY = mergeStories(ARRIVAL, CHANCERY, GALLERY, GARDENS, COUNCIL, AUDIENCE, VILLAGERS,
  { 'palace-scholar-room': { talk: { rashida: RASHIDA } }, 'manuscript-hall': { talk: { sakina } } });
