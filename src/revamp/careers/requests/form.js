// Spoken readings use a pause at the end of each sentence. These are
// draft lessons for review. There are no recorded sentences in this pack.
export function line(ar, tr, en) {
  return { ar, tr, en };
}
export function path(station, benefit, ask, answer, write, reply, kept) {
  return { station, benefit, ask, answer, write, reply, kept };
}
export function again(job, station, situation, speech, question, reason) {
  return { job, station, situation, speech, question, reason };
}
export function request(
  id,
  world,
  job,
  kind,
  word,
  source,
  title,
  client,
  setup,
  speech,
  left,
  right,
  echo,
  closings
) {
  const family = { WRK: 'Trades', SCR: 'Letters', JOU: 'Journeys', PET: 'Petitions' }[
    id.split('-')[0]
  ];
  return {
    id,
    world,
    job,
    kind,
    word,
    source,
    title,
    client,
    setup,
    speech,
    paths: [left, right],
    echo,
    family,
    ...(closings ? { closings } : {}),
  };
}
export function dialogue(r) {
  return [r.speech, ...r.paths.flatMap((p) => [p.ask, p.answer, p.write, p.reply]), r.echo.speech];
}
