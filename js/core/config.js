(function (VPQC) {
  'use strict';

  // Cấu hình trung tâm: 9 cảnh giới, 5 hướng tu luyện, ngũ hành, mapping quái/boss theo biome
  VPQC.Config = {
    TILE_SIZE: 64,
    WORLD_SIZE: 140,
    SAFE_RADIUS: 14,
    DAY_LENGTH_SEC: 180,
    MAX_DPR: 2,
    SAVE_KEY: 'vpqc_save_v1',
    OLD_SAVE_KEY: 'vdts_save_v3', // Tự động xóa trắng save cũ 6 cảnh giới

    ELEMENTS: {
      KIM:  { id: 'KIM',  name: 'Kim',  color: '#f6d860', bg: '#5c4d18', beats: 'MOC',  feeds: 'THUY' },
      MOC:  { id: 'MOC',  name: 'Mộc',  color: '#68d391', bg: '#1e4d33', beats: 'THO',  feeds: 'HOA'  },
      THUY: { id: 'THUY', name: 'Thủy', color: '#63b3ed', bg: '#1a3d5c', beats: 'HOA',  feeds: 'MOC'  },
      HOA:  { id: 'HOA',  name: 'Hỏa',  color: '#fc8181', bg: '#5c1f1f', beats: 'KIM',  feeds: 'THO'  },
      THO:  { id: 'THO',  name: 'Thổ',  color: '#d69e6e', bg: '#4d3622', beats: 'THUY', feeds: 'KIM'  }
    },

    // 9 Cảnh Giới chuẩn theo bộ trang phục char_outfits.json
    REALMS: [
      { id: 1, name: 'Luyện Khí',  maxLayer: 9, xpBase: 90,   breakChance: 0.92, aura: '#e2e8f0' },
      { id: 2, name: 'Trúc Cơ',    maxLayer: 3, xpBase: 240,  breakChance: 0.72, aura: '#63b3ed' },
      { id: 3, name: 'Kim Đan',    maxLayer: 3, xpBase: 520,  breakChance: 0.65, aura: '#f6e05e' },
      { id: 4, name: 'Nguyên Anh', maxLayer: 3, xpBase: 1050, breakChance: 0.60, aura: '#4fd1c5' },
      { id: 5, name: 'Hóa Thần',   maxLayer: 3, xpBase: 1950, breakChance: 0.56, aura: '#d69e6e' },
      { id: 6, name: 'Luyện Hư',   maxLayer: 3, xpBase: 3400, breakChance: 0.52, aura: '#fc8181' },
      { id: 7, name: 'Hợp Thể',    maxLayer: 3, xpBase: 5600, breakChance: 0.48, aura: '#b794f4' },
      { id: 8, name: 'Đại Thừa',   maxLayer: 3, xpBase: 8800, breakChance: 0.45, aura: '#4a5568' },
      { id: 9, name: 'Độ Kiếp',    maxLayer: 1, xpBase: 13000,breakChance: 0.42, aura: '#edf2f7' }
    ],

    // 5 Hướng Tu Luyện (cố định suốt game)
    PATHS: {
      PHAP: {
        id: 'PHAP', name: 'Pháp Tu', color: '#4fd1c5',
        desc: 'Pháp thuật tầm xa, trận pháp diện rộng, lôi pháp và linh thuẫn.',
        stats: { hp: 105, mp: 135, atk: 18, def: 6, spd: 150, luck: 10 },
        skills: [
          { name: 'Băng Tiễn',  mp: 10, cd: 1.8, aim: true,  fx: 'fx_bang_tien', unlockRealm: 0, unlockLayer: 1 },
          { name: 'Hỏa Bạo',    mp: 20, cd: 4.5, aim: true,  fx: 'fx_hoa_bao',   unlockRealm: 0, unlockLayer: 1 },
          { name: 'Pháp Trận',  mp: 24, cd: 8.5, aim: false, fx: 'fx_phap_tran', unlockRealm: 0, unlockLayer: 3 },
          { name: 'Thiên Lôi',  mp: 36, cd: 11.0,aim: true,  fx: 'fx_loi_sam',   unlockRealm: 1, unlockLayer: 1 }
        ]
      },
      KIEM: {
        id: 'KIEM', name: 'Kiếm Tu', color: '#90cdf4',
        desc: 'Ngự phi kiếm khi lướt né, tung kiếm khí và kiếm trận sắc bén.',
        stats: { hp: 120, mp: 105, atk: 20, def: 8, spd: 165, luck: 10 },
        skills: [
          { name: 'Kiếm Khí',   mp: 8,  cd: 1.4, aim: true,  fx: 'fx_kiem_khi',     unlockRealm: 0, unlockLayer: 1 },
          { name: 'Phi Kiếm',   mp: 16, cd: 3.8, aim: true,  fx: 'fx_phi_kiem_lao', unlockRealm: 0, unlockLayer: 1 },
          { name: 'Kiếm Xoay',  mp: 18, cd: 5.5, aim: false, fx: 'fx_phi_kiem_xoay',unlockRealm: 0, unlockLayer: 3 },
          { name: 'Vạn Kiếm',   mp: 34, cd: 10.5,aim: true,  fx: 'fx_kiem_quang',   unlockRealm: 1, unlockLayer: 1 }
        ]
      },
      PHU: {
        id: 'PHU', name: 'Phù Tu', color: '#f6e05e',
        desc: 'Bùa chú: chưởng ấn, vòng xoáy định thân, kết giới hồi phục và lôi phù.',
        stats: { hp: 110, mp: 125, atk: 16, def: 8, spd: 152, luck: 15 },
        skills: [
          { name: 'Chưởng Ấn',  mp: 10, cd: 1.8, aim: true,  fx: 'fx_chuong_an', unlockRealm: 0, unlockLayer: 1 },
          { name: 'Vòng Xoắn',  mp: 16, cd: 5.0, aim: true,  fx: 'fx_vong_xoan', unlockRealm: 0, unlockLayer: 1 },
          { name: 'Kết Giới',   mp: 24, cd: 9.0, aim: false, fx: 'fx_phap_tran', unlockRealm: 0, unlockLayer: 3 },
          { name: 'Lôi Cát Phù',mp: 28, cd: 8.5, aim: true,  fx: 'fx_loi_cat',   unlockRealm: 1, unlockLayer: 1 }
        ]
      },
      THI: {
        id: 'THI', name: 'Thi Tu', color: '#68d391',
        desc: 'Triệu hồi tử thi hộ vệ, phun độc khí và sương mù u ám.',
        stats: { hp: 135, mp: 110, atk: 15, def: 11, spd: 142, luck: 8 },
        skills: [
          { name: 'Độc Khí',    mp: 9,  cd: 1.8, aim: true,  fx: 'fx_doc_khi',    unlockRealm: 0, unlockLayer: 1 },
          { name: 'Triệu Thi',  mp: 24, cd: 7.0, aim: false, fx: 'fx_khoi_bui_a', unlockRealm: 0, unlockLayer: 1 },
          { name: 'Sương Mù',   mp: 18, cd: 5.5, aim: true,  fx: 'fx_suong_mu',   unlockRealm: 0, unlockLayer: 3 },
          { name: 'Thi Bạo',    mp: 26, cd: 9.5, aim: false, fx: 'fx_khoi_bui_b', unlockRealm: 1, unlockLayer: 1 }
        ]
      },
      MA: {
        id: 'MA', name: 'Ma Tu', color: '#ed64a6',
        desc: 'Sức mạnh bùng nổ, huyết nhãn hút máu và nhập ma đánh đổi sinh lực.',
        stats: { hp: 125, mp: 95, atk: 22, def: 6, spd: 158, luck: 7 },
        skills: [
          { name: 'Huyết Nhãn', mp: 7,  cd: 1.3, aim: true,  fx: 'fx_huyet_nhan', unlockRealm: 0, unlockLayer: 1 },
          { name: 'Hắc Cầu',    mp: 16, cd: 4.2, aim: true,  fx: 'fx_hac_cau',    unlockRealm: 0, unlockLayer: 1 },
          { name: 'Nhập Ma',    mp: 10, cd: 9.5, aim: false, fx: 'fx_doc_khi',    unlockRealm: 0, unlockLayer: 3 },
          { name: 'Ma Diệt',    mp: 28, cd: 10.5,aim: false, fx: 'fx_huyet_nhan', unlockRealm: 1, unlockLayer: 1 }
        ]
      }
    },

    // Bảng mapping 27 quái & 9 boss theo từng biome (dễ chỉnh sửa)
    BIOME_SPAWNS: {
      start:      { el: 'MOC',  mobs: ['mob_heo_rung', 'mob_soi_rung', 'mob_tho_linh', 'mob_nhen_hang', 'mob_ken_ken'], boss: 'boss_ho_vuong' },
      z2_swamp:   { el: 'THUY', mobs: ['mob_ca_sau_bun', 'mob_ran_dam_lay', 'mob_coc_doc'], boss: 'boss_thiem_thu_vuong' },
      z3_desert:  { el: 'KIM',  mobs: ['mob_bo_cap_cat', 'mob_van_xa', 'mob_nham_thach'], boss: 'boss_sa_long_vuong' },
      z4_cave:    { el: 'THO',  mobs: ['mob_doi_quy', 'mob_nhen_hang', 'mob_cuong_thi'], boss: 'boss_huyet_doi_vuong' },
      z5_snow:    { el: 'THUY', mobs: ['mob_bang_ho_ly', 'mob_bao_tuyet', 'mob_nguoi_tuyet'], boss: 'boss_han_bang_long' },
      z6_volcano: { el: 'HOA',  mobs: ['mob_hoa_ho', 'mob_hoa_than_lan'], boss: 'boss_hoa_lan_thu' },
      z7_sky:     { el: 'KIM',  mobs: ['mob_thanh_dieu', 'mob_tien_hac'], boss: 'boss_thien_bang' },
      z8_demon:   { el: 'HOA',  mobs: ['mob_huyet_ma', 'mob_ma_binh', 'mob_kiep_anh', 'mob_cuong_thi', 'mob_xac_uop', 'mob_doi_quy', 'mob_ta_linh'], boss: 'boss_ma_ton' },
      z9_thunder: { el: 'KIM',  mobs: ['mob_loi_dieu', 'mob_loi_thu'], boss: 'boss_loi_kiep_long' }
    },

    // Cho phép chỉnh tay giá trị 9-slice nếu thấy viền bị méo trên máy thật
    UI_SLICE_OVERRIDES: {}
  };
})(window.VPQC);
