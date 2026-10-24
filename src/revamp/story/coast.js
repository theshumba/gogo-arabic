import { district, villager, worldMaster, mergeStories } from './district.js';

// The Coastal Port, the seventh world, kept from Codex's six Coastal districts (coastalArrival,
// coastalBoatyard, coastalTravel, coastalIslets, coastalDeliveries, coastalVoyage) and Maryam's world
// challenge. Each errand follows Codex's story message: what actually happened is kept beside any
// correction, and nothing is claimed that the player did not do. The ship never sails; the road on to
// the palace goes by land.
const P = (who, whoAr) => ({ who, whoAr });

const ARRIVAL = district({
  trial: 'coastalArrival', label: 'Arrival quay', readyAction: 'rememberCoastalArrival',
  teacher: { ...P('Amin', 'أَمِين'), place: 'harbour-quay', id: 'amin' },
  intro: ['Welcome to the coast. You came over the pass on foot, so you are a traveller like everyone else here.', 'A ship came in last night with two crates. Help me find out what really arrived, and where it went.'],
  introLessons: [['mina', 'Amin spreads his arms over the water: the port.'], ['wusul', 'Every arrival is written down here, yours too.']],
  firstHint: 'Adil the sailor, on the quay, saw the ship come in.',
  steps: [
    { place: 'harbour-quay', talk: 'adil', who: P('Adil', 'عَادِل'), hint: 'Adil the sailor, on the quay, saw the ship come in.',
      lines: ['She came in yesterday evening. Two crates came off her, then the crew went to sleep.'],
      lessons: [['safina', 'Adil points at the ship tied up beside the quay: a ship.'], ['rasif', 'He stamps on the planks: the quay.'], ['bahhar', 'He taps his own chest: a sailor.'], ['taqim', 'He waves at the men asleep on deck: the crew.'], ['masa', 'They came in at evening,'], ['sunduq', 'with two boxes.']],
      ask: { en: 'Where is the record of what came off the ship?', options: [{ label: 'At the storehouse', right: true }, { label: 'Wake the crew and ask them' }], wrong: 'Adil laughs. Let them sleep. The storehouse keeps the record.' },
      end: ['Basma keeps the storehouse, just along the quay.'], after: 'Two crates, one ship, one tired crew. That is all I saw.' },
    { place: 'quay-store', talk: 'basma', who: P('Basma', 'بَسْمَة'), hint: 'Basma in the storehouse keeps the record of every ship.',
      lines: ['Here is the manifest. Both crates go to the same place: the travellers\' court.'],
      lessons: [['makhzan', 'Basma sweeps her hand round the shelves: the storehouse.'], ['shihna', 'Everything off one ship: the shipment.'], ['sijill', 'She opens a heavy book: the register.'], ['hammal', 'She calls for a porter, but he is out on the quay.']],
      ask: { en: 'Two crates and no porter. How do you carry them?', options: [{ label: 'The first one first, then come back', right: true }, { label: 'Both at once' }], wrong: 'Both at once, and both end up in the sea.' },
      end: ['The first crate is for Salwa, in the travellers\' court.'], after: 'The manifest stays as it was written. Fadil keeps the corrections.' },
    { place: 'harbour-quay', talk: 'salwa', who: P('Salwa', 'سَلْوَى'), hint: 'Salwa in the travellers\' court is waiting for the first crate.',
      lines: ['My crate! I have waited since this morning.'],
      lessons: [['musafir', 'Salwa shows her worn sandals: a traveller.'], ['rihla', 'A long journey down the coast.'], ['haqiba', 'She opens her bag to thank the porter.'], ['sabahTime', 'She has waited since morning.']],
      end: ['The second crate? Fadil in the record room said it is going somewhere else now.'], after: 'My crate arrived. Thank you for carrying it.' },
    { place: 'record-room', talk: 'fadil', who: P('Fadil', 'فَاضِل'), hint: 'Fadil in the record room changed where the second crate goes.',
      lines: ['Yes, I changed the second crate. It goes to the harbour gate now, not the court.'],
      lessons: [['tasheeh', 'Fadil writes the new place beside the old one: a correction.'], ['qabl', 'Before: the court.'], ['baad', 'After: the gate.']],
      ask: { en: 'What happens to the old line in the register?', options: [{ label: 'Keep it, and write the correction beside it', right: true }, { label: 'Scratch it out so nobody sees it' }], wrong: 'Then nobody would know what the plan was. Keep both.' },
      end: ['Take the second crate to Huda at the harbour gate.'], after: 'The old line and the correction, side by side. That is a record you can trust.' },
    { place: 'harbour-quay', talk: 'huda', who: P('Huda', 'هُدَى'), hint: 'Huda waits at the harbour gate for the second crate.',
      lines: ['The second crate, here at the gate where it belongs now. Thank you.'],
      lessons: [['bawwaba', 'Huda pats the stone arch: the harbour gate.']], after: 'Both crates where they belong. Amin will want to hear it.' },
  ],
  find: { safina: 'at the ship', sunduq: 'by the crates on the quay', bawwaba: 'at the harbour gate' },
  readyLine: 'One ship, two crates, one correction, and all of it written down. That is a harbour day done properly.',
  passedLine: 'Every word of the quay. Marwan at the boatyard has two repairs waiting.', doneLine: 'The boatyard is down the quay road.',
});

