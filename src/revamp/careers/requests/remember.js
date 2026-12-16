import { requestsById } from './list.js';
import { ASK, DONE } from './desk.js';

// Links concern shared circumstances. A repeat first name alone doesn't
// make two customers the same person. No customer in a sealed note is named.
export const pairs = [
  [
    'SCR-PAL-02',
    'SCR-PAL-03',
    'Bashir wrote twice in a day. What was his decision at noon, and what changed three hours later?',
  ],
  [
    'SCR-PAL-07',
    'SCR-PAL-08',
    'Rima has a small chance to offer one applicant and a final answer for the other. Which words make the difference clear?',
  ],
  [
    'SCR-OAS-01',
    'SCR-CMP-10',
    'An empty place can say how much someone is missed. What was missing when you last sat down to write?',
  ],
  [
    'SCR-OAS-02',
    'SCR-MTN-04',
    'How do you bring up something painful with someone who matters to you?',
  ],
  ['SCR-OAS-03', 'SCR-MKT-02', 'A reminder can open the way for a customer to return.'],
  [
    'SCR-OAS-04',
    'SCR-CST-10',
    'What else might you learn by asking one more question after the word “fine”?',
  ],
  [
    'SCR-OAS-05',
    'SCR-FRM-07',
    'Think back to a letter about an animal. What does its next keeper need to know?',
  ],
  [
    'SCR-OAS-06',
    'SCR-FRM-11',
    'Can the people who receive an invitation tell exactly what’s being asked of them?',
  ],
  [
    'SCR-OAS-07',
    'SCR-CMP-12',
    'You have helped someone apologise before. What was the hardest thing to admit?',
  ],
  [
    'SCR-OAS-09',
    'SCR-PAL-08',
    'Kind words can make a refusal easier to hear. Which words still make the answer certain?',
  ],
  [
    'SCR-OAS-10',
    'SCR-MTN-06',
    'Ask about something that belongs to you while leaving room for a genuine mistake.',
  ],
  [
    'SCR-OAS-11',
    'SCR-MTN-03',
    'You can tell someone about a difficulty without leaving them to imagine the worst.',
  ],
  [
    'SCR-OAS-12',
    'SCR-CST-11',
    'One writer has a reader but no message. The other has a message but no idea who will read it. How can either begin?',
  ],
  [
    'SCR-LIB-01',
    'SCR-MTN-02',
    'A long list can leave out the reason that matters most. Which question helped someone say it?',
  ],
  [
    'SCR-LIB-02',
    'SCR-CMP-08',
    'Honest praise can leave room for the next thing a student needs to learn.',
  ],
  [
    'SCR-LIB-03',
    'SCR-PAL-05',
    'A specific example can make praise sound sincere. What detail did the writer notice?',
  ],
  [
    'SCR-LIB-04',
    'SCR-FRM-12',
    'Saying thank you may still matter years after the kindness itself.',
  ],
  ['SCR-LIB-05', 'SCR-MKT-12', 'What small detail might help a job applicant stand out?'],
  [
    'SCR-LIB-06',
    'SCR-CST-03',
    'A tiny mark or a hidden object might be the one detail an owner recognises.',
  ],
  [
    'SCR-LIB-07',
    'SCR-PAL-03',
    'A second letter follows the first. What can still be changed once the first one has arrived?',
  ],
  [
    'SCR-LIB-08',
    'SCR-MKT-05',
    'When writing a reference, separate something you have actually seen from something you have heard.',
  ],
  [
    'SCR-LIB-09',
    'SCR-MTN-11',
    'When several people want a line on the same page, who speaks first?',
  ],
  [
    'SCR-LIB-10',
    'SCR-PAL-11',
    'A single sentence has to mean the same thing to several different readers.',
  ],
  [
    'SCR-LIB-11',
    'SCR-CMP-02',
    'An animal might be easier to recognise by a familiar detail or sound than by its name.',
  ],
  [
    'SCR-LIB-12',
    'SCR-PAL-12',
    'A letter can carry a question across many years. What detail makes the memory feel immediate?',
  ],
  [
    'SCR-MKT-03',
    'SCR-PAL-07',
    'A possible opportunity is only useful if the reader understands its limits.',
  ],
  [
    'SCR-MKT-04',
    'SCR-PAL-02',
    'Two people are ending a long working relationship. How does each say goodbye?',
  ],
  [
    'SCR-MKT-06',
    'SCR-CMP-09',
    'A letter can bring two people together. What will help them find each other?',
  ],
  [
    'SCR-MKT-07',
    'SCR-MTN-07',
    'Why might the arrival of spring matter to someone making plans in winter?',
  ],
  [
    'SCR-MKT-08',
    'SCR-CST-06',
    'Getting to the right place depends on a direction that both people understand.',
  ],
  [
    'SCR-MKT-10',
    'SCR-PAL-01',
    'Think of another writer with a long speech and a short request hidden inside it.',
  ],
  [
    'SCR-MKT-11',
    'SCR-FRM-05',
    'You’ve turned someone else’s exact words into a letter before. How can the writer check your work?',
  ],
  [
    'SCR-FRM-01',
    'SCR-CMP-03',
    'A disagreement between neighbours needs a next step that both can take.',
  ],
  [
    'SCR-FRM-02',
    'SCR-CST-08',
    'A report can describe what went wrong and what survived in the same breath.',
  ],
  [
    'SCR-FRM-03',
    'SCR-CST-07',
    'A promise is easier to trust if the person making it has already taken a first step.',
  ],
  ['SCR-FRM-04', 'SCR-MTN-08', 'How can someone offer a place and still set a clear condition?'],
  [
    'SCR-FRM-06',
    'SCR-PAL-06',
    'A parent worries about a young person at work. This time, who is writing to whom?',
  ],
  [
    'SCR-FRM-08',
    'SCR-CST-09',
    'A short line from a family member can stop a much longer wait for news.',
  ],
  [
    'SCR-FRM-09',
    'SCR-CST-10',
    '“Fine” might mean very different things. Which question helped you find out more?',
  ],
  [
    'SCR-FRM-10',
    'SCR-CST-01',
    'How did you leave room on a single sheet for several members of a family?',
  ],
  [
    'SCR-FRM-12',
    'SCR-CMP-04',
    'An ordinary welcome left a lasting impression. How did the guest choose to say thank you?',
  ],
  [
    'SCR-CMP-01',
    'SCR-PAL-04',
    'Both writers want to stay where they are without offending someone offering a new place.',
  ],
  [
    'SCR-CMP-05',
    'SCR-PAL-09',
    'A shared detail can speak to one person even when everyone can read the letter.',
  ],
  [
    'SCR-CMP-06',
    'SCR-CST-04',
    'Some things are hard to measure in coins. What did you put on paper instead?',
  ],
  [
    'SCR-CMP-07',
    'SCR-MTN-01',
    'How can someone picture a taste or a texture when they have never experienced it?',
  ],
  [
    'SCR-CMP-11',
    'SCR-PAL-10',
    'The writer must say the words aloud later. What would help them remember where to start?',
  ],
  [
    'SCR-MTN-05',
    'SCR-FRM-06',
    'Worry about someone’s plans can sit alongside a practical sign of support.',
  ],
  [
    'SCR-MTN-09',
    'SCR-PAL-12',
    'Someone remembers a small kindness after many years. What detail survived?',
  ],
  [
    'SCR-MTN-10',
    'SCR-CST-02',
    'When someone has to wait for your return, who can help them in the meantime?',
  ],
  [
    'SCR-MTN-12',
    'SCR-PAL-05',
    'A story or a taste can stand in for a name when you want to find someone again.',
  ],
  [
    'SCR-CST-05',
    'SCR-PAL-05',
    'On one side of a bowl of soup is the person who made it. What does the other person want to say?',
  ],
  ['SCR-CST-12', 'SCR-OAS-06', 'Who does the host hope will be at the table when the door opens?'],
  [
    'SCR-MKT-01',
    'SCR-MTN-04',
    'How did you ask a friend to put something right without hurting the friendship?',
  ],
  [
    'SCR-MKT-09',
    'SCR-OAS-04',
    'A writer repeats the same claim. Which small everyday details might tell the reader more?',
  ],
  [
    'PET-CST-2',
    'PET-MKT-3',
    'Space on a quay and space in a yard both depend on who needs to pass through and when.',
  ],
  [
    'WRK-BAK-1',
    'PET-PAL-3',
    'A person in a queue may prefer to ask for something quietly. How did you help without asking them to explain?',
  ],
  ['WRK-GRO-3', 'PET-LIB-1', 'Which places have enough light to do the work someone has in mind?'],
  ['SCR-OAS-08', 'JOU-FRM-6', 'Both letters and stories can help us identify an old tree.'],
  [
    'WRK-POT-2',
    'PET-PAL-5',
    'Changing an everyday object for one person can be a reason to send thanks.',
  ],
  ['WRK-POT-3', 'PET-CMP-6', 'A family and its belongings are different ways of counting.'],
  ['WRK-POT-5', 'PET-OAS-2', 'A careful measurement can tell you if there is room.'],
  [
    'WRK-POT-6',
    'PET-PAL-4',
    'Two people can sign the same card and have entirely different ideas in mind.',
  ],
  ['WRK-POT-8', 'JOU-LIB-4', 'People can worry about damaging things they care about.'],
  [
    'WRK-WEA-2',
    'PET-CST-2',
    'A narrow space is easier to use once everyone knows where they can pass.',
  ],
  [
    'WRK-WEA-4',
    'PET-MKT-2',
    'The small sounds that disturb somebody else can be hard to notice yourself.',
  ],
  [
    'WRK-WEA-7',
    'PET-MKT-6',
    'Think back to a time you needed a precise measurement to make a comparison.',
  ],
  ['WRK-GRO-1', 'PET-OAS-5', 'A new tree needs time before anyone can rest in its shade.'],
  ['WRK-GRO-2', 'JOU-PAL-6', 'An everyday habit helps keep a key where someone will remember it.'],
  ['WRK-GRO-4', 'PET-PAL-1', 'When a garden is damaged, who can help change the daily routine?'],
  [
    'WRK-FIS-1',
    'PET-MKT-1',
    'What is the right size for someone else? Sometimes more than enough is too much.',
  ],
  [
    'WRK-FIS-3',
    'JOU-MTN-1',
    'The person waiting for food may have a particular need. What question would you ask before you set out?',
  ],
  [
    'WRK-JOI-4',
    'PET-MTN-1',
    'How do you describe the condition of something a household depends on?',
  ],
  [
    'WRK-JOI-5',
    'PET-LIB-5',
    'Sometimes you can leave space beside an object to protect it from damage.',
  ],
  [
    'WRK-JOI-6',
    'PET-LIB-4',
    'Before counting the seats around a table, check whether all of them can be used.',
  ],
  [
    'WRK-BIN-2',
    'PET-PAL-4',
    'When two accounts are put together, how do you tell where each one begins?',
  ],
  [
    'WRK-BIN-4',
    'PET-CST-5',
    'Someone else needed a record that would survive a trip on the water.',
  ],
  ['WRK-BIN-5', 'PET-MKT-3', 'Order can matter differently to each person involved.'],
  [
    'WRK-BIN-6',
    'PET-PAL-3',
    'An everyday task can be difficult to perform with one hand. Ask what would help.',
  ],
  [
    'WRK-BIN-7',
    'PET-MTN-4',
    'What order makes the most sense to someone who will read the record?',
  ],
  [
    'WRK-GUI-4',
    'JOU-PAL-5',
    'Sometimes the most useful thing you can offer another walker is a pause.',
  ],
  ['WRK-BAK-4', 'JOU-LIB-4', 'Ask about a drawing before guessing what the artist meant to show.'],
  [
    'WRK-BAK-7',
    'JOU-MKT-3',
    'You have used your senses before to describe the difference between two samples.',
  ],
  [
    'JOU-PAL-1',
    'PET-OAS-1',
    'Sending word to a family about school can matter as much as making a decision.',
  ],
  ['JOU-OAS-5', 'PET-OAS-2', 'Who looks after the water and who needs a way to get to it?'],
  [
    'JOU-FRM-1',
    'PET-OAS-3',
    'Remember how a walk beside water changed what you could see on paper.',
  ],
  [
    'WRK-GUI-1',
    'PET-OAS-4',
    'An earlier pause could also help people who are walking at different speeds.',
  ],
  [
    'JOU-PAL-5',
    'PET-OAS-5',
    'Think of the walker who saw how far apart two resting places really were.',
  ],
  [
    'WRK-FIS-6',
    'PET-OAS-6',
    'Before accepting a shared account, check if everyone has been heard.',
  ],
  ['JOU-CST-5', 'PET-LIB-1', 'Light was also important for an evening walk by the water.'],
  ['JOU-MTN-2', 'PET-LIB-2', 'A person who needs help might appreciate the chance to ask quietly.'],
  ['WRK-JOI-7', 'PET-LIB-3', 'A familiar mark on an object can mean a great deal to one family.'],
  [
    'WRK-JOI-1',
    'PET-LIB-4',
    'Sometimes a request for a chair is a reason to ask about the table as well.',
  ],
  [
    'JOU-LIB-5',
    'PET-LIB-5',
    'A reader once left directions in a margin. How would someone else find them?',
  ],
  ['WRK-POT-7', 'PET-LIB-6', 'You had the chance to check a name before it became permanent.'],
  [
    'JOU-FRM-3',
    'PET-MKT-1',
    'The miller and the grain merchant both need to compare one batch with another.',
  ],
  ['JOU-CST-5', 'PET-MKT-2', 'Try describing a place by what you hear from the street.'],
  [
    'JOU-CMP-4',
    'PET-MKT-3',
    'Good questions can help a seller put a case in words before leaving the stall.',
  ],
  ['JOU-LIB-1', 'PET-MKT-4', 'A mill can be a good place to meet someone before making a sale.'],
  [
    'WRK-FIS-6',
    'PET-MKT-5',
    'The witnesses on the water also had to separate what they saw from what they guessed.',
  ],
  ['JOU-MKT-2', 'PET-MKT-6', 'The weight of a bag matters when you ask about a price.'],
  ['JOU-PAL-4', 'PET-FRM-1', 'People using a bridge know things that are missing from a map.'],
  ['JOU-OAS-5', 'PET-FRM-2', 'Ask someone close to the water how people use it.'],
  ['JOU-PAL-3', 'PET-FRM-3', 'A garden owner can help explain how to tell one plant from another.'],
  ['JOU-MKT-4', 'PET-FRM-4', 'A person asking for time might prefer to discuss it in private.'],
  ['JOU-PAL-4', 'PET-FRM-5', 'Who regularly walks the road the planner is drawing?'],
  [
    'JOU-OAS-2',
    'PET-FRM-6',
    'Two people can count the same things and still get different results.',
  ],
  [
    'JOU-FRM-6',
    'PET-CMP-1',
    'A remembered story and a real place can be linked without assuming everything happened as told.',
  ],
  [
    'JOU-OAS-5',
    'PET-CMP-2',
    'Think again about which person needs to hear about a source of water.',
  ],
  ['JOU-PAL-4', 'PET-CMP-3', 'The people who live there can tell you where the map falls short.'],
  ['JOU-LIB-3', 'PET-CMP-4', 'A school can make a lesson from what each pupil has to say.'],
  [
    'JOU-CST-4',
    'PET-CMP-5',
    'A small object or a detail from a walk can bring the words of a whole sentence back.',
  ],
  ['JOU-FRM-4', 'PET-CMP-6', 'A count is more useful when you know exactly who was included.'],
  ['WRK-FIS-4', 'PET-MTN-1', 'What information did the owner need about a worn net?'],
  [
    'JOU-LIB-2',
    'PET-MTN-2',
    'The number of objects on a list can differ from the number of people involved.',
  ],
  ['JOU-CST-3', 'PET-MTN-3', 'Remember the tree someone chose to leave standing.'],
  ['JOU-MTN-4', 'PET-MTN-4', 'A visit to a clinic takes time in both directions.'],
  ['WRK-BAK-5', 'PET-MTN-5', 'A missing part of an order can hide in the last few words.'],
  ['JOU-CMP-1', 'PET-MTN-6', 'Who made a mark against the job, and when did they put it there?'],
  [
    'JOU-OAS-5',
    'PET-CST-1',
    'Something important to other people may grow or live beside a source of water.',
  ],
  ['JOU-CMP-1', 'PET-CST-2', 'Moving a whole camp also called for deciding what to move first.'],
  ['WRK-GRO-5', 'PET-CST-3', 'Dates for a natural event can shift from one season to the next.'],
  ['JOU-PAL-1', 'PET-CST-4', 'A place at school matters only if the pupil can get there.'],
  [
    'JOU-PAL-2',
    'PET-CST-5',
    'Two people looking at one inscription can come back with different readings.',
  ],
  ['WRK-POT-7', 'PET-CST-6', 'Check how the owner spells a name before it is set down for good.'],
  ['PET-MKT-2', 'PET-PAL-1', 'The place people gather can matter more than what they are doing.'],
  [
    'PET-LIB-4',
    'PET-PAL-2',
    'Try asking why an extra chair would make a difference to the people at the table.',
  ],
  [
    'WRK-BIN-3',
    'PET-PAL-3',
    'What can you help with while leaving a person’s private matters alone?',
  ],
  ['WRK-GRO-7', 'PET-PAL-4', 'One family can have two different plans for a shared space.'],
  ['PET-LIB-4', 'PET-PAL-5', 'Remember the difference two seats can make to a group of readers.'],
  ['WRK-BIN-1', 'PET-PAL-6', 'Sometimes the words that belong on a page are still to come.'],
  [
    'WRK-WEA-1',
    'JOU-FRM-1',
    'A different side of the water can change what belongs in a picture of the road.',
  ],
  [
    'WRK-WEA-5',
    'JOU-FRM-2',
    'A small object can carry memories. Which detail mattered most to its owner?',
  ],
  [
    'WRK-POT-4',
    'JOU-FRM-3',
    'Think of the way someone described a familiar object that was difficult to replace.',
  ],
  [
    'WRK-FIS-7',
    'JOU-FRM-4',
    'Sharing out a catch also meant checking that everyone had been counted.',
  ],
  ['WRK-BAK-5', 'JOU-FRM-5', 'Half a sentence can leave you guessing what the speaker meant.'],
  ['WRK-FIS-6', 'JOU-FRM-6', 'Where does a story leave room for what we can actually see?'],
  [
    'WRK-JOI-8',
    'JOU-CMP-1',
    'A simple way to help a borrowed object find its way home might also work here.',
  ],
  [
    'WRK-POT-1',
    'JOU-CMP-2',
    'Who was carrying the water, and what happened when they poured it out?',
  ],
  [
    'WRK-GUI-6',
    'JOU-CMP-3',
    'Think about the little clues on the path that made someone ask a question.',
  ],
  [
    'WRK-GRO-6',
    'JOU-CMP-4',
    'How can you describe a product in terms that you and a customer can agree on?',
  ],
  ['WRK-BAK-8', 'JOU-CMP-5', 'A present sometimes needs words to explain why you left it.'],
  ['WRK-GUI-2', 'JOU-CMP-6', 'You can remember a road and still have trouble recognising it.'],
  [
    'WRK-FIS-8',
    'JOU-MTN-1',
    'There was also a household waiting to hear what would be on the table.',
  ],
  [
    'WRK-BIN-8',
    'JOU-MTN-2',
    'Can you offer help without asking someone to tell you a private matter?',
  ],
  [
    'WRK-GRO-5',
    'JOU-MTN-3',
    'Think of the way someone planned a visit around things that happen in their own time.',
  ],
  [
    'WRK-FIS-2',
    'JOU-MTN-4',
    'Keep the things you have observed separate from the things you can only guess.',
  ],
  [
    'JOU-LIB-6',
    'JOU-MTN-5',
    'You walked quietly with someone who needed time to find the right words.',
  ],
  [
    'WRK-JOI-2',
    'JOU-MTN-6',
    'Someone else had to describe a doorway from memory. What was on the outside?',
  ],
  [
    'WRK-GUI-3',
    'JOU-CST-1',
    'A change on the road can force a new return time. How did you explain it?',
  ],
  [
    'WRK-BAK-6',
    'JOU-CST-2',
    'Think of the care it took to deliver two identical orders to separate families.',
  ],
  [
    'WRK-GRO-7',
    'JOU-CST-3',
    'More than one person can have a reason to want a tree in a particular spot.',
  ],
  [
    'WRK-WEA-6',
    'JOU-CST-4',
    'Which words let you picture an object that someone else was holding?',
  ],
  [
    'WRK-GUI-5',
    'JOU-CST-5',
    'A guide and a walker once agreed which parts of a walk were worth describing.',
  ],
  [
    'WRK-BAK-5',
    'JOU-CST-6',
    'You can put the part of a message you know into words, and leave a space for the rest.',
  ],
  [
    'WRK-BAK-8',
    'JOU-PAL-1',
    'The right words can matter as much as the thing you deliver with them.',
  ],
  [
    'WRK-POT-7',
    'JOU-PAL-2',
    'A single mark can change the reading. How did you check it with the writer?',
  ],
  [
    'WRK-GRO-8',
    'JOU-PAL-3',
    'Seeds are easier to identify with the help of someone who knows the garden.',
  ],
  ['JOU-FRM-1', 'JOU-PAL-4', 'It can take a walk to notice things that a drawing leaves out.'],
  [
    'WRK-GUI-1',
    'JOU-PAL-5',
    'Think of what made the same distance feel different to several people.',
  ],
  [
    'WRK-BIN-3',
    'JOU-PAL-6',
    'A key without its lock, a lock without its key. What can we ask without asking too much?',
  ],
  [
    'WRK-FIS-5',
    'JOU-LIB-1',
    'A sheet of paper by the water. Think about the lesson with a notebook by the pier.',
  ],
  [
    'WRK-BIN-4',
    'JOU-LIB-1',
    'Rain on the road, spray on a boat. Which part of the page needed protecting?',
  ],
  [
    'WRK-BAK-3',
    'JOU-LIB-2',
    'One number counted what you had. The other counted what people needed.',
  ],
  [
    'WRK-WEA-8',
    'JOU-LIB-3',
    'Several people contributed to one piece of work. How did you leave room for everyone?',
  ],
  [
    'WRK-JOI-7',
    'JOU-LIB-4',
    'A drawing can mean a great deal to its owner even when the paint has run.',
  ],
  ['WRK-GUI-8', 'JOU-LIB-5', 'A route can read differently on the way back.'],
  [
    'WRK-GUI-7',
    'JOU-LIB-6',
    'Another walker wanted silence. Think about how you asked what they preferred.',
  ],
  ['WRK-BAK-6', 'JOU-MKT-1', 'A delivery time can explain why a door is open.'],
  ['WRK-GRO-6', 'JOU-MKT-2', '“Sour” and “heavy” both need a comparison.'],
  [
    'WRK-WEA-3',
    'JOU-MKT-3',
    'Words for colour are easier to find with something beside the sample.',
  ],
  ['WRK-FIS-4', 'JOU-MKT-4', 'A written agreement helped two people remember who owed what.'],
  ['WRK-WEA-6', 'JOU-MKT-5', 'Both visitors noticed a detail in something they saw only briefly.'],
  [
    'WRK-FIS-7',
    'JOU-MKT-6',
    'You had to share things between households and keep track of the count.',
  ],
  [
    'WRK-BAK-2',
    'JOU-OAS-1',
    'Think of a previous traveller faced with carrying more than he wanted.',
  ],
  [
    'WRK-GRO-7',
    'JOU-OAS-2',
    'The place you start changes what you count. Think of the tree between two paths.',
  ],
  ['WRK-WEA-1', 'JOU-OAS-3', 'Three landmarks can become three simple marks.'],
  [
    'WRK-JOI-3',
    'JOU-OAS-4',
    'Keeping the surprise can be as important as getting the parcel there.',
  ],
  [
    'WRK-GRO-8',
    'JOU-OAS-5',
    'The people living by the water know things that a map cannot tell us.',
  ],
  ['WRK-WEA-5', 'JOU-OAS-6', 'A place or a pattern can remind someone of a sister.'],
];
const neighbours = new Map();
for (const [a, b, reason] of pairs) {
  for (const [id, peer] of [
    [a, b],
    [b, a],
  ]) {
    if (!neighbours.has(id)) neighbours.set(id, []);
    neighbours.get(id).push({ id: peer, reason });
  }
}
export function connections(id, entries, pending = false) {
  const found = [];
  for (const { id: peer, reason } of neighbours.get(id) || []) {
    const request = requestsById.get(peer);
    const entry = entries?.[peer];
    if (!request || (request.source && !(entry?.step >= ASK))) continue;
    if (pending ? !entry || entry.step === ASK : entry?.step >= DONE && request.paths[entry.choice])
      found.push({ request, entry, reason });
  }
  return found;
}
export function earlierRequest(id, entries) {
  return connections(id, entries)[0] || null;
}
