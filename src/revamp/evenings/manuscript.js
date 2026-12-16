// A manuscript is a small fixed form. Keep the author's punctuation intact.
// Source lines, answers, their distractors and a quote all live in one place.
import { storyId } from './log.js';
import { mix } from '../study/text.js';

export function readVolume(world, groups, notes) {
  return groups.flatMap((group) =>
    group
      .trim()
      .split('\n\n')
      .map((chapter) => {
        const rows = chapter.split('\n').map((line) => line.split('|'));
        if (rows.length !== 19) throw Error('Incomplete evening in ' + world + ' ' + rows[0][0]);
        const [[n, title, teller, listener, aim], terms] = rows;
        const number = Number(n),
          id = storyId(number, world);
        const words = [0, 3, 6].map((i) => ({
          ar: terms[i],
          read: terms[i + 1],
          en: terms[i + 2],
        }));
        const pages = rows.slice(2, 10).map(([ar, en]) => ({ ar, en }));
        const turns = rows
          .slice(10, 16)
          .map(([ar, en, a, b, c, answer, swap, wrong, repair], i) => ({
            question: { ar, en },
            ar: [a, b, c].join(' '),
            en: answer,
            choices: [a, b, c, wrong],
            swap: Number(swap),
            repair,
            order: mix(['0', '1', '2', '3'], id + ':' + i),
          }));
        const [ref, quote, goal] = rows[16],
          page = Number(ref) - 1;
        const pool = pages
          .map((_, i) => i)
          .filter((i) => i !== page && !pages[i].ar.includes(quote));
        const note = notes[number - 1];
        const { claims, sequence, voices, path, manifest, edits } = note;
        const options = mix(
          claims || sequence || voices || path || manifest || edits
            ? [0, 1, 2]
            : [page, ...mix(pool, id).slice(0, 2)],
          id + ':evidence'
        );
        if (sequence && options.join('') === '012') options.reverse();
        const proof = {
          page,
          quote,
          goal,
          note,
          method: edits
            ? 'amend'
            : manifest
              ? 'file'
              : path
                ? 'relay'
                : voices
                  ? 'speaker'
                  : 'prove',
          right: edits
            ? edits.flatMap((edit) => [edit.part, edit.right])
            : manifest
              ? manifest.map((p) => p.right)
              : path
                ? path.map((p) => p.right)
                : voices
                  ? mix([0, 1, 2], id + ':speaker')
                  : sequence
                    ? '012'
                    : claims
                      ? 0
                      : page,
          heading: edits
            ? 'Above the line'
            : manifest
              ? 'Quay register'
              : path
                ? note.home
                  ? 'Between the lines'
                  : 'Terrace call'
                : voices
                  ? 'At the fire'
                  : sequence
                    ? 'Field notes'
                    : claims
                      ? 'Witness account'
                      : 'Find the line',
          options,
        };
        const endings = rows.slice(17).map(([ar, en, reply, meaning, consequence]) => ({
          ar,
          en,
          reply,
          meaning,
          consequence,
        }));
        return {
          world,
          id,
          number,
          title,
          teller,
          listener,
          aim,
          words,
          pages,
          turns,
          proof,
          endings,
        };
      })
  );
}