const BOATYARD = district({
  trial: 'coastalBoatyard', label: 'Boatyard', readyAction: 'rememberCoastalBoatyard',
  teacher: { ...P('Marwan', 'مَرْوَان'), place: 'boatyard', id: 'marwan' },
  intro: ['This is the boatyard. A boat came in with a split plank and a torn sail.', 'Two repairs, one afternoon. Ruqayya at the slip knows what the hull needs.'],
  introLessons: [['siyana', 'Marwan pats a boat up on its stocks: maintenance, every season.'], ['tarmim', 'And when something breaks: restoration.']],
  firstHint: 'Ruqayya at the slip is looking at the hull.',
  steps: [
    { place: 'boatyard', talk: 'ruqayya', who: P('Ruqayya', 'رُقَيَّة'), hint: 'Ruqayya at the slip is looking at the hull.',
      lines: ['Look at this side. One plank has split along the joint.'],
      lessons: [['lawh', 'Ruqayya taps the pale split board: a plank.'], ['mafsil', 'Where two planks meet: the joint.'], ['khashab', 'Good wood, but old.']],
      ask: { en: 'What does the hull need?', options: [{ label: 'One new plank', right: true }, { label: 'A whole new hull' }], wrong: 'Only one plank is split. Look again.' },
      end: ['Bilal the carpenter has the timber.'], after: 'One plank. Not two, not a new boat. One.' },
    { place: 'timber-shop', talk: 'bilal', who: P('Bilal', 'بِلَال'), hint: 'Bilal the carpenter is in the timber shop.',
      lines: ['One plank, two pegs, and wax for the joint. Shall I say it again?'],
      lessons: [['najjar', 'Bilal holds up his plane: a carpenter.'], ['nijara', 'Carpentry is slow work.'], ['watad', 'A wooden peg.'], ['mishbak', 'A clamp holds the plank while it sets.'], ['sham', 'Wax, to keep the water out of the joint.']],
      ask: { en: 'What did Bilal say the hull needs?', options: [{ label: 'One plank, two pegs and wax', right: true }, { label: 'Two planks and one peg' }], wrong: 'Ask him to say it again: one plank, two pegs, wax.' },
      end: ['The plank goes on now. Dana in the sail loft is measuring the sail.'], after: 'The hull is whole again. Go and look, if you like.' },
    { place: 'sail-loft', talk: 'dana', who: P('Dana', 'دَانَة'), hint: 'Dana in the sail loft is measuring the torn sail.',
      lines: ['The tear is long. Do we have enough cloth?'],
      lessons: [['shiraa', 'Dana spreads the sail across the floor.'], ['qumash', 'Patch cloth.'], ['khayt', 'Strong thread.'], ['qiyas', 'Measure before you cut: a measurement.'], ['tul', 'The length of the tear,'], ['sumk', 'and the thickness of the cloth.']],
      ask: { en: 'What comes before cutting?', options: [{ label: 'Measuring the tear', right: true }, { label: 'Cutting a big piece, just in case' }], wrong: 'Then half the cloth is wasted. Measure first.' },
      end: ['Tell Yasir the real measurement. He keeps the work account.'], after: 'Half a piece of cloth, measured twice. The rest goes back on the shelf.' },
    { place: 'boatyard', talk: 'yasir', who: P('Yasir', 'يَاسِر'), hint: 'Yasir keeps the work account at his table in the yard.',
      lines: ['The old estimate said one whole piece of cloth. You measured half.'],
      lessons: [['sijill', 'Yasir opens the work register.'], ['tasheeh', 'He writes the measured amount beside the old estimate: a correction.'], ['qabl', 'Before measuring: one piece.'], ['baad', 'After: half.']],
      ask: { en: 'What do you write?', options: [{ label: 'Keep the old estimate and add the measured amount', right: true }, { label: 'Rub out the old estimate' }], wrong: 'The old estimate stays. That is how an account stays honest.' },
      end: ['Marwan will want to hear about both repairs.'], after: 'Both repairs in the book, the estimate and the truth beside it.' },
  ],
  find: { lawh: 'at the slip' },
  readyLine: 'A plank replaced, a sail measured, and the old estimate kept beside the real one. Good work.',
  passedLine: 'Every word of the boatyard. Bashir in the travel office lane has a muddled itinerary.', doneLine: 'The travel office lane is south of the boatyard.',
});

