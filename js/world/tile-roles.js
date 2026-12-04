/* js/world/tile-roles.js - Phân loại tile đã kiểm tra thủ công từng ô (không dùng tileset thiên giới z7).
 * f: tên file | w: trọng số chọn | uw,uh: số ô chiếm | cropBottom: cắt chữ chú thích dính trong ảnh
 * sheets: ảnh ghép nhiều vật, cắt theo sx,sy,sw,sh (pixel gốc). Mọi ô đều là PNG đặc (không trong suốt). */
(function (G) {
  'use strict';
  var VPQC = G.VPQC = G.VPQC || {};
  VPQC.TILE_DIR = 'assets/tiles/';
  VPQC.TILE_ROLES = {
 "z2_swamp": {
  "name": "Đầm lầy",
  "temp": "warm",
  "wet": "wet",
  "heightBand": "low",
  "ground": [
   {
    "f": "z2_swamp_r1_c1.png",
    "w": 5
   },
   {
    "f": "z2_swamp_r1_c2.png",
    "w": 5
   },
   {
    "f": "z2_swamp_r4_c1.png",
    "w": 2
   },
   {
    "f": "z2_swamp_r5_c1.png"
   }
  ],
  "groundDark": [
   {
    "f": "z2_swamp_r2_c1.png",
    "w": 3
   },
   {
    "f": "z2_swamp_r2_c2.png",
    "w": 2
   },
   {
    "f": "z2_swamp_r2_c3.png",
    "w": 3
   },
   {
    "f": "z2_swamp_r3_c1.png",
    "w": 3
   }
  ],
  "mud": [
   {
    "f": "z2_swamp_r1_c3.png",
    "w": 2
   },
   {
    "f": "z2_swamp_r1_c4.png",
    "w": 2
   },
   {
    "f": "z2_swamp_r2_c4.png",
    "w": 2
   }
  ],
  "pathBig": [
   {
    "f": "z2_swamp_r3_c2.png",
    "uw": 1,
    "uh": 2
   },
   {
    "f": "z2_swamp_r3_c3.png",
    "uw": 2,
    "uh": 1
   }
  ],
  "liquidDeep": [
   {
    "f": "z2_swamp_r1_c5.png"
   },
   {
    "f": "z2_swamp_r1_c6.png"
   },
   {
    "f": "z2_swamp_r1_c7.png"
   },
   {
    "f": "z2_swamp_r2_c5.png"
   },
   {
    "f": "z2_swamp_r2_c6.png"
   },
   {
    "f": "z2_swamp_r2_c7.png"
   }
  ],
  "liquidShallow": [
   {
    "f": "z2_swamp_r3_c5.png"
   },
   {
    "f": "z2_swamp_r4_c5.png"
   },
   {
    "f": "z2_swamp_r3_c7.png"
   },
   {
    "f": "z2_swamp_r4_c7.png"
   }
  ],
  "hazard": [
   {
    "f": "z2_swamp_r3_c6.png"
   },
   {
    "f": "z2_swamp_r4_c6.png"
   }
  ],
  "cliff": [
   {
    "f": "z2_swamp_r1_c8.png"
   },
   {
    "f": "z2_swamp_r1_c9.png"
   },
   {
    "f": "z2_swamp_r1_c10.png"
   },
   {
    "f": "z2_swamp_r2_c8.png"
   },
   {
    "f": "z2_swamp_r2_c9.png"
   },
   {
    "f": "z2_swamp_r2_c10.png"
   }
  ],
  "wall": [
   {
    "f": "z2_swamp_r3_c8.png"
   },
   {
    "f": "z2_swamp_r3_c9.png"
   },
   {
    "f": "z2_swamp_r3_c10.png"
   },
   {
    "f": "z2_swamp_r4_c8_2.png"
   }
  ],
  "bridge": [
   {
    "f": "z2_swamp_r5_c2.png"
   },
   {
    "f": "z2_swamp_r5_c4.png"
   },
   {
    "f": "z2_swamp_r5_c5.png"
   },
   {
    "f": "z2_swamp_r5_c3.png",
    "uw": 2,
    "uh": 2
   }
  ],
  "decoSmall": [
   {
    "f": "z2_swamp_r5_c6.png"
   },
   {
    "f": "z2_swamp_r5_c7.png"
   }
  ],
  "decoBig": [
   {
    "f": "z2_swamp_r4_c8.png",
    "uw": 3,
    "uh": 3
   }
  ],
  "blocking": [
   "cliff",
   "hazard",
   "liquidDeep",
   "wall"
  ]
 },
 "z3_desert": {
  "name": "Sa mạc",
  "temp": "hot",
  "wet": "dry",
  "heightBand": "low",
  "ground": [
   {
    "f": "z3_desert_r1_c1.png",
    "w": 5
   },
   {
    "f": "z3_desert_r1_c2.png",
    "w": 5
   },
   {
    "f": "z3_desert_r2_c1.png",
    "w": 5
   },
   {
    "f": "z3_desert_r1_c3.png"
   },
   {
    "f": "z3_desert_r2_c2.png"
   },
   {
    "f": "z3_desert_r5_c6.png",
    "w": 2
   }
  ],
  "groundAlt": [
   {
    "f": "z3_desert_r1_c4.png",
    "w": 2
   },
   {
    "f": "z3_desert_r2_c3.png",
    "w": 2
   },
   {
    "f": "z3_desert_r2_c4.png",
    "w": 2
   }
  ],
  "groundPale": [
   {
    "f": "z3_desert_r3_c5.png",
    "w": 2
   },
   {
    "f": "z3_desert_r4_c4.png",
    "w": 2
   },
   {
    "f": "z3_desert_r4_c5.png",
    "w": 2
   }
  ],
  "pondBlock": [
   [
    "z3_desert_r3_c1.png",
    "z3_desert_r3_c2.png"
   ],
   [
    "z3_desert_r4_c1.png",
    "z3_desert_r4_c2.png"
   ]
  ],
  "shore": [
   {
    "f": "z3_desert_r3_c3.png"
   },
   {
    "f": "z3_desert_r4_c3.png"
   }
  ],
  "cliff": [
   {
    "f": "z3_desert_r1_c8.png"
   },
   {
    "f": "z3_desert_r1_c9.png"
   },
   {
    "f": "z3_desert_r1_c10.png"
   },
   {
    "f": "z3_desert_r3_c10.png"
   },
   {
    "f": "z3_desert_r4_c7.png"
   },
   {
    "f": "z3_desert_r4_c8.png"
   },
   {
    "f": "z3_desert_r5_c10.png"
   }
  ],
  "cliffEdge": [
   {
    "f": "z3_desert_r4_c9.png"
   },
   {
    "f": "z3_desert_r5_c9.png"
   },
   {
    "f": "z3_desert_r2_c7.png"
   }
  ],
  "ruinFloor": [
   {
    "f": "z3_desert_r1_c7.png"
   },
   {
    "f": "z3_desert_r2_c5.png"
   },
   {
    "f": "z3_desert_r2_c6.png"
   }
  ],
  "wall": [
   {
    "f": "z3_desert_r2_c8.png"
   },
   {
    "f": "z3_desert_r2_c9.png"
   },
   {
    "f": "z3_desert_r2_c10.png"
   },
   {
    "f": "z3_desert_r3_c8.png"
   },
   {
    "f": "z3_desert_r3_c9.png"
   }
  ],
  "decoSmall": [
   {
    "f": "z3_desert_r3_c7.png"
   },
   {
    "f": "z3_desert_r5_c5.png"
   },
   {
    "f": "z3_desert_r5_c7.png"
   },
   {
    "f": "z3_desert_r5_c8.png"
   },
   {
    "f": "z3_desert_r4_c10.png"
   }
  ],
  "decoBig": [
   {
    "f": "z3_desert_r5_c1.png",
    "uw": 1,
    "uh": 2
   },
   {
    "f": "z3_desert_r5_c2.png",
    "uw": 1,
    "uh": 2
   },
   {
    "f": "z3_desert_r5_c3.png",
    "uw": 2,
    "uh": 2
   }
  ],
  "blocking": [
   "cliff",
   "wall"
  ]
 },
 "z4_cave": {
  "name": "Huyền Nham Động",
  "temp": "mid",
  "wet": "dry",
  "heightBand": "mid",
  "ground": [
   {
    "f": "z4_cave_r1_c7.png",
    "w": 3
   },
   {
    "f": "z4_cave_r4_c8.png",
    "w": 3
   },
   {
    "f": "z4_cave_r5_c3.png",
    "w": 3
   },
   {
    "f": "z4_cave_r5_c4.png",
    "w": 3
   },
   {
    "f": "z4_cave_r5_c5.png",
    "w": 3
   },
   {
    "f": "z4_cave_r1_c5.png",
    "w": 2
   }
  ],
  "groundMoss": [
   {
    "f": "z4_cave_r2_c1.png",
    "w": 2
   },
   {
    "f": "z4_cave_r2_c2.png",
    "w": 2
   },
   {
    "f": "z4_cave_r1_c1.png"
   },
   {
    "f": "z4_cave_r1_c2.png"
   },
   {
    "f": "z4_cave_r1_c3.png"
   }
  ],
  "runePath": [
   {
    "f": "z4_cave_r2_c3.png"
   },
   {
    "f": "z4_cave_r2_c4.png"
   },
   {
    "f": "z4_cave_r2_c5.png"
   },
   {
    "f": "z4_cave_r2_c6.png"
   }
  ],
  "liquidDeep": [
   {
    "f": "z4_cave_r3_c1.png"
   },
   {
    "f": "z4_cave_r3_c2.png"
   },
   {
    "f": "z4_cave_r4_c1.png"
   }
  ],
  "hazard": [
   {
    "f": "z4_cave_r4_c2.png"
   }
  ],
  "cliff": [
   {
    "f": "z4_cave_r1_c8.png"
   },
   {
    "f": "z4_cave_r1_c9.png"
   },
   {
    "f": "z4_cave_r1_c10.png"
   },
   {
    "f": "z4_cave_r2_c8.png"
   },
   {
    "f": "z4_cave_r2_c9.png"
   },
   {
    "f": "z4_cave_r2_c10.png"
   },
   {
    "f": "z4_cave_r3_c10.png"
   }
  ],
  "wall": [
   {
    "f": "z4_cave_r3_c7.png"
   },
   {
    "f": "z4_cave_r3_c8.png"
   },
   {
    "f": "z4_cave_r3_c9.png"
   },
   {
    "f": "z4_cave_r4_c9.png"
   },
   {
    "f": "z4_cave_r4_c10.png"
   },
   {
    "f": "z4_cave_r4_c7.png"
   }
  ],
  "edge": [
   {
    "f": "z4_cave_r1_c6.png"
   },
   {
    "f": "z4_cave_r3_c6.png"
   },
   {
    "f": "z4_cave_r4_c6.png"
   },
   {
    "f": "z4_cave_r5_c6.png"
   },
   {
    "f": "z4_cave_r5_c8.png"
   },
   {
    "f": "z4_cave_r5_c9.png"
   },
   {
    "f": "z4_cave_r5_c10.png"
   },
   {
    "f": "z4_cave_r5_c7.png"
   }
  ],
  "decoSmall": [
   {
    "f": "z4_cave_r2_c7.png"
   },
   {
    "f": "z4_cave_r3_c5.png"
   },
   {
    "f": "z4_cave_r4_c5.png"
   }
  ],
  "decoBig": [
   {
    "f": "z4_cave_r5_c1.png",
    "uw": 2,
    "uh": 2
   }
  ],
  "sheets": [
   {
    "f": "z4_cave_r3_c3.png",
    "role": "liquidDeep",
    "slices": [
     {
      "name": "waterTopA",
      "sx": 0,
      "sy": 0,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "thornRingA",
      "sx": 0,
      "sy": 64,
      "sw": 64,
      "sh": 64,
      "role": "hazard"
     }
    ]
   },
   {
    "f": "z4_cave_r3_c4.png",
    "role": "liquidDeep",
    "slices": [
     {
      "name": "waterTopB",
      "sx": 0,
      "sy": 0,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "thornRingB",
      "sx": 0,
      "sy": 64,
      "sw": 64,
      "sh": 64,
      "role": "hazard"
     }
    ]
   }
  ],
  "blocking": [
   "cliff",
   "hazard",
   "liquidDeep",
   "wall"
  ]
 },
 "z5_snow": {
  "name": "Tuyết Sơn",
  "temp": "cold",
  "wet": "any",
  "heightBand": "mid",
  "ground": [
   {
    "f": "z5_snow_r4_c9.png",
    "w": 8
   }
  ],
  "groundAlt": [
   {
    "f": "z5_snow_r1_c1.png"
   },
   {
    "f": "z5_snow_r2_c1.png"
   },
   {
    "f": "z5_snow_r3_c3.png"
   }
  ],
  "liquidDeep": [
   {
    "f": "z5_snow_r1_c2.png"
   },
   {
    "f": "z5_snow_r1_c3.png"
   },
   {
    "f": "z5_snow_r1_c4.png"
   },
   {
    "f": "z5_snow_r2_c2.png"
   },
   {
    "f": "z5_snow_r2_c3.png"
   },
   {
    "f": "z5_snow_r2_c4.png"
   },
   {
    "f": "z5_snow_r3_c4.png"
   },
   {
    "f": "z5_snow_r4_c4.png"
   }
  ],
  "liquidShallow": [
   {
    "f": "z5_snow_r4_c3.png"
   }
  ],
  "hole": [
   {
    "f": "z5_snow_r3_c1.png",
    "uw": 2,
    "uh": 2
   }
  ],
  "geyser": [
   {
    "f": "z5_snow_r3_c5.png",
    "uw": 1,
    "uh": 2
   }
  ],
  "cliff": [
   {
    "f": "z5_snow_r1_c9.png"
   },
   {
    "f": "z5_snow_r1_c10.png"
   },
   {
    "f": "z5_snow_r2_c9.png"
   },
   {
    "f": "z5_snow_r2_c10.png"
   },
   {
    "f": "z5_snow_r3_c10.png"
   }
  ],
  "wall": [
   {
    "f": "z5_snow_r3_c7.png"
   },
   {
    "f": "z5_snow_r3_c8.png"
   },
   {
    "f": "z5_snow_r3_c9.png"
   },
   {
    "f": "z5_snow_r4_c6.png"
   },
   {
    "f": "z5_snow_r4_c7.png"
   },
   {
    "f": "z5_snow_r4_c8.png"
   },
   {
    "f": "z5_snow_r4_c10.png"
   }
  ],
  "runeFloor": [
   {
    "f": "z5_snow_r1_c5.png",
    "uw": 2,
    "uh": 1
   },
   {
    "f": "z5_snow_r1_c7.png",
    "uw": 2,
    "uh": 1
   },
   {
    "f": "z5_snow_r2_c5.png"
   },
   {
    "f": "z5_snow_r2_c6.png"
   },
   {
    "f": "z5_snow_r2_c7.png"
   },
   {
    "f": "z5_snow_r5_c10.png"
   }
  ],
  "edge": [
   {
    "f": "z5_snow_r2_c8.png"
   },
   {
    "f": "z5_snow_r3_c6.png"
   }
  ],
  "decoSmall": [
   {
    "f": "z5_snow_r5_c4.png"
   },
   {
    "f": "z5_snow_r5_c9.png"
   }
  ],
  "decoBig": [
   {
    "f": "z5_snow_r5_c1.png",
    "uw": 1,
    "uh": 2
   },
   {
    "f": "z5_snow_r5_c2.png",
    "uw": 2,
    "uh": 2
   }
  ],
  "sheets": [
   {
    "f": "z5_snow_r5_c5.png",
    "role": "decoSmall",
    "slices": [
     {
      "name": "rock0",
      "sx": 0,
      "sy": 0,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "frostbush0",
      "sx": 64,
      "sy": 0,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "pillarA0",
      "sx": 128,
      "sy": 0,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "pillarB0",
      "sx": 192,
      "sy": 0,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "gempit0",
      "sx": 256,
      "sy": 0,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "rock1",
      "sx": 0,
      "sy": 64,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "frostbush1",
      "sx": 64,
      "sy": 64,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "pillarA1",
      "sx": 128,
      "sy": 64,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "pillarB1",
      "sx": 192,
      "sy": 64,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "gempit1",
      "sx": 256,
      "sy": 64,
      "sw": 64,
      "sh": 64
     }
    ]
   }
  ],
  "blocking": [
   "cliff",
   "hole",
   "liquidDeep",
   "wall"
  ]
 },
 "z6_volcano": {
  "name": "Hỏa Diệm Sơn",
  "temp": "hot",
  "wet": "dry",
  "heightBand": "high",
  "ground": [
   {
    "f": "z6_volcano_r3_c5.png",
    "w": 3
   },
   {
    "f": "z6_volcano_r4_c6.png",
    "w": 3
   },
   {
    "f": "z6_volcano_r4_c9.png",
    "w": 4
   }
  ],
  "lava": [
   {
    "f": "z6_volcano_r1_c5.png"
   },
   {
    "f": "z6_volcano_r1_c6.png"
   },
   {
    "f": "z6_volcano_r1_c7.png"
   },
   {
    "f": "z6_volcano_r2_c5.png"
   },
   {
    "f": "z6_volcano_r2_c6.png"
   },
   {
    "f": "z6_volcano_r2_c7.png"
   }
  ],
  "lavaFall": [
   {
    "f": "z6_volcano_r2_c8.png"
   },
   {
    "f": "z6_volcano_r3_c7.png",
    "uw": 1,
    "uh": 2
   },
   {
    "f": "z6_volcano_r3_c8.png",
    "uw": 1,
    "uh": 2
   }
  ],
  "pitRim": [
   {
    "f": "z6_volcano_r3_c1.png"
   },
   {
    "f": "z6_volcano_r3_c2.png"
   },
   {
    "f": "z6_volcano_r3_c3.png"
   },
   {
    "f": "z6_volcano_r3_c4.png"
   },
   {
    "f": "z6_volcano_r4_c1.png"
   },
   {
    "f": "z6_volcano_r4_c2.png"
   },
   {
    "f": "z6_volcano_r4_c4.png"
   }
  ],
  "cliff": [
   {
    "f": "z6_volcano_r1_c8.png"
   },
   {
    "f": "z6_volcano_r1_c9.png"
   },
   {
    "f": "z6_volcano_r1_c10.png"
   },
   {
    "f": "z6_volcano_r3_c9.png"
   },
   {
    "f": "z6_volcano_r4_c10.png"
   }
  ],
  "wall": [
   {
    "f": "z6_volcano_r2_c9.png"
   },
   {
    "f": "z6_volcano_r2_c10.png"
   },
   {
    "f": "z6_volcano_r3_c10.png"
   }
  ],
  "steam": [
   {
    "f": "z6_volcano_r3_c6.png"
   },
   {
    "f": "z6_volcano_r4_c5.png"
   }
  ],
  "decoSmall": [
   {
    "f": "z6_volcano_r1_c1.png"
   },
   {
    "f": "z6_volcano_r1_c2.png"
   },
   {
    "f": "z6_volcano_r1_c3.png"
   },
   {
    "f": "z6_volcano_r1_c4.png"
   },
   {
    "f": "z6_volcano_r2_c1.png"
   },
   {
    "f": "z6_volcano_r2_c2.png"
   },
   {
    "f": "z6_volcano_r2_c3.png"
   },
   {
    "f": "z6_volcano_r2_c4.png"
   },
   {
    "f": "z6_volcano_r5_c1.png"
   },
   {
    "f": "z6_volcano_r5_c2.png"
   },
   {
    "f": "z6_volcano_r5_c4.png"
   },
   {
    "f": "z6_volcano_r5_c5.png"
   },
   {
    "f": "z6_volcano_r5_c6.png"
   },
   {
    "f": "z6_volcano_r5_c7.png"
   },
   {
    "f": "z6_volcano_r5_c8.png"
   },
   {
    "f": "z6_volcano_r5_c9.png"
   },
   {
    "f": "z6_volcano_r5_c10.png"
   }
  ],
  "decoBig": [],
  "sheets": [
   {
    "f": "z6_volcano_r4_c3.png",
    "role": "decoSmall",
    "slices": [
     {
      "name": "lavaRimCorner",
      "sx": 0,
      "sy": 0,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "burningTreeC",
      "sx": 0,
      "sy": 64,
      "sw": 64,
      "sh": 64
     }
    ]
   }
  ],
  "blocking": [
   "cliff",
   "lava",
   "lavaFall",
   "wall"
  ]
 },
 "z8_demon": {
  "name": "Ma Giới",
  "temp": "any",
  "wet": "any",
  "heightBand": "far",
  "ground": [
   {
    "f": "z8_demon_r1_c1.png",
    "w": 3
   },
   {
    "f": "z8_demon_r1_c2.png",
    "w": 3
   },
   {
    "f": "z8_demon_r1_c3.png"
   },
   {
    "f": "z8_demon_r2_c2.png",
    "w": 2
   },
   {
    "f": "z8_demon_r2_c3.png",
    "w": 2
   }
  ],
  "groundAlt": [
   {
    "f": "z8_demon_r1_c6.png",
    "w": 2
   },
   {
    "f": "z8_demon_r2_c4.png",
    "w": 2
   },
   {
    "f": "z8_demon_r2_c5.png",
    "w": 2
   },
   {
    "f": "z8_demon_r2_c6.png",
    "w": 2
   }
  ],
  "boneFloor": [
   {
    "f": "z8_demon_r1_c4.png"
   },
   {
    "f": "z8_demon_r1_c5.png"
   }
  ],
  "liquidDeep": [
   {
    "f": "z8_demon_r3_c2.png",
    "uw": 2,
    "uh": 2
   },
   {
    "f": "z8_demon_r4_c1.png"
   },
   {
    "f": "z8_demon_r4_c4.png",
    "uw": 2,
    "uh": 1
   },
   {
    "f": "z8_demon_r4_c6.png"
   }
  ],
  "hazard": [
   {
    "f": "z8_demon_r3_c7.png"
   },
   {
    "f": "z8_demon_r4_c7.png"
   }
  ],
  "cliff": [
   {
    "f": "z8_demon_r1_c8.png"
   },
   {
    "f": "z8_demon_r1_c9.png",
    "uw": 1,
    "uh": 2
   },
   {
    "f": "z8_demon_r1_c10.png"
   },
   {
    "f": "z8_demon_r2_c8.png"
   },
   {
    "f": "z8_demon_r2_c10.png"
   }
  ],
  "edge": [
   {
    "f": "z8_demon_r1_c7.png"
   },
   {
    "f": "z8_demon_r2_c7.png"
   }
  ],
  "wall": [
   {
    "f": "z8_demon_r3_c8.png"
   },
   {
    "f": "z8_demon_r3_c9.png"
   },
   {
    "f": "z8_demon_r3_c10.png"
   },
   {
    "f": "z8_demon_r3_c4.png"
   },
   {
    "f": "z8_demon_r3_c5.png"
   },
   {
    "f": "z8_demon_r3_c6.png"
   }
  ],
  "decoSmall": [
   {
    "f": "z8_demon_r2_c1.png"
   },
   {
    "f": "z8_demon_r3_c1.png"
   }
  ],
  "decoBig": [
   {
    "f": "z8_demon_r4_c8.png",
    "uw": 1,
    "uh": 2
   },
   {
    "f": "z8_demon_r4_c9.png",
    "uw": 1,
    "uh": 2
   },
   {
    "f": "z8_demon_r4_c10.png",
    "uw": 1,
    "uh": 2
   },
   {
    "f": "z8_demon_r5_c1.png",
    "uw": 1,
    "uh": 2,
    "cropBottom": 14
   },
   {
    "f": "z8_demon_r5_c6.png",
    "uw": 1,
    "uh": 2,
    "cropBottom": 14
   }
  ],
  "sheets": [
   {
    "f": "z8_demon_r5_c2.png",
    "role": "decoBig",
    "slices": [
     {
      "name": "boneTreeA",
      "sx": 0,
      "sy": 0,
      "sw": 64,
      "sh": 116
     },
     {
      "name": "boneTreeB",
      "sx": 64,
      "sy": 0,
      "sw": 64,
      "sh": 116
     },
     {
      "name": "purpleFlame",
      "sx": 128,
      "sy": 0,
      "sw": 64,
      "sh": 116
     }
    ]
   }
  ],
  "blocking": [
   "cliff",
   "hazard",
   "liquidDeep",
   "wall"
  ]
 },
 "z9_thunder": {
  "name": "Lôi Vực",
  "temp": "cold",
  "wet": "dry",
  "heightBand": "high",
  "ground": [
   {
    "f": "z9_thunder_r1_c1.png",
    "w": 2
   },
   {
    "f": "z9_thunder_r1_c2.png",
    "w": 2
   },
   {
    "f": "z9_thunder_r1_c3.png",
    "w": 2
   },
   {
    "f": "z9_thunder_r2_c2.png",
    "w": 2
   },
   {
    "f": "z9_thunder_r2_c1.png"
   },
   {
    "f": "z9_thunder_r2_c4.png"
   },
   {
    "f": "z9_thunder_r3_c5.png",
    "w": 3
   },
   {
    "f": "z9_thunder_r4_c2.png",
    "w": 2
   },
   {
    "f": "z9_thunder_r4_c5.png",
    "w": 2
   }
  ],
  "liquidDeep": [
   {
    "f": "z9_thunder_r3_c1.png"
   },
   {
    "f": "z9_thunder_r3_c2.png"
   }
  ],
  "hazard": [
   {
    "f": "z9_thunder_r3_c3.png",
    "uw": 1,
    "uh": 2
   },
   {
    "f": "z9_thunder_r3_c4.png",
    "uw": 1,
    "uh": 2
   },
   {
    "f": "z9_thunder_r1_c9.png"
   }
  ],
  "cliff": [
   {
    "f": "z9_thunder_r1_c8.png"
   },
   {
    "f": "z9_thunder_r1_c10.png"
   },
   {
    "f": "z9_thunder_r2_c8.png"
   },
   {
    "f": "z9_thunder_r2_c9.png"
   },
   {
    "f": "z9_thunder_r2_c10.png"
   },
   {
    "f": "z9_thunder_r3_c7.png"
   },
   {
    "f": "z9_thunder_r3_c8.png"
   },
   {
    "f": "z9_thunder_r3_c9.png"
   },
   {
    "f": "z9_thunder_r3_c10.png"
   },
   {
    "f": "z9_thunder_r4_c7.png",
    "uw": 1,
    "uh": 2
   }
  ],
  "edge": [
   {
    "f": "z9_thunder_r1_c5.png"
   },
   {
    "f": "z9_thunder_r1_c6.png"
   },
   {
    "f": "z9_thunder_r1_c7.png"
   },
   {
    "f": "z9_thunder_r2_c5.png"
   },
   {
    "f": "z9_thunder_r2_c6.png"
   },
   {
    "f": "z9_thunder_r2_c7.png"
   },
   {
    "f": "z9_thunder_r3_c6.png"
   },
   {
    "f": "z9_thunder_r4_c6.png"
   },
   {
    "f": "z9_thunder_r5_c5.png"
   },
   {
    "f": "z9_thunder_r5_c6.png"
   }
  ],
  "metalFloor": [
   {
    "f": "z9_thunder_r4_c8.png"
   },
   {
    "f": "z9_thunder_r4_c9.png"
   },
   {
    "f": "z9_thunder_r4_c10.png"
   },
   {
    "f": "z9_thunder_r5_c8.png"
   },
   {
    "f": "z9_thunder_r5_c9.png"
   }
  ],
  "decoSmall": [
   {
    "f": "z9_thunder_r1_c4.png"
   },
   {
    "f": "z9_thunder_r2_c3.png"
   }
  ],
  "decoBig": [
   {
    "f": "z9_thunder_r5_c10.png",
    "uw": 1,
    "uh": 2,
    "cropBottom": 22
   }
  ],
  "sheets": [
   {
    "f": "z9_thunder_r4_c1.png",
    "role": "decoBig",
    "slices": [
     {
      "name": "obelisk",
      "sx": 192,
      "sy": 0,
      "sw": 64,
      "sh": 64
     },
     {
      "name": "lightningTower",
      "sx": 0,
      "sy": 64,
      "sw": 64,
      "sh": 128
     },
     {
      "name": "deadTreeA",
      "sx": 64,
      "sy": 64,
      "sw": 64,
      "sh": 128
     },
     {
      "name": "deadTreeB",
      "sx": 128,
      "sy": 64,
      "sw": 64,
      "sh": 128
     },
     {
      "name": "stormCrystal",
      "sx": 192,
      "sy": 64,
      "sw": 64,
      "sh": 128
     }
    ]
   }
  ],
  "blocking": [
   "cliff",
   "hazard",
   "liquidDeep"
  ]
 }
};
})(window);
