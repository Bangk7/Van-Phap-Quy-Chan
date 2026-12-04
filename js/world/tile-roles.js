(function (VPQC) {
  'use strict';

  // Phân loại tile cho 8 tileset trong assets/tiles/ (có thể chỉnh sửa tự do)
  VPQC.TileRoles = {
    z2_swamp: {
      name: 'U Minh Đầm Lầy', color: '#2b5448',
      ground: ['z2_swamp_r1_c7.png','z2_swamp_r1_c9.png','z2_swamp_r1_c10.png','z2_swamp_r2_c1.png','z2_swamp_r2_c9.png','z2_swamp_r3_c1.png','z2_swamp_r3_c5.png','z2_swamp_r4_c5.png'],
      liquid: ['z2_swamp_r2_c2.png','z2_swamp_r2_c3.png','z2_swamp_r2_c4.png','z2_swamp_r3_c7.png','z2_swamp_r3_c8.png','z2_swamp_r3_c9.png','z2_swamp_r4_c1.png'],
      edge:   ['z2_swamp_r1_c8.png','z2_swamp_r2_c5.png','z2_swamp_r2_c6.png','z2_swamp_r2_c8.png','z2_swamp_r4_c3.png','z2_swamp_r4_c4.png'],
      deco_small: ['z2_swamp_r1_c2.png','z2_swamp_r1_c3.png','z2_swamp_r1_c4.png','z2_swamp_r1_c5.png','z2_swamp_r5_c4.png','z2_swamp_r5_c5.png'],
      deco_big: [
        { file: 'z2_swamp_r3_c2.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z2_swamp_r3_c3.png', units_w: 2, units_h: 1, solid: false },
        { file: 'z2_swamp_r5_c3.png', units_w: 2, units_h: 2, solid: true }
      ]
    },
    z3_desert: {
      name: 'Kim Sa Mạc', color: '#c49647',
      ground: ['z3_desert_r1_c6.png','z3_desert_r1_c8.png','z3_desert_r1_c9.png','z3_desert_r1_c10.png','z3_desert_r2_c1.png','z3_desert_r2_c10.png','z3_desert_r3_c1.png','z3_desert_r4_c1.png','z3_desert_r4_c2.png'],
      liquid: ['z3_desert_r2_c7.png','z3_desert_r2_c9.png','z3_desert_r3_c7.png','z3_desert_r3_c9.png'],
      edge:   ['z3_desert_r1_c7.png','z3_desert_r2_c4.png','z3_desert_r2_c5.png','z3_desert_r2_c8.png','z3_desert_r4_c3.png','z3_desert_r4_c4.png','z3_desert_r4_c5.png'],
      deco_small: ['z3_desert_r1_c1.png','z3_desert_r1_c2.png','z3_desert_r1_c3.png','z3_desert_r1_c5.png','z3_desert_r5_c5.png','z3_desert_r5_c7.png','z3_desert_r5_c8.png'],
      deco_big: [
        { file: 'z3_desert_r5_c1.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z3_desert_r5_c2.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z3_desert_r5_c3.png', units_w: 2, units_h: 2, solid: true }
      ]
    },
    z4_cave: {
      name: 'Huyền Nham Động', color: '#4c4366',
      ground: ['z4_cave_r1_c8.png','z4_cave_r1_c9.png','z4_cave_r1_c10.png','z4_cave_r2_c1.png','z4_cave_r2_c6.png','z4_cave_r2_c7.png','z4_cave_r4_c7.png','z4_cave_r4_c8.png','z4_cave_r5_c3.png','z4_cave_r5_c4.png'],
      liquid: ['z4_cave_r2_c9.png','z4_cave_r3_c1.png','z4_cave_r3_c2.png','z4_cave_r3_c5.png','z4_cave_r3_c9.png'],
      edge:   ['z4_cave_r1_c6.png','z4_cave_r1_c7.png','z4_cave_r2_c2.png','z4_cave_r2_c3.png','z4_cave_r4_c1.png','z4_cave_r4_c2.png'],
      deco_small: ['z4_cave_r1_c1.png','z4_cave_r1_c3.png','z4_cave_r1_c4.png','z4_cave_r1_c5.png'],
      deco_big: [
        { file: 'z4_cave_r3_c3.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z4_cave_r3_c4.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z4_cave_r5_c1.png', units_w: 2, units_h: 2, solid: true }
      ]
    },
    z5_snow: {
      name: 'Băng Tuyết Phong', color: '#a8cde0',
      ground: ['z5_snow_r2_c1.png','z5_snow_r2_c2.png','z5_snow_r2_c3.png','z5_snow_r2_c5.png','z5_snow_r2_c6.png','z5_snow_r2_c7.png','z5_snow_r4_c3.png','z5_snow_r4_c4.png','z5_snow_r5_c4.png'],
      liquid: ['z5_snow_r1_c9.png','z5_snow_r1_c10.png','z5_snow_r2_c9.png','z5_snow_r2_c10.png','z5_snow_r3_c4.png','z5_snow_r3_c7.png'],
      edge:   ['z5_snow_r2_c4.png','z5_snow_r3_c3.png','z5_snow_r3_c6.png','z5_snow_r3_c8.png','z5_snow_r3_c9.png'],
      deco_small: ['z5_snow_r1_c1.png','z5_snow_r1_c2.png','z5_snow_r1_c3.png','z5_snow_r1_c4.png'],
      deco_big: [
        { file: 'z5_snow_r3_c1.png', units_w: 2, units_h: 2, solid: true },
        { file: 'z5_snow_r3_c5.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z5_snow_r5_c1.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z5_snow_r5_c2.png', units_w: 2, units_h: 2, solid: true }
      ]
    },
    z6_volcano: {
      name: 'Xích Viêm Hỏa Cốc', color: '#6b2c2a',
      ground: ['z6_volcano_r1_c1.png','z6_volcano_r1_c3.png','z6_volcano_r1_c10.png','z6_volcano_r2_c1.png','z6_volcano_r2_c2.png','z6_volcano_r2_c3.png','z6_volcano_r2_c10.png','z6_volcano_r4_c1.png','z6_volcano_r4_c2.png','z6_volcano_r5_c1.png'],
      liquid: ['z6_volcano_r1_c6.png','z6_volcano_r1_c7.png','z6_volcano_r1_c8.png','z6_volcano_r2_c6.png','z6_volcano_r2_c7.png','z6_volcano_r2_c8.png','z6_volcano_r2_c9.png'],
      edge:   ['z6_volcano_r1_c9.png','z6_volcano_r3_c9.png','z6_volcano_r3_c10.png','z6_volcano_r4_c4.png','z6_volcano_r4_c5.png'],
      deco_small: ['z6_volcano_r1_c2.png','z6_volcano_r1_c4.png','z6_volcano_r1_c5.png','z6_volcano_r5_c4.png','z6_volcano_r5_c5.png','z6_volcano_r5_c7.png','z6_volcano_r5_c10.png'],
      deco_big: [
        { file: 'z6_volcano_r3_c7.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z6_volcano_r3_c8.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z6_volcano_r4_c3.png', units_w: 1, units_h: 2, solid: true }
      ]
    },
    z7_sky: {
      name: 'Cửu Thiên Tiên Cảnh', color: '#9ab8d9',
      ground: ['z7_sky_r1_c6.png','z7_sky_r1_c7.png','z7_sky_r1_c8.png','z7_sky_r2_c1.png','z7_sky_r2_c4.png','z7_sky_r2_c5.png','z7_sky_r2_c6.png','z7_sky_r3_c1.png','z7_sky_r3_c5.png','z7_sky_r4_c2.png'],
      liquid: ['z7_sky_r2_c9.png','z7_sky_r3_c7.png','z7_sky_r4_c6.png','z7_sky_r5_c6.png'],
      edge:   ['z7_sky_r1_c9.png','z7_sky_r1_c10.png','z7_sky_r2_c2.png','z7_sky_r2_c10.png','z7_sky_r4_c4.png','z7_sky_r4_c8.png'],
      deco_small: ['z7_sky_r1_c1.png','z7_sky_r1_c2.png','z7_sky_r1_c3.png','z7_sky_r1_c4.png','z7_sky_r1_c5.png','z7_sky_r1_c10.png'],
      deco_big: [
        { file: 'z7_sky_r2_c3.png', units_w: 1, units_h: 2, solid: false }
      ]
    },
    z8_demon: {
      name: 'U Minh Ma Giới', color: '#4a2342',
      ground: ['z8_demon_r1_c6.png','z8_demon_r1_c8.png','z8_demon_r1_c10.png','z8_demon_r2_c1.png','z8_demon_r2_c2.png','z8_demon_r2_c3.png','z8_demon_r2_c4.png','z8_demon_r2_c5.png','z8_demon_r3_c1.png','z8_demon_r5_c4.png'],
      liquid: ['z8_demon_r3_c8.png','z8_demon_r3_c9.png','z8_demon_r3_c10.png','z8_demon_r4_c6.png','z8_demon_r4_c7.png'],
      edge:   ['z8_demon_r1_c7.png','z8_demon_r2_c10.png','z8_demon_r3_c4.png','z8_demon_r3_c5.png','z8_demon_r3_c6.png'],
      deco_small: ['z8_demon_r1_c1.png','z8_demon_r1_c2.png','z8_demon_r1_c3.png','z8_demon_r1_c4.png','z8_demon_r1_c5.png'],
      deco_big: [
        { file: 'z8_demon_r3_c2.png', units_w: 2, units_h: 2, solid: true },
        { file: 'z8_demon_r4_c10.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z8_demon_r5_c1.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z8_demon_r5_c6.png', units_w: 1, units_h: 2, solid: true }
      ]
    },
    z9_thunder: {
      name: 'Cửu Tiêu Lôi Vực', color: '#453e63',
      ground: ['z9_thunder_r1_c6.png','z9_thunder_r1_c8.png','z9_thunder_r1_c9.png','z9_thunder_r1_c10.png','z9_thunder_r2_c1.png','z9_thunder_r2_c2.png','z9_thunder_r2_c3.png','z9_thunder_r3_c1.png','z9_thunder_r3_c5.png','z9_thunder_r4_c5.png'],
      liquid: ['z9_thunder_r1_c7.png','z9_thunder_r2_c4.png','z9_thunder_r2_c5.png','z9_thunder_r3_c7.png','z9_thunder_r3_c8.png','z9_thunder_r3_c9.png'],
      edge:   ['z9_thunder_r2_c7.png','z9_thunder_r2_c9.png','z9_thunder_r3_c10.png'],
      deco_small: ['z9_thunder_r1_c1.png','z9_thunder_r1_c2.png','z9_thunder_r1_c3.png','z9_thunder_r1_c4.png','z9_thunder_r1_c5.png'],
      deco_big: [
        { file: 'z9_thunder_r3_c3.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z9_thunder_r3_c4.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z9_thunder_r4_c7.png', units_w: 1, units_h: 2, solid: true },
        { file: 'z9_thunder_r5_c10.png', units_w: 1, units_h: 2, solid: true }
      ]
    }
  };
})(window.VPQC);