const TRAVEL = district({
  trial: 'coastalTravel', label: 'Travel office', readyAction: 'rememberCoastalPlayerIntegration', readyPayload: 'coastalTravel',
  teacher: { ...P('Bashir', 'بَشِير'), place: 'travel-lane', id: 'bashir' },
  intro: ['Everyone who leaves the coast comes through this lane.', 'Nawal in the travel office has an old itinerary that does not match what the captain remembers. Help her sort it out.'],
  introLessons: [['tanaqqul', 'Bashir nods at the people coming and going: travelling about.'], ['mughadara', 'Departure: everyone here is leaving for somewhere.']],
  firstHint: 'Nawal is in the travel office.',
  steps: [
    { place: 'travel-office', talk: 'nawal', who: P('Nawal', 'نَوَال'), hint: 'Nawal is in the travel office.',
      lines: ['The old itinerary says the captain meets the travellers in the morning. The captain says evening.'],
      lessons: [['istifsar', 'Nawal raises a finger: an inquiry.'], ['tasjil', 'She shows the registration book.'], ['iltiqa', 'The meeting,'], ['taqwim', 'marked on the calendar.'], ['iqtirah', 'Her suggestion: walk to the first stop, then check the logbook.']],
      end: ['First walk to the junction. Samir there gives directions.'], after: 'Keep the old itinerary. We may need to show why it changed.' },
    { place: 'travel-lane', talk: 'samir', who: P('Samir', 'سَمِير'), hint: 'Samir gives directions at the junction.',
      lines: ['From the junction, the first stop is east, past the bend. The old second stop is crossed out, ignore it.'],
      lessons: [['muftaraq', 'Samir stands where the two roads cross: the junction.'], ['munataf', 'Past the bend,'], ['ittijah', 'in that direction.'], ['sabil', 'This way.'], ['tawjih', 'He points you on: directing.'], ['irshad', 'Guidance, given twice to be sure.']],
      ask: { en: 'Which way is the first stop?', options: [{ label: 'East, past the bend', right: true }, { label: 'Straight on, to the old second stop' }], wrong: 'That is the old stop. Ask Samir again.' },
      end: ['Luay in the logbook room has the dates.'], after: 'East, past the bend. You have it.' },
    { place: 'logbook-room', talk: 'luay', who: P('Luay', 'لُؤَيّ'), hint: 'Luay keeps the dated logbook.',
      lines: ['Here, the dated record. The meeting was moved to evening two days ago.'],
      lessons: [['taghyir', 'Luay points at a line written in later: a change.'], ['ilan', 'It was put up on the announcement board.'], ['tasalsul', 'Everything in its order: the sequence.']],
      end: ['Hind kept the book before me. She will remember why.'], after: 'The dates do not lie, but they do not explain. Hind can.' },
    { place: 'hind-home', talk: 'hind', who: P('Hind', 'هِنْد'), hint: 'Hind, who wrote the first itinerary, lives in the house by the junction.',
      lines: ['I wrote the first itinerary. Morning was right, until the wind changed.'],
      lessons: [['dhahabGoing', 'Going out in the morning,'], ['iyab', 'coming back in the evening: the return journey.'], ['mawdi', 'She marks the position on the old sheet,'], ['kharita', 'and on the map.']],
      ask: { en: 'So when does the captain meet the travellers?', options: [{ label: 'In the evening, as the logbook says', right: true }, { label: 'In the morning, as the old sheet says' }], wrong: 'The old sheet was right once. The logbook is right now.' },
      end: ['Tell Bashir. And keep both sheets.'], after: 'An old plan is not a wrong plan. It is just an old one.' },
  ],
  find: { muftaraq: 'at the junction', ilan: 'on the announcement board' },
  readyLine: 'The first stop walked, the dates checked, the old plan kept beside the new. That is how a traveller stays right.',
  passedLine: 'Every word of the travel office. Qasim at the ferry stop wants you out on the islets.', doneLine: 'The islets are south, along the causeway.',
});

