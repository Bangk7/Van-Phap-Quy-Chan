(function (VPQC) {
  'use strict';

  // Bản đồ mở 8 biome (dùng tileset assets/tiles/) + vùng khởi đầu vẽ cỏ bằng code + Thôn Làng & 12 NPC sprite thật
  VPQC.World = {
    seedStr: '',
    seedNum: 0,
    size: 140,
    chunkSize: 8,         // Mỗi chunk 8x8 ô (512x512px) cache vào offscreen canvas
    biomeGrid: null,      // Array<string> tên biome ('start', 'z2_swamp'...'z9_thunder')
    liquidGrid: null,     // Uint8Array (1 = nước/dung nham chặn đường)
    decoSmall: [],
    decoBig: [],
    buildings: [],
    lights: [],
    npcs: [],
    chunkCache: new Map(),
    minimapCanvas: null,
    bSprites: {},         // Cache sprite công trình thôn làng vẽ bằng code

    BIOME_KEYS: ['z2_swamp', 'z3_desert', 'z4_cave', 'z5_snow', 'z6_volcano', 'z7_sky', 'z8_demon', 'z9_thunder'],

    initBuildingSprites() {
      if (this.bSprites.hall) return;
      const mk = (roofD, roofM, wall, trim) => {
        const c = document.createElement('canvas'); c.width = 48; c.height = 42;
        const ctx = c.getContext('2d');
        // Mái ngói cong 2 tầng
        ctx.fillStyle = roofD; ctx.fillRect(3, 6, 42, 12); ctx.fillRect(8, 2, 32, 6);
        ctx.fillStyle = roofM; ctx.fillRect(5, 7, 38, 9); ctx.fillRect(10, 3, 28, 4);
        ctx.fillStyle = trim;  ctx.fillRect(2, 15, 44, 2); ctx.fillRect(19, 0, 10, 3);
        // Tường, cột gỗ, cửa chính & đèn lồng
        ctx.fillStyle = wall;     ctx.fillRect(7, 17, 34, 20);
        ctx.fillStyle = '#4a3222'; ctx.fillRect(7, 17, 3, 20); ctx.fillRect(38, 17, 3, 20);
        ctx.fillStyle = '#2d1c12'; ctx.fillRect(19, 23, 10, 14);
        ctx.fillStyle = '#e53e3e'; ctx.fillRect(12, 21, 3, 5); ctx.fillRect(33, 21, 3, 5);
        ctx.fillStyle = '#f6e05e'; ctx.fillRect(12, 23, 3, 2); ctx.fillRect(33, 23, 3, 2);
        // Bậc thềm đá
        ctx.fillStyle = '#a0aec0'; ctx.fillRect(14, 37, 20, 4);
        ctx.fillStyle = '#718096'; ctx.fillRect(14, 40, 20, 2);
        return c;
      };
      this.bSprites.hall    = mk('#1a365d', '#2b6cb0', '#edf2f7', '#f6d89c');
      this.bSprites.forge   = mk('#5c2018', '#9b2c2c', '#718096', '#f6ad55');
      this.bSprites.alchemy = mk('#1c4532', '#2f855a', '#f0fff4', '#68d391');
      this.bSprites.shop    = mk('#744210', '#b7791f', '#fffff0', '#f6e05e');
      this.bSprites.house   = mk('#4a5568', '#718096', '#e2e8f0', '#cbd5e0');
    },

    generate(seedStr) {
      this.initBuildingSprites();
      this.seedStr = seedStr || VPQC.Utils.randomSeedString();
      this.seedNum = VPQC.Utils.hashSeed(this.seedStr);
      this.size = VPQC.Config.WORLD_SIZE;
      this.chunkCache.clear();
      this.decoSmall = []; this.decoBig = []; this.buildings = []; this.lights = []; this.npcs = [];

      const N = this.size, cx = N / 2, cy = N / 2;
      const U = VPQC.Utils;
      const nElev  = U.createNoise2D(this.seedNum + 101);
      const nMoist = U.createNoise2D(this.seedNum + 2029);
      const nTemp  = U.createNoise2D(this.seedNum + 5051);
      const nLiq   = U.createNoise2D(this.seedNum + 8087);

      this.biomeGrid = new Array(N * N);
      this.liquidGrid = new Uint8Array(N * N);

      // 1. Phân bố 8 biome tự nhiên quanh vùng khởi đầu
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          const dist = Math.hypot(x - cx, y - cy);
          const idx = y * N + x;
          if (dist < VPQC.Config.SAFE_RADIUS + 4) {
            this.biomeGrid[idx] = 'start';
            continue;
          }
          const e = nElev(x * 0.028, y * 0.028);
          const m = nMoist(x * 0.028, y * 0.028);
          const t = nTemp(x * 0.026, y * 0.026);
          let b = 'z2_swamp';
          if (e > 0.72) b = t > 0.5 ? 'z7_sky' : 'z9_thunder';
          else if (t < 0.34) b = 'z5_snow';
          else if (t > 0.68) b = m < 0.48 ? 'z6_volcano' : 'z3_desert';
          else if (m > 0.62) b = 'z2_swamp';
          else if (e < 0.36) b = m < 0.45 ? 'z8_demon' : 'z4_cave';
          else b = m < 0.5 ? 'z3_desert' : 'z4_cave';

          this.biomeGrid[idx] = b;
          if (nLiq(x * 0.045, y * 0.045) < 0.24) this.liquidGrid[idx] = 1;
        }
      }

      // 2. Đặt deco nhỏ & deco lớn (tôn trọng units_w, units_h)
      const ts = VPQC.Config.TILE_SIZE;
      for (let y = 4; y < N - 4; y++) {
        for (let x = 4; x < N - 4; x++) {
          const idx = y * N + x;
          const b = this.biomeGrid[idx];
          if (b === 'start' || this.liquidGrid[idx]) continue;
          const role = VPQC.TileRoles[b];
          if (!role) continue;
          const r = U.hash2D(x, y, this.seedNum + 77);
          if (r < 0.012 && role.deco_big.length) {
            const pick = role.deco_big[Math.floor(U.hash2D(x, y, this.seedNum + 88) * role.deco_big.length)];
            this.decoBig.push({
              biome: b, file: pick.file, x: x * ts, y: y * ts,
              w: pick.units_w * ts, h: pick.units_h * ts, solid: pick.solid
            });
          } else if (r < 0.055 && role.deco_small.length) {
            const file = role.deco_small[Math.floor(U.hash2D(x, y, this.seedNum + 99) * role.deco_small.length)];
            this.decoSmall.push({ biome: b, file, x: x * ts, y: y * ts });
          }
        }
      }

      // 3. Xây Thôn Làng vùng an toàn + 12 NPC sprite thật
      this.buildVillage(cx, cy);
      this.buildMinimap();
      this.ensureNearbyBiomes(cx * ts, cy * ts);
    },

    buildVillage(cx, cy) {
      const ts = VPQC.Config.TILE_SIZE;
      const addBld = (type, ox, oy, label) => {
        const px = (cx + ox) * ts, py = (cy + oy) * ts;
        this.buildings.push({ type, x: px, y: py, w: 144, h: 126, label });
        this.lights.push({ x: px, y: py + 18, color: '#ffae52', radius: 220 });
      };
      addBld('hall',    0,  -6, 'Điện Tông Môn');
      addBld('forge',  -6,  -4, 'Luyện Khí Phường');
      addBld('alchemy', 6,  -4, 'Tiệm Đan Dược');
      addBld('shop',   -6,   4, 'Tiệm Tạp Hóa');
      addBld('house',   6,   4, 'Khách Điếm & Chợ');
      addBld('house',  -9,   0, 'Nhà Dân');
      addBld('house',   9,   0, 'Nhà Dân');

      // 12 NPC đọc từ npcs_manifest.json
      const defs = [
        { id: 'npc_truong_thon', ox: 0,   oy: -3.5, role: 'hall',     quote: 'Chào mừng đệ tử tới Thanh Vân Thôn! Kết giới làng bảo hộ ngươi khỏi yêu thú.' },
        { id: 'npc_tho_ren',     ox: -6,  oy: -1.5, role: 'forge',    quote: 'Mang Khoáng Thạch và Yêu Đan tới đây, ta rèn pháp bảo cho ngươi!' },
        { id: 'npc_thay_thuoc',  ox: 6,   oy: -1.5, role: 'alchemy',  quote: 'Đan dược hồi khí, hồi linh, đột phá đều có đủ tại tiệm ta.' },
        { id: 'npc_chu_tiem',    ox: -6,  oy: 6.5,  role: 'shop',     quote: 'Tạp hóa Thanh Vân — bán mọi vật phẩm cơ bản cho tu sĩ!' },
        { id: 'npc_thuong_nhan', ox: 5.5, oy: 6.5,  role: 'merchant', quote: 'Ta thu mua trang bị thừa và nguyên liệu hiếm với giá hậu hĩnh.' },
        { id: 'npc_dich_chuyen', ox: 3,   oy: -3.5, role: 'teleport', quote: 'Ta có thể mở trận pháp dịch chuyển tới các vùng đất ngươi đã đặt chân.' },
        { id: 'npc_linh_gac',    ox: 0,   oy: 9.5,  role: 'guard',    quote: 'Ngoài cổng làng là vùng hoang dã đầy yêu thú, đạo hữu cẩn trọng!' },
        { id: 'npc_dua_tre',     ox: -2,  oy: 1.5,  role: 'villager', quote: 'Lớn lên ta cũng muốn ngự phi kiếm bay lên trời!' },
        { id: 'npc_nong_dan',    ox: -8,  oy: 2.5,  role: 'villager', quote: 'Linh thảo quanh làng năm nay mọc tươi tốt lắm.' },
        { id: 'npc_ngu_dan',     ox: 8,   oy: 2.5,  role: 'villager', quote: 'Nghe nói ngoài Đầm Lầy có Thiềm Thừ Vương hung dữ lắm.' },
        { id: 'npc_thu_sinh',    ox: 2.5, oy: 1.5,  role: 'villager', quote: 'Ngũ hành tương khắc là căn bản của mọi trận chiến.' },
        { id: 'npc_ba_lao',      ox: -3,  oy: -2.5, role: 'villager', quote: 'Đêm xuống đèn lồng trong làng ấm áp biết bao.' }
      ];

      const manifest = VPQC.AssetLoader.npcsManifest || {};
      for (const d of defs) {
        const meta = manifest[d.id] || null;
        const anim = new VPQC.Animator(meta, { idle: 5, talking: 7, walk_down: 6, walk_up: 6, walk_left: 6, walk_right: 6 });
        anim.play('idle', true);
        VPQC.AssetLoader.loadImage(`assets/npcs/${d.id}/${d.id}_spritesheet.png`);
        this.npcs.push({
          id: d.id, name: meta ? meta.name : d.id, type: meta ? meta.type : 'npc',
          role: d.role, quote: d.quote,
          x: (cx + d.ox) * ts, y: (cy + d.oy) * ts,
          homeX: (cx + d.ox) * ts, homeY: (cy + d.oy) * ts,
          targetX: (cx + d.ox) * ts, targetY: (cy + d.oy) * ts,
          waitTimer: 2 + Math.random() * 4, talking: false, animator: anim
        });
      }
    },

    // Nạp lười tileset của biome hiện tại & kế cận, giải phóng biome xa
    ensureNearbyBiomes(wx, wy) {
      const ts = VPQC.Config.TILE_SIZE;
      const tx = Math.floor(wx / ts), ty = Math.floor(wy / ts);
      const needed = new Set();
      for (let dy = -16; dy <= 16; dy += 8) {
        for (let dx = -16; dx <= 16; dx += 8) {
          const b = this.getBiomeAtTile(tx + dx, ty + dy);
          if (b !== 'start') needed.add(b);
        }
      }
      for (const b of needed) {
        if (!VPQC.AssetLoader.loadedBiomes.has(b)) {
          VPQC.AssetLoader.loadBiomeTiles(b).then(() => this.chunkCache.clear());
        }
      }
      for (const loaded of Array.from(VPQC.AssetLoader.loadedBiomes)) {
        if (!needed.has(loaded)) {
          VPQC.AssetLoader.releaseBiomeTiles(loaded);
          this.chunkCache.clear();
        }
      }
    },

    getBiomeAtTile(tx, ty) {
      const x = VPQC.Utils.clamp(tx, 0, this.size - 1);
      const y = VPQC.Utils.clamp(ty, 0, this.size - 1);
      return this.biomeGrid[y * this.size + x] || 'start';
    },

    getBiomeAtWorld(wx, wy) {
      const ts = VPQC.Config.TILE_SIZE;
      return this.getBiomeAtTile(Math.floor(wx / ts), Math.floor(wy / ts));
    },

    getBiomeName(key) {
      if (key === 'start') return 'Thanh Vân Thôn';
      return (VPQC.TileRoles[key] && VPQC.TileRoles[key].name) ? VPQC.TileRoles[key].name : key;
    },

    isSafeZone(wx, wy) {
      const ts = VPQC.Config.TILE_SIZE, c = (this.size / 2) * ts;
      return VPQC.Utils.dist(wx, wy, c, c) < VPQC.Config.SAFE_RADIUS * ts;
    },

    isBlocked(wx, wy) {
      const ts = VPQC.Config.TILE_SIZE;
      const tx = VPQC.Utils.clamp(Math.floor(wx / ts), 0, this.size - 1);
      const ty = VPQC.Utils.clamp(Math.floor(wy / ts), 0, this.size - 1);
      if (this.liquidGrid[ty * this.size + tx]) return true;
      for (const b of this.buildings) {
        if (Math.abs(wx - b.x) < b.w * 0.42 && Math.abs(wy - (b.y - 6)) < b.h * 0.32) return true;
      }
      for (const d of this.decoBig) {
        if (!d.solid) continue;
        // Va chạm chỉ ở phần chân vật thể lớn
        if (wx > d.x + 12 && wx < d.x + d.w - 12 && wy > d.y + d.h - 36 && wy < d.y + d.h - 4) return true;
      }
      return false;
    },

    updateNPCs(dt) {
      for (const n of this.npcs) {
        if (n.talking) {
          if (n.type === 'npc') n.animator.play('talking', true);
          n.animator.update(dt);
          continue;
        }
        if (n.type === 'villager') {
          const d = VPQC.Utils.dist(n.x, n.y, n.targetX, n.targetY);
          if (d > 6) {
            const ang = Math.atan2(n.targetY - n.y, n.targetX - n.x);
            n.x += Math.cos(ang) * 42 * dt;
            n.y += Math.sin(ang) * 42 * dt;
            const dir = Math.abs(Math.cos(ang)) > Math.abs(Math.sin(ang)) ? (Math.cos(ang) > 0 ? 'right' : 'left') : (Math.sin(ang) > 0 ? 'down' : 'up');
            n.animator.play('walk_' + dir, true);
          } else {
            n.animator.play('idle', true);
            n.waitTimer -= dt;
            if (n.waitTimer <= 0) {
              n.waitTimer = 2.5 + Math.random() * 4;
              n.targetX = n.homeX + (Math.random() - 0.5) * 160;
              n.targetY = n.homeY + (Math.random() - 0.5) * 140;
            }
          }
        } else {
          n.animator.play('idle', true);
        }
        n.animator.update(dt);
      }
    },

    // Cache từng chunk 8x8 ô vào offscreen canvas để đạt 60 FPS
    getChunkCanvas(cx, cy) {
      const key = `${cx}_${cy}`;
      if (this.chunkCache.has(key)) return this.chunkCache.get(key);

      const cs = this.chunkSize, ts = VPQC.Config.TILE_SIZE;
      const c = document.createElement('canvas');
      c.width = cs * ts; c.height = cs * ts;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingEnabled = false;

      const startX = cx * cs, startY = cy * cs;
      const half = this.size / 2;

      for (let ly = 0; ly < cs; ly++) {
        for (let lx = 0; lx < cs; lx++) {
          const tx = startX + lx, ty = startY + ly;
          if (tx < 0 || ty < 0 || tx >= this.size || ty >= this.size) continue;
          const idx = ty * this.size + tx;
          const b = this.biomeGrid[idx];
          const px = lx * ts, py = ly * ts;

          if (b === 'start') {
            // Vùng khởi đầu (làng & đồng cỏ quanh làng) vẽ bằng code
            const isRoad = Math.abs(tx - half) <= 1 || Math.abs(ty - half) <= 1;
            const isPlaza = Math.abs(tx - half) <= 3 && Math.abs(ty - half) <= 3;
            ctx.fillStyle = (isRoad || isPlaza) ? '#8d7f68' : ((tx + ty) % 2 === 0 ? '#3a6134' : '#355930');
            ctx.fillRect(px, py, ts, ts);
            if (isRoad || isPlaza) {
              ctx.strokeStyle = 'rgba(0,0,0,0.12)';
              ctx.strokeRect(px + 1, py + 1, ts - 2, ts - 2);
            }
          } else {
            const role = VPQC.TileRoles[b];
            const list = this.liquidGrid[idx] ? role.liquid : role.ground;
            const h = VPQC.Utils.hash2D(tx, ty, this.seedNum + 13);
            const file = list[Math.floor(h * list.length)];
            const img = VPQC.AssetLoader.getImage(`assets/tiles/${b}/${file}`);
            if (img) ctx.drawImage(img, px, py, ts, ts);
            else { ctx.fillStyle = role.color; ctx.fillRect(px, py, ts, ts); }
          }
        }
      }

      if (this.chunkCache.size > 48) this.chunkCache.clear();
      this.chunkCache.set(key, c);
      return c;
    },

    buildMinimap() {
      const N = this.size, c = document.createElement('canvas');
      c.width = N; c.height = N;
      const ctx = c.getContext('2d');
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          const b = this.biomeGrid[y * N + x];
          ctx.fillStyle = b === 'start' ? '#4f7a42' : (VPQC.TileRoles[b] ? VPQC.TileRoles[b].color : '#333');
          ctx.fillRect(x, y, 1, 1);
        }
      }
      this.minimapCanvas = c;
    },

    renderGround(ctx, camX, camY, viewW, viewH) {
      const chunkPx = this.chunkSize * VPQC.Config.TILE_SIZE;
      const sx = Math.max(0, Math.floor(camX / chunkPx));
      const sy = Math.max(0, Math.floor(camY / chunkPx));
      const ex = Math.min(Math.ceil(this.size / this.chunkSize) - 1, Math.floor((camX + viewW) / chunkPx));
      const ey = Math.min(Math.ceil(this.size / this.chunkSize) - 1, Math.floor((camY + viewH) / chunkPx));

      ctx.imageSmoothingEnabled = false;
      for (let cy = sy; cy <= ey; cy++) {
        for (let cx = sx; cx <= ex; cx++) {
          const chunk = this.getChunkCanvas(cx, cy);
          ctx.drawImage(chunk, Math.round(cx * chunkPx - camX), Math.round(cy * chunkPx - camY));
        }
      }

      // Deco nhỏ trên mặt đất
      const ts = VPQC.Config.TILE_SIZE;
      for (const d of this.decoSmall) {
        if (d.x < camX - ts || d.x > camX + viewW + ts || d.y < camY - ts || d.y > camY + viewH + ts) continue;
        const img = VPQC.AssetLoader.getImage(`assets/tiles/${d.biome}/${d.file}`);
        if (img) ctx.drawImage(img, Math.round(d.x - camX), Math.round(d.y - camY), ts, ts);
      }

      // Kết giới bảo vệ nhẹ ở rìa Thôn Làng
      const cxW = (this.size / 2) * ts - camX, cyW = (this.size / 2) * ts - camY;
      ctx.save();
      ctx.strokeStyle = 'rgba(79, 209, 197, 0.3)';
      ctx.lineWidth = 3; ctx.setLineDash([12, 10]);
      ctx.beginPath(); ctx.arc(cxW, cyW, VPQC.Config.SAFE_RADIUS * ts, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    },

    renderEntities(ctx, camX, camY, viewW, viewH) {
      const list = [];
      for (const b of this.buildings) {
        if (b.x > camX - 180 && b.x < camX + viewW + 180 && b.y > camY - 180 && b.y < camY + viewH + 180) {
          list.push({ kind: 'bld', y: b.y + 30, obj: b });
        }
      }
      for (const d of this.decoBig) {
        if (d.x + d.w > camX && d.x < camX + viewW && d.y + d.h > camY && d.y < camY + viewH) {
          list.push({ kind: 'deco', y: d.y + d.h, obj: d });
        }
      }
      for (const n of this.npcs) {
        if (n.x > camX - 96 && n.x < camX + viewW + 96 && n.y > camY - 96 && n.y < camY + viewH + 96) {
          list.push({ kind: 'npc', y: n.y, obj: n });
        }
      }
      list.push({ kind: 'player', y: VPQC.Player.y, obj: VPQC.Player });
      list.sort((a, b) => a.y - b.y);

      for (const it of list) {
        if (it.kind === 'bld') {
          const b = it.obj, spr = this.bSprites[b.type];
          ctx.fillStyle = 'rgba(0,0,0,0.32)';
          ctx.fillRect(Math.round(b.x - camX - b.w / 2 + 10), Math.round(b.y - camY + b.h / 2 - 16), b.w - 20, 18);
          ctx.drawImage(spr, Math.round(b.x - camX - b.w / 2), Math.round(b.y - camY - b.h / 2), b.w, b.h);
          ctx.font = '700 12px system-ui'; ctx.textAlign = 'center';
          ctx.fillStyle = '#000'; ctx.fillText(b.label, Math.round(b.x - camX) + 1, Math.round(b.y - camY - b.h / 2) - 4);
          ctx.fillStyle = '#f6d89c'; ctx.fillText(b.label, Math.round(b.x - camX), Math.round(b.y - camY - b.h / 2) - 5);
        } else if (it.kind === 'deco') {
          const d = it.obj, img = VPQC.AssetLoader.getImage(`assets/tiles/${d.biome}/${d.file}`);
          if (img) ctx.drawImage(img, Math.round(d.x - camX), Math.round(d.y - camY), d.w, d.h);
        } else if (it.kind === 'npc') {
          const n = it.obj, img = VPQC.AssetLoader.getImage(`assets/npcs/${n.id}/${n.id}_spritesheet.png`);
          ctx.fillStyle = 'rgba(0,0,0,0.32)';
          ctx.beginPath(); ctx.ellipse(Math.round(n.x - camX), Math.round(n.y - camY), 14, 5, 0, 0, Math.PI * 2); ctx.fill();
          n.animator.draw(ctx, img, n.x - camX, n.y - camY, 1, false);
          ctx.font = '700 11px system-ui'; ctx.textAlign = 'center';
          ctx.fillStyle = '#000'; ctx.fillText(n.name, Math.round(n.x - camX) + 1, Math.round(n.y - camY) - 54);
          ctx.fillStyle = '#9ae6b4'; ctx.fillText(n.name, Math.round(n.x - camX), Math.round(n.y - camY) - 55);
        } else {
          VPQC.Player.render(ctx, camX, camY);
        }
      }
    }
  };
})(window.VPQC);
