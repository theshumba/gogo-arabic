// Each arrival follows a different local transport route. The marker is an
// optional find on that route. Its clue comes from the port's two yards.
export const lanes = [
  [
    [11, 9],
    [18, 8],
    'Follow the mill race to the orchard bridge.',
    'A pear with two leaves has caught on the sill. A schoolchild has written both street names on a label.',
    'Two-leaf pear label',
  ],
  [
    [7, 10],
    [8, 6],
    'Look down from the higher of the reed bridges.',
    'A basket is lodged between the beams. Under the lid, a little fern has taken root.',
    'Basket weave rubbing',
  ],
  [
    [19, 10],
    [8, 9],
    'Walk around the spring to its west lip.',
    'Seven blue tiles mark the old water line. The eighth lies higher, with a date scratched into it.',
    'Waterline rubbing',
  ],
  [
    [7, 9],
    [15, 8],
    'Find the narrow place where the tracks cross the ice.',
    'The paths cross here. Half a wooden snow gauge survives beneath the boards.',
    'Snow gauge rubbing',
  ],
  [
    [17, 9],
    [11, 14],
    'Take the long pier to the tip on the west.',
    'A length of sail thread measures the daily tide against the last post.',
    'Tide thread',
  ],
  [
    [10, 8],
    [17, 12],
    'Follow the red tiles around the cooling basin.',
    'The final tile has six squares of glaze. They match the samples laid out to cool.',
    'Glaze test print',
  ],
  [
    [15, 9],
    [19, 8],
    'Look for the grain gate where the footpath meets the canal.',
    'Every year someone ties another sheaf to this post. This year there is a ribbon too.',
    'Seed ribbon',
  ],
  [
    [13, 9],
    [12, 13],
    'Follow the inner rail to the lamp crossing.',
    'A trolley plate gives the width of the old arch. Someone has copied it in chalk.',
    'Railway tracing',
  ],
  [
    [11, 10],
    [17, 11],
    'Look between the kite terrace and the southern cloud bank.',
    'In a fold of cloth is a paper vane. The first pilot marked the wind on both sides.',
    'Folded vane',
  ],
  [
    [14, 8],
    [15, 12],
    'Find the night lamps above the southern arcade.',
    'The lamp glass is etched with a tiny clock. It shows the hour the printers first opened.',
    'Clock impression',
  ],
  [
    [13, 9],
    [10, 8],
    'Find the crossing beside the freight signal.',
    'There are two rows of punch marks here. The lower one shows the old railway timetable.',
    'Punched timetable',
  ],
  [
    [15, 9],
    [17, 7],
    'Find the narrowest walkway towards the transit office.',
    'A narrow silver strip throws a beam onto the old gallery mark. It moves as the ring turns.',
    'Sun chart',
  ],
];
// 0 pavement, 1 water/ice/sky/track, 2 traversable span, 3 rock or planting.
export function terrain(c, x, y) {
  switch (c) {
    case 0: {
      // elbow of the mill stream, tail-race along the orchard
      if (x === 18 || x === 19) return y === 8 || y === 14 ? 2 : 1;
      if ((y === 4 && x > 19) || (x > 23 && y < 4)) return 1;
      return (x < 4 && y > 10) || (x > 22 && y > 10) ? 3 : 0;
    }
    case 1: {
      // braided wet woodland
      const a = y < 5 ? 7 : y < 10 ? 8 : 9;
      if (((x >= a - 1 && x <= a) || (x === a + 1 && y < 9)) && y !== 11)
        return y === 6 || y === 13 ? 2 : 1;
      if (
        (x < 7 && y < 5) ||
        (x < 5 && y > 15) ||
        (x > 18 && y < 3) ||
        (x > 22 && y >= 10 && y < 13)
      )
        return 1;
      return (y === 3 && x > 12) || (x > 23 && y === 6) ? 3 : 0;
    }
    case 2: {
      // terraced basin cut out of the old salt flats
      if (((x - 11) / 2.7) ** 2 + ((y - 10) / 2.55) ** 2 < 1) return 1;
      if (x < 4 || (x >= 24 && y < 6) || (x + y < 13 && y >= 8)) return 3;
      return 0;
    }
    case 3: {
      // crooked glacier and the pass to its east
      const p = y <= 6 ? 17 : y <= 9 ? 15 : y <= 11 ? 16 : y <= 14 ? 14 : 12;
      if (x === p || x === p + 1 || (x === p - 1 && y < 7)) return y === 8 || y === 13 ? 2 : 1;
      return (x < 7 && y < 10) || (x > 22 && y < 7) || (y > 14 && x > 17) ? 3 : 0;
    }
    case 4: {
      // working harbour with long fingers between the moorings
      if (x < 4 || (x >= 24 && y > 11) || y > 15 || y < 3) return 1;
      if (y >= 11 && x > 9 && x < 17) return (x === 11 || x === 12) && y <= 14 ? 2 : 1;
      if (x > 16 && x < 20 && y < 7) return 1;
      return y === 4 && x < 10 ? 3 : 0;
    }
    case 5: {
      // sheltered kilns by an angular settling pool
      if ((x >= 18 && x < 22 && y >= 9 && y <= 11) || (x === 21 && y >= 12 && y < 15)) return 1;
      return (y > 13 && x >= 9 && x < 16) ||
        (x < 4 && y < 10) ||
        (x > 24 && y > 9) ||
        (x < 12 && y === 3)
        ? 3
        : 0;
    }
    case 6: {
      // irrigation comes down from the northern boundary
      if (x === 19 && y < 12) return y === 8 ? 2 : 1;
      if ((y < 4 && x > 12) || (y === 9 && x < 6) || (x < 4 && y < 13)) return 1;
      return (y === 14 && x < 12) || (x > 21 && y > 11) || (y === 4 && x > 8 && x < 16) ? 3 : 0;
    }
    case 7: {
      // rail line in a cut, with a sidetrack below the lamps
      if (x === 11 || x === 12) return y === 7 || y === 13 ? 2 : 1;
      if ((y === 15 || y === 16) && x > 12) return 1;
      return (x > 22 && y < 6) ||
        (x < 4 && y > 6) ||
        (x < 11 && y < 3) ||
        (x === 20 && y > 8 && y < 12)
        ? 3
        : 0;
    }
    case 8: {
      // cloud terraces, a single projecting walk
      if (2 * x + y < 11 || (x < 4 && y > 10) || (x > 24 && y > 8) || y > 15 || (x > 24 && y < 6))
        return 1;
      if (x >= 16 && x <= 18 && y >= 10) return y === 11 || y === 14 ? 2 : 1;
      if (y < 4 && x > 8 && x < 17) return 1;
      return x === 4 && y > 7 && y < 11 ? 3 : 0;
    }
    case 9: {
      // arcades step down towards the canal on the waterfront
      if ((y >= 15 && x < 17) || (y > 13 && x < 4) || (y < 6 && x >= 23)) return 1;
      if (y === 10 && x >= 9 && x <= 19) return x === 11 || x === 17 ? 2 : 1;
      return (x <= 3 && y > 9) ||
        (x > 19 && y < 3) ||
        (x > 22 && y > 6) ||
        (x >= 6 && x <= 9 && y < 7)
        ? 3
        : 0;
    }
    case 10: {
      // freight fork, central crossing and southern terminus
      if (x === 10 || x === 11 || (x === 12 && y < 8)) return y === 8 || y === 14 ? 2 : 1;
      if ((y < 3 && x >= 12) || (x >= 24 && y >= 10)) return 1;
      return (x >= 3 && x < 6 && y > 6 && y < 10) ||
        (x === 18 && y >= 4 && y < 7) ||
        (x > 19 && y > 14)
        ? 3
        : 0;
    }
    case 11: {
      // a habitat gallery on the edge of an orbital ring
      if (((x - 14) / 14) ** 2 + ((y - 9) / 8.5) ** 2 > 1) return 1;
      if (x >= 16 && x <= 18 && y > 3 && y < 12) return y === 7 || y === 11 ? 2 : 1;
      if (x > 7 && x < 11 && y > 3 && y < 7) return 1;
      return y >= 15 && x >= 10 && x < 16 ? 3 : 0;
    }
    default:
      return 0;
  }
}