const ISLETS = district({
  trial: 'coastalIslets', label: 'Islets', readyAction: 'rememberCoastalPlayerIntegration', readyPayload: 'coastalIslets',
  teacher: { ...P('Qasim', 'قَاسِم'), place: 'islets', id: 'qasim' },
  intro: ['The ferry stays tied up today. Instead, walk the islets and tell me what you actually see.'],
  introLessons: [['talimat', 'Qasim hands you a scrap of paper: instructions.'], ['dhakira', 'Read them once, then keep them in your memory.']],
  firstHint: 'Mays at the ferry stop will tell you the way.',
  steps: [
    { place: 'islets', talk: 'mays', who: P('Mays', 'مَيْس'), hint: 'Mays at the ferry stop will tell you the way.',
      lines: ['From the ferry stop, follow the path to the landmark: a rock with a hole through it.'],
      lessons: [['bidaya', 'Mays taps the ferry post: the beginning.'], ['maslak', 'The path over the sand,'], ['nihaya', 'to its end.'], ['maalam', 'A landmark you cannot miss.']],
      end: ['Rafiq on the path will keep you on it.'], after: 'Follow the path to the rock with the hole.' },
    { place: 'islets', talk: 'rafiq', who: P('Rafiq', 'رَفِيق'), hint: 'Rafiq stands on the islet path.',
      lines: ['Keep the pole in line with the hill, then walk down the slope to the water.'],
      lessons: [['amud', 'Rafiq points to a tall wooden pole.'], ['hadba', 'The low hill behind it.'], ['muhadhat', 'Keep them in a line: alignment.'], ['inhidar', 'Then down the slope.'], ['uluw', 'From up here you can see everything: elevation.']],
      ask: { en: 'How do you find the landmark?', options: [{ label: 'Keep the pole in line with the hill', right: true }, { label: 'Walk towards the biggest wave' }], wrong: 'Waves move. The pole and the hill do not.' },
      end: ['The landmark is on the far islet.'], after: 'Pole and hill in a line. You cannot go wrong.' },
    { place: 'islets', look: 'the landmark', hint: 'The landmark is a tall rock on the far islet.',
      lines: ['A tall rock stands at the edge of the islet, with a hole worn right through it.'],
      lessons: [['nutu', 'A ledge sticks out from it: a protrusion.'], ['tajwif', 'The hole: a cavity.'], ['dihliz', 'You can stand inside it, as in a corridor.'], ['hasaa', 'Smooth pebbles lie at its foot.'], ['diffa', 'It stands right on the shore.']] },
    { place: 'islets', talk: 'nadia', who: P('Nadia', 'نَادِيَة'), hint: 'Nadia keeps watch in the shelter.',
      lines: ['You found the rock? Then you saw the strait beyond it.'],
      lessons: [['madiq', 'Nadia points between two islets: a strait.'], ['masabb', 'Where the stream meets the sea: the river mouth.'], ['dawaran', 'The water turns round there: rotation.'], ['uqda', 'She ties a knot in her cord, one for each sighting.']],
      ask: { en: 'What did you actually see at the landmark?', options: [{ label: 'A rock with a hole, and pebbles at its foot', right: true }, { label: 'A lighthouse' }], wrong: 'That was not on the islet. Say only what you saw.' },
      end: ['Tell Qasim what you saw, in order.'], after: 'Only what you saw, in the order you saw it. That is a good account.' },
  ],
  find: { maalam: 'at the landmark', amud: 'at the pole' },
  readyLine: 'Instructions remembered, the landmark found, and only what you saw reported. Exactly right.',
  passedLine: 'Every word of the islets. Hani at the delivery quay has one packet that must arrive dry.', doneLine: 'The delivery quay is south, over the causeway.',
});

