(function (VPQC) {
  'use strict';

  // Quản lý nạp JSON & PNG bằng fetch, cache vào Map, hỗ trợ nạp lười & giải phóng vùng xa
  VPQC.AssetLoader = {
    jsonCache: new Map(),
    imgCache: new Map(),
    loadedBiomes: new Set(),

    spritesManifest: null,
    outfitsManifest: null,
    uiManifest: null,
    tilesManifest: null,
    itemsManifest: null,
    npcsManifest: null,

    async fetchJSON(path) {
      if (this.jsonCache.has(path)) return this.jsonCache.get(path);
      try {
        const res = await fetch(path);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        this.jsonCache.set(path, data);
        return data;
      } catch (err) {
        console.warn('[AssetLoader] Không đọc được JSON:', path, err.message);
        return null;
      }
    },

    loadImage(path) {
      if (this.imgCache.has(path)) return Promise.resolve(this.imgCache.get(path));
      return new Promise(resolve => {
        const img = new Image();
        img.onload = () => {
          this.imgCache.set(path, img);
          resolve(img);
        };
        img.onerror = () => {
          console.warn('[AssetLoader] Thiếu ảnh:', path);
          this.imgCache.set(path, null);
          resolve(null);
        };
        img.src = path;
      });
    },

    getImage(path) {
      return this.imgCache.get(path) || null;
    },

    // Nạp các manifest chính + ảnh thiết yếu cho màn tải, tạo nhân vật và nhân vật khởi đầu
    async preloadCore(onProgress) {
      const report = (done, total, msg) => {
        if (onProgress) onProgress(Math.min(1, done / Math.max(1, total)), msg);
      };

      report(0, 10, 'Đang đọc cấu hình tài nguyên...');
      const [spr, out, ui, tiles, items, npcs] = await Promise.all([
        this.fetchJSON('assets/sprites_manifest.json'),
        this.fetchJSON('assets/characters/char_outfits.json'),
        this.fetchJSON('assets/ui/ui_manifest.json'),
        this.fetchJSON('assets/tiles/tiles_manifest.json'),
        this.fetchJSON('assets/icons/items_spritesheet.json'),
        this.fetchJSON('assets/npcs/npcs_manifest.json')
      ]);

      this.spritesManifest = spr || { characters: {}, monsters: {}, effects: {}, npcs: {} };
      this.outfitsManifest = out || { male_by_realm_id: { char_white: 1 }, female: 'char_female' };
      this.uiManifest = ui || { items: {} };
      this.tilesManifest = tiles || {};
      this.itemsManifest = items || { cell: 48, icons: {} };
      this.npcsManifest = npcs || {};

      // Danh sách ảnh cốt lõi nạp trước (màn hình tải, chọn nhân vật, char_white, char_female, UI cơ bản)
      const coreImages = [
        'assets/characters/char_white/char_white_spritesheet.png',
        'assets/characters/char_female/char_female_spritesheet.png'
      ];

      const uiPriority = [
        'bg_loading', 'bg_character_select', 'bar_long_frame', 'part_fill_exp_yellow',
        'part_joystick_base', 'part_joystick_knob', 'part_btn_attack_a', 'part_btn_attack_b',
        'part_btn_skill_blank', 'part_btn_skill_pressed', 'part_btn_skill_disabled'
      ];
      for (const key of uiPriority) {
        const entry = this.uiManifest.items[key];
        if (entry && entry.file) coreImages.push('assets/' + entry.file);
      }

      let done = 0;
      const total = coreImages.length;
      await Promise.all(coreImages.map(async path => {
        await this.loadImage(path);
        done++;
        report(done, total, `Đang nạp tài nguyên... ${Math.round((done / total) * 100)}%`);
      }));
    },

    // Nạp lười bộ trang phục nhân vật khi đột phá lên cảnh giới mới
    async ensureCharacter(charId) {
      const path = `assets/characters/${charId}/${charId}_spritesheet.png`;
      if (!this.imgCache.has(path)) await this.loadImage(path);
      return this.getImage(path);
    },

    // Nạp lười tileset của biome khi người chơi tiến gần
    async loadBiomeTiles(biomeKey) {
      if (this.loadedBiomes.has(biomeKey)) return;
      const cfg = this.tilesManifest && this.tilesManifest[biomeKey];
      if (!cfg || !cfg.items) return;
      this.loadedBiomes.add(biomeKey);
      await Promise.all(cfg.items.map(it => this.loadImage(`assets/tiles/${biomeKey}/${it.file}`)));
    },

    // Giải phóng ảnh tileset của biome ở xa để tiết kiệm RAM trên điện thoại
    releaseBiomeTiles(biomeKey) {
      if (!this.loadedBiomes.has(biomeKey)) return;
      const cfg = this.tilesManifest && this.tilesManifest[biomeKey];
      if (cfg && cfg.items) {
        for (const it of cfg.items) this.imgCache.delete(`assets/tiles/${biomeKey}/${it.file}`);
      }
      this.loadedBiomes.delete(biomeKey);
    }
  };
})(window.VPQC);
