// Every row is a writing desk. Work on a desk is sequential, desks run together.
// Estimates are planning ranges for the current adaptations in minutes per title.
// Nothing here is a reading-time estimate or a measurement of someone's play.
globalThis.harbourForecast = function harbourForecast({ work, writing }) {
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
  const low = Math.max(...lanes.map((row) => row.low));
  const high = Math.max(...lanes.map((row) => row.high));
  return { lanes, low, high, count, classics };
};