const DELIVERIES = district({
  trial: 'coastalDeliveries', label: 'Deliveries', readyAction: 'rememberCoastalPlayerIntegration', readyPayload: 'coastalDeliveries',
  teacher: { ...P('Hani', 'هَانِي'), place: 'delivery-quay', id: 'hani' },
  intro: ['One packet, one document inside, one destination. Nothing more.', 'Alya on the quay is waiting to send it.'],
  introLessons: [['tawsil', 'Hani taps the hand cart: delivering.'], ['rizma', 'One packet.']],
  firstHint: 'Alya is on the quay with the packet.',
  steps: [
    { place: 'delivery-quay', talk: 'alya', who: P('Alya', 'عَلْيَاء'), hint: 'Alya is on the quay with the packet.',
      lines: ['Here it is. One document inside. Count it with me.'],
      lessons: [['lifafa', 'Alya shows the paper wrapper.'], ['muhtawa', 'The content: one document.'], ['adad', 'The number: one.'], ['kamiyya', 'The quantity never changes.'], ['mulsaq', 'A sticker with the address.']],
      end: ['Taha in the warehouse lane knows the way to the repair shed.'], after: 'One packet. Count it again at the other end.' },
    { place: 'delivery-quay', talk: 'taha', who: P('Taha', 'طٰهٰ'), hint: 'Taha is in the warehouse lane.',
      lines: ['Careful by the railing, the boards are wet. And a cart is in the way.'],
      lessons: [['hajiz', 'Taha grips the railing.'], ['inzilaq', 'The boards are slippery: slipping.'], ['aaiq', 'A cart blocks the lane: an obstacle.'], ['wasla', 'Use the little bridge round the side, the link.']],
      ask: { en: 'How do you get past?', options: [{ label: 'Round the side, over the little bridge', right: true }, { label: 'Climb over the cart' }], wrong: 'Over the cart, on wet boards? Taha shakes his head.' },
      end: ['Suhaila in the repair shed will check the packet.'], after: 'Round the side. Always round the side.' },
    { place: 'repair-shed', talk: 'suhaila', who: P('Suhaila', 'سُهَيْلَة'), hint: 'Suhaila in the repair shed checks damaged packets.',
      lines: ['The outer wrapper got wet and tore. The document inside is dry.'],
      lessons: [['ibtilal', 'Suhaila touches the damp corner: wetting.'], ['tamazzuq', 'A tear in the wrapper.'], ['jafaf', 'But inside, dryness.'], ['infisal', 'The wrapper has come away from the band: a separation.'], ['taghlif', 'She wraps it again: wrapping.']],
      ask: { en: 'What needs replacing?', options: [{ label: 'Only the wrapper', right: true }, { label: 'The document as well' }], wrong: 'The document is dry and whole. Only the wrapper failed.' },
      end: ['Nisrin in the dispatch office will write it up.'], after: 'A new wrapper, the same document. Nothing lost.' },
    { place: 'dispatch-office', talk: 'nisrin', who: P('Nisrin', 'نِسْرِين'), hint: 'Nisrin in the dispatch office writes up the replacement.',
      lines: ['New wrapper, same document, same destination. I write the replacement beside the original dispatch.'],
      lessons: [['taawid', 'Nisrin writes: a replacement.'], ['ribat', 'A new ribbon,'], ['rabta', 'tied in a band.'], ['iada', 'Then a repetition: she reads the address back to you.']],
      end: ['Take it to Hani. He will see it home.'], after: 'The original dispatch and the replacement, both on the page.' },
  ],
  find: { hajiz: 'at the railing' },
  readyLine: 'One packet, kept dry, rewrapped and written up. Delivered exactly as it was sent.',
  passedLine: 'Every word of the deliveries. Captain Safiya at the departure quay is planning the road to the palace.', doneLine: 'The departure quay is at the end of the coast road.',
});

