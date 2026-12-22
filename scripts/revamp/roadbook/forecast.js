// Earlier snapshots use one writer for each row. A solo run finishes the rows in turn.
// Estimates are planning ranges for the current adaptations in minutes per title.
// Nothing here is a reading-time estimate or a measurement of someone's play.
globalThis.harbourForecast = function harbourForecast({ work, writing, writers = 4 }) {
  if (!work || !writing || work.length !== 6) return null;
  const [fifth, sixth, seventh, circles, hearings, investigations] = work;
  const serials = writing[2][2] - 216;
  const tasks = [
    [
      ['Hearings', 48 - hearings, 8, 14],
      ['Investigations', 24 - investigations, 30, 60],
    ],
    [
      ['Grade 5', 20 - fifth, 35, 60],
      ['Circles', 24 - circles, 12, 25],
    ],
    [['Grade 6', 20 - sixth, 20, 40]],
    [
      ['Serials', 48 - serials, 15, 30],
      ['Grade 7', 20 - seventh, 30, 55],
    ],
  ];
  const books = 80 + fifth + sixth + seventh + circles;
  const classics = 12 - (writing[4][2] - books);
  const limits = [20, 20, 20, 24, 48, 24, 48, 12];
  if (
    [...work, serials, classics].some(
      (n, i) => !Number.isSafeInteger(n) || n < 0 || n > limits[i]
    ) ||
    writing[8][2] !== 120 + hearings + investigations
  )
    return null;
  const lanes = tasks.map((queue) => {
    const minutes = (i) => queue.reduce((sum, task) => sum + task[1] * task[i], 0);
    const count = queue.reduce((sum, task) => sum + task[1], 0);
    return { queue, count, low: minutes(2), high: minutes(3) };
  });
  const count = lanes.reduce((sum, row) => sum + row.count, 0);
  if (writers !== 1 && writers !== 4) return null;
  const total = (key) =>
    writers === 1
      ? lanes.reduce((sum, row) => sum + row[key], 0)
      : Math.max(...lanes.map((row) => row[key]));
  return { lanes, low: total('low'), high: total('high'), count, classics, writers };
};
