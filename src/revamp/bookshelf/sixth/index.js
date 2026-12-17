// One complete short edition per catalogue card.
export const editions = [
  [
    'SHE-6-01|Library|The index|الْفِهْرِسُ|Salma|Pen|I read a title aloud and a man at the window turned round. Remind me to ask him what I should write in the space for the author.',
    4088,
    true,
    () => import('./indexOfBooks.js'),
  ],
  [
    "SHE-6-02|Library|The interpreter's notebook|دَفْتَرُ الْمُتَرْجِمَةِ|Manal|Thread|I draw three short lines on every page. One each for what I heard and what I said. My daughter decided what to put on the third.",
    4863,
    true,
    () => import('./notebook.js'),
  ],
];
export const opening = {
  'SHE-6-01':
    'Keep a finger on the entry for 714. Which of its odd details would you need if you had to move it?',
  'SHE-6-02':
    'Pin one promise, one doubt and one number. Look for a sentence that passes through Manal’s hands twice.',
};