const VOYAGE = district({
  trial: 'coastalVoyage', label: 'Voyage', readyAction: 'rememberCoastalPlayerIntegration', readyPayload: 'coastalVoyage',
  teacher: { ...P('Safiya', 'صَفِيَّة'), place: 'departure-quay', id: 'safiya' },
  intro: ['My ship stays at anchor this week. The road to the palace goes by land, and I want a true account of its first stop.'],
  introLessons: [['rais', 'Safiya touches her cap: the captain.'], ['marsa', 'Her ship rides at the anchorage.']],
  firstHint: 'Zaki, the passenger on the quay, is not happy.',
  steps: [
    { place: 'departure-quay', talk: 'zaki', who: P('Zaki', 'زَكِيّ'), hint: 'Zaki, the passenger on the quay, is not happy.',
      lines: ['I am a passenger with nowhere to go. The ship is not sailing!'],
      lessons: [['rakib', 'Zaki holds up his ticket: a passenger.'], ['rukub', 'He was ready for boarding.'], ['safar', 'He loves to travel.'], ['ibta', 'But a delay,'], ['muhla', 'and a few extra days to wait.']],
      ask: { en: 'What do you tell him?', options: [{ label: 'The ship waits; the palace road goes by land', right: true }, { label: 'He could always swim' }], wrong: 'Zaki does not laugh.' },
      end: ['Amira in the departure office has the plan for the land road.'], after: 'By land, then. My sea legs can rest.' },
    { place: 'departure-office', talk: 'amira', who: P('Amira', 'أَمِيرَة'), hint: 'Amira in the departure office has the land road plan.',
      lines: ['Two stops on the land road. Here is the strip for the stamps.'],
      lessons: [['rukhsa', 'Amira stamps a slip: a permit.'], ['iqrar', 'And your confirmation that you are going.'], ['usbu', 'The whole road takes a week,'], ['shahr', 'not a month.'], ['mada', 'That is the whole span of it.']],
      end: ['Bassam on the boarding walk will show you the first stop.'], after: 'One strip, two stops. The first stamp is at the marker stone.' },
    { place: 'departure-quay', talk: 'bassam', who: P('Bassam', 'بَسَّام'), hint: 'Bassam is on the boarding walk.',
      lines: ['First stop: the marker stone where the palace road begins. One stamp there.'],
      lessons: [['majaz', 'Bassam leads you along the walkway: a passageway.'], ['murur', 'Your passage past the gate.'], ['tadarruj', 'Step by step,'], ['mutataliya', 'one stop after another.']],
      end: ['The marker stone is at the end of the quay road.'], after: 'The marker stone first. The rest of the road after.' },
    { place: 'departure-quay', look: 'the palace road marker', hint: 'The marker stone stands where the palace road leaves the quay.',
      lines: ['A marker stone, the first stop on the palace road. You press the strip against its stamp.'],
      lessons: [['tasdiq', 'The stamp confirms what you say: you were here.'], ['ghuduw', 'A morning journey,'], ['qudum', 'an arrival,'], ['maal', 'and the outcome: the road is open.']] },
  ],
  readyLine: 'One strip, one real stamp, and a ship that honestly stayed in port. A true account.',
  passedLine: 'Every word of the voyage. Maryam in the scholar\'s room on the quay is waiting for you.', doneLine: 'Maryam is in the scholar\'s room on the quay.',
});

