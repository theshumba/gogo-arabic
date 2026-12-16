const SCREENS = [
  {
    "file": "01-oasis-overview.png",
    "title": "The Oasis",
    "description": "Six large districts joined by roads. A symbolic overview in the approved map style.",
    "group": "The Oasis",
    "width": 1280,
    "height": 768,
    "zoom": 2,
    "camera": [
      0,
      0
    ],
    "native": [
      640,
      384
    ],
    "full": true
  },
  {
    "file": "02-village-full-map.png",
    "title": "Palm Village · whole district",
    "description": "72 × 48 squares. Small working places linked by readable paths.",
    "group": "Palm Village",
    "width": 1152,
    "height": 768,
    "zoom": 1,
    "camera": [
      0,
      0
    ],
    "native": [
      1152,
      768
    ],
    "full": true
  },
  {
    "file": "03-village-phone.png",
    "title": "Palm Village · phone",
    "description": "The same spot, 22 × 12 squares visible at 2×.",
    "group": "Palm Village",
    "width": 704,
    "height": 384,
    "zoom": 2,
    "camera": [
      392,
      264
    ],
    "native": [
      352,
      192
    ],
    "full": false
  },
  {
    "file": "04-village-laptop.png",
    "title": "Palm Village · laptop",
    "description": "The same spot, 30 × 19 squares visible at 3×.",
    "group": "Palm Village",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      328,
      208
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "05-village-monitor.png",
    "title": "Palm Village · monitor",
    "description": "The same spot, 40 × 22 squares visible at 4×.",
    "group": "Palm Village",
    "width": 2560,
    "height": 1408,
    "zoom": 4,
    "camera": [
      248,
      184
    ],
    "native": [
      640,
      352
    ],
    "full": false
  },
  {
    "file": "06-village-moment-1.png",
    "title": "The little home lane",
    "description": "A shaded courtyard, a folded rug and a neighbour who knows your name.",
    "group": "Palm Village",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      0,
      136
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "07-village-moment-2.png",
    "title": "Water for the kitchen garden",
    "description": "The pond, kitchen plots and hen yard are part of everyday village life.",
    "group": "Palm Village",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      608,
      344
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "08-village-interior.png",
    "title": "Home above the little lane",
    "description": "A connected interior at laptop size, with clear walking space around the work.",
    "group": "Palm Village",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      0,
      0
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "09-groves-full-map.png",
    "title": "The Palm Groves · whole district",
    "description": "72 × 48 squares. Small working places linked by readable paths.",
    "group": "The Palm Groves",
    "width": 1152,
    "height": 768,
    "zoom": 1,
    "camera": [
      0,
      0
    ],
    "native": [
      1152,
      768
    ],
    "full": true
  },
  {
    "file": "10-groves-phone.png",
    "title": "The Palm Groves · phone",
    "description": "The same spot, 22 × 12 squares visible at 2×.",
    "group": "The Palm Groves",
    "width": 704,
    "height": 384,
    "zoom": 2,
    "camera": [
      392,
      312
    ],
    "native": [
      352,
      192
    ],
    "full": false
  },
  {
    "file": "11-groves-laptop.png",
    "title": "The Palm Groves · laptop",
    "description": "The same spot, 30 × 19 squares visible at 3×.",
    "group": "The Palm Groves",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      328,
      256
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "12-groves-monitor.png",
    "title": "The Palm Groves · monitor",
    "description": "The same spot, 40 × 22 squares visible at 4×.",
    "group": "The Palm Groves",
    "width": 2560,
    "height": 1408,
    "zoom": 4,
    "camera": [
      248,
      232
    ],
    "native": [
      640,
      352
    ],
    "full": false
  },
  {
    "file": "13-groves-moment-1.png",
    "title": "The harvest belongs together",
    "description": "Dates, sacks and a waiting cart sit beside the storehouse.",
    "group": "The Palm Groves",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      464,
      200
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "14-groves-moment-2.png",
    "title": "From young palms to full baskets",
    "description": "Young trees grow beside the older grove, with a crossing for every working path.",
    "group": "The Palm Groves",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      0,
      376
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "15-groves-interior.png",
    "title": "The date storehouse",
    "description": "A connected interior at laptop size, with clear walking space around the work.",
    "group": "The Palm Groves",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      0,
      0
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "16-spring-full-map.png",
    "title": "The Spring · whole district",
    "description": "72 × 48 squares. Small working places linked by readable paths.",
    "group": "The Spring",
    "width": 1152,
    "height": 768,
    "zoom": 1,
    "camera": [
      0,
      0
    ],
    "native": [
      1152,
      768
    ],
    "full": true
  },
  {
    "file": "17-spring-phone.png",
    "title": "The Spring · phone",
    "description": "The same spot, 22 × 12 squares visible at 2×.",
    "group": "The Spring",
    "width": 704,
    "height": 384,
    "zoom": 2,
    "camera": [
      400,
      96
    ],
    "native": [
      352,
      192
    ],
    "full": false
  },
  {
    "file": "18-spring-laptop.png",
    "title": "The Spring · laptop",
    "description": "The same spot, 30 × 19 squares visible at 3×.",
    "group": "The Spring",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      336,
      40
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "19-spring-monitor.png",
    "title": "The Spring · monitor",
    "description": "The same spot, 40 × 22 squares visible at 4×.",
    "group": "The Spring",
    "width": 2560,
    "height": 1408,
    "zoom": 4,
    "camera": [
      256,
      16
    ],
    "native": [
      640,
      352
    ],
    "full": false
  },
  {
    "file": "20-spring-moment-1.png",
    "title": "Khadija on the herb bank",
    "description": "The healer works on dry land beside her enclosed herb garden.",
    "group": "The Spring",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      0,
      248
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "21-spring-moment-2.png",
    "title": "The quiet reed pond",
    "description": "A lower pond receives the stream, with a dry landing for collecting water.",
    "group": "The Spring",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      544,
      440
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "22-spring-interior.png",
    "title": "Behind the falling water",
    "description": "A connected interior at laptop size, with clear walking space around the work.",
    "group": "The Spring",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      0,
      0
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "23-souk-full-map.png",
    "title": "The Souk · whole district",
    "description": "72 × 48 squares. Small working places linked by readable paths.",
    "group": "The Souk",
    "width": 1152,
    "height": 768,
    "zoom": 1,
    "camera": [
      0,
      0
    ],
    "native": [
      1152,
      768
    ],
    "full": true
  },
  {
    "file": "24-souk-phone.png",
    "title": "The Souk · phone",
    "description": "The same spot, 22 × 12 squares visible at 2×.",
    "group": "The Souk",
    "width": 704,
    "height": 384,
    "zoom": 2,
    "camera": [
      392,
      320
    ],
    "native": [
      352,
      192
    ],
    "full": false
  },
  {
    "file": "25-souk-laptop.png",
    "title": "The Souk · laptop",
    "description": "The same spot, 30 × 19 squares visible at 3×.",
    "group": "The Souk",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      328,
      264
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "26-souk-monitor.png",
    "title": "The Souk · monitor",
    "description": "The same spot, 40 × 22 squares visible at 4×.",
    "group": "The Souk",
    "width": 2560,
    "height": 1408,
    "zoom": 4,
    "camera": [
      248,
      240
    ],
    "native": [
      640,
      352
    ],
    "full": false
  },
  {
    "file": "27-souk-moment-1.png",
    "title": "The first bread of the morning",
    "description": "The bread table faces the lane; the baker and customers stand beside it.",
    "group": "The Souk",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      0,
      200
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "28-souk-moment-2.png",
    "title": "Inside the caravanserai gate",
    "description": "Produce arrives at the yard while the camel rests beside its water.",
    "group": "The Souk",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      672,
      280
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "29-souk-interior.png",
    "title": "The bakery before the market opens",
    "description": "A connected interior at laptop size, with clear walking space around the work.",
    "group": "The Souk",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      0,
      0
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "30-scholars-full-map.png",
    "title": "The Scholars' Quarter · whole district",
    "description": "72 × 48 squares. Small working places linked by readable paths.",
    "group": "The Scholars' Quarter",
    "width": 1152,
    "height": 768,
    "zoom": 1,
    "camera": [
      0,
      0
    ],
    "native": [
      1152,
      768
    ],
    "full": true
  },
  {
    "file": "31-scholars-phone.png",
    "title": "The Scholars' Quarter · phone",
    "description": "The same spot, 22 × 12 squares visible at 2×.",
    "group": "The Scholars' Quarter",
    "width": 704,
    "height": 384,
    "zoom": 2,
    "camera": [
      400,
      256
    ],
    "native": [
      352,
      192
    ],
    "full": false
  },
  {
    "file": "32-scholars-laptop.png",
    "title": "The Scholars' Quarter · laptop",
    "description": "The same spot, 30 × 19 squares visible at 3×.",
    "group": "The Scholars' Quarter",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      336,
      200
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "33-scholars-monitor.png",
    "title": "The Scholars' Quarter · monitor",
    "description": "The same spot, 40 × 22 squares visible at 4×.",
    "group": "The Scholars' Quarter",
    "width": 2560,
    "height": 1408,
    "zoom": 4,
    "camera": [
      256,
      176
    ],
    "native": [
      640,
      352
    ],
    "full": false
  },
  {
    "file": "34-scholars-moment-1.png",
    "title": "Reading in the school garden",
    "description": "Four low desks leave a clear aisle and space for the teacher.",
    "group": "The Scholars' Quarter",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      0,
      280
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "35-scholars-moment-2.png",
    "title": "Books arrive at the library",
    "description": "A delivery cart, sorting table and quiet reading garden belong to one place.",
    "group": "The Scholars' Quarter",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      672,
      248
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "36-scholars-interior.png",
    "title": "Ibrahim's reading room",
    "description": "A connected interior at laptop size, with clear walking space around the work.",
    "group": "The Scholars' Quarter",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      0,
      0
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "37-caravan-full-map.png",
    "title": "The Caravan Road · whole district",
    "description": "80 × 52 squares. Small working places linked by readable paths.",
    "group": "The Caravan Road",
    "width": 1280,
    "height": 832,
    "zoom": 1,
    "camera": [
      0,
      0
    ],
    "native": [
      1280,
      832
    ],
    "full": true
  },
  {
    "file": "38-caravan-phone.png",
    "title": "The Caravan Road · phone",
    "description": "The same spot, 22 × 12 squares visible at 2×.",
    "group": "The Caravan Road",
    "width": 704,
    "height": 384,
    "zoom": 2,
    "camera": [
      456,
      272
    ],
    "native": [
      352,
      192
    ],
    "full": false
  },
  {
    "file": "39-caravan-laptop.png",
    "title": "The Caravan Road · laptop",
    "description": "The same spot, 30 × 19 squares visible at 3×.",
    "group": "The Caravan Road",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      392,
      216
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "40-caravan-monitor.png",
    "title": "The Caravan Road · monitor",
    "description": "The same spot, 40 × 22 squares visible at 4×.",
    "group": "The Caravan Road",
    "width": 2560,
    "height": 1408,
    "zoom": 4,
    "camera": [
      312,
      192
    ],
    "native": [
      640,
      352
    ],
    "full": false
  },
  {
    "file": "41-caravan-moment-1.png",
    "title": "The camp and the camel pens",
    "description": "Resting animals stay inside the pen; the feed and water are within reach.",
    "group": "The Caravan Road",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      32,
      296
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "42-caravan-moment-2.png",
    "title": "The old fort doorway",
    "description": "A trail leaves the caravan road for the ruined fort and its cellar.",
    "group": "The Caravan Road",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      736,
      152
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "43-caravan-interior.png",
    "title": "The old fort cellar",
    "description": "A connected interior at laptop size, with clear walking space around the work.",
    "group": "The Caravan Road",
    "width": 1440,
    "height": 912,
    "zoom": 3,
    "camera": [
      0,
      0
    ],
    "native": [
      480,
      304
    ],
    "full": false
  },
  {
    "file": "44-oasis-cast.png",
    "title": "The Oasis cast",
    "description": "Every person has a different combination of covering, clothing, age and skin tone. Hand-authored native pixel grids.",
    "group": "The Oasis",
    "width": 1920,
    "height": 1296,
    "zoom": 3,
    "camera": [
      0,
      0
    ],
    "native": [
      640,
      432
    ],
    "full": true
  }
];