// Villagers who teach the words of Maryam's challenge that the errands do not.
const C = 'coastalMaster';
const VILLAGERS = {
  'harbour-quay': { talk: {
    jamil: villager('Jamil', 'جَمِيل', C, [['qarib', 'Jamil points at a rowing boat: a small boat.'], ['mirsat', 'He kicks the iron on the quay: an anchor.'], ['anjar', 'The old sailors have another word for it too.'], ['mallah', 'A seaman, like his father.'], ['rafia', 'The crane lifts the heavy loads.'], ['tawsila', 'He has one more delivery today.']], 'A porter carries what the crane cannot.'),
    rima: villager('Rima', 'رِيمَا', C, [['sahil', 'Rima runs along the edge of the sand: the coast.'], ['shati', 'The shore,'], ['mawj', 'and the waves.'], ['madd', 'The tide is rising.'], ['khalij', 'The whole bay,'], ['jazira', 'and the island far out.'], ['manara', 'The lighthouse.'], ['inikas', 'Its light on the water: a reflection.'], ['barrLand', 'And here, dry land.']], 'The sea is never the same twice. I check every day.'),
  } },
  boatyard: { talk: {
    nasir: villager('Nasir', 'نَاصِر', C, [['qitran', 'Nasir stirs a black pot: tar.'], ['dihan', 'Paint,'], ['tilaa', 'a coat of it over the tar.'], ['bakara', 'A pulley,'], ['arida', 'hung from a beam.'], ['siqala', 'The scaffolding round the hull,'], ['itar', 'and the frame inside it.'], ['isfin', 'A wedge holds the hull steady.']], 'Tar first, paint after. Never the other way round.'),
    yunus: villager('Yunus', 'يُونُس', C, [['daffa', 'Yunus swings the rudder of a small boat.'], ['qaaBottom', 'He taps the very bottom of the hull.'], ['izmil', 'A chisel,'], ['burghi', 'a screw,'], ['bursham', 'a rivet,'], ['nushara', 'and a pile of sawdust.'], ['qil', 'An old word for the sail.'], ['busula', 'And my compass. It always points north.']], 'When I grow up I will build a boat of my own.'),
  } },
  'travel-lane': { talk: {
    ghada: villager('Ghada', 'غَادَة', C, [['tadhkira', 'Ghada waves a ticket.'], ['abbara', 'For the ferry.'], ['jawaz', 'A passport,'], ['tashira', 'and a visa for over the sea.'], ['tabur', 'A queue at the office,'], ['tawaqquf', 'and a stop on the way.'], ['maqsid', 'My goal is the palace,'], ['rubban', 'if the ship\'s master allows.']], 'Papers in order, that is half the journey.'),
  } },
};

const MARYAM = worldMaster({ who: 'Maryam', whoAr: 'مَرْيَم', trial: 'coastalMaster', world: 'coast', page: 'seventh',
  notYet: 'When the voyage is planned, come and see me.', after: 'Your seventh manuscript page. The land road leads on to the palace.',
  helpers: ' The people of the coast can teach you the rest.' });

export const COAST_STORY = mergeStories(ARRIVAL, BOATYARD, TRAVEL, ISLETS, DELIVERIES, VOYAGE, VILLAGERS, { 'coastal-scholar-room': { talk: { maryam: MARYAM } } });
