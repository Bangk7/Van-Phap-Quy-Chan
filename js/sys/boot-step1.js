(function (VPQC) {
  'use strict';

  // Khởi động Bước 1: Màn tải -> Tạo nhân vật (xem trước trực tiếp) -> Sân tập di chuyển cảm ứng
  const Step1 = {
    state: 'LOADING', // LOADING | CREATE | TEST_ARENA
    selectedGender: 'male',
    selectedPath: 'KIEM',
    rolledRoots: ['KIM'],
    previewAnim: 'idle',
    previewAnimator: null,
    rotateDismissed: false,

    joy: { active: false, id: null, ox: 0, oy: 0, cx: 0, cy: 0, dx: 0, dy: 0, maxR: 54 },
    keys: {},
    camX: 0, camY: 0,
    lastTime: 0,

    async start() {
      // Xóa trắng save cũ 6 cảnh giới để tránh xung đột với 9 cảnh giới mới
      try { localStorage.removeItem(VPQC.Config.OLD_SAVE_KEY); } catch {}

      this.canvas = document.getElementById('gameCanvas');
      this.ctx = this.canvas.getContext('2d', { alpha: false });
      this.resize();
      window.addEventListener('resize', () => this.resize());
      window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 120));

      document.getElementById('btnDismissRotate').onclick = () => {
        this.rotateDismissed = true;
        this.checkOrientation();
      };

      // Nạp tài nguyên cốt lõi và vẽ màn tải
      await VPQC.AssetLoader.preloadCore((ratio, msg) => this.renderLoading(ratio, msg));

      this.setupCreateUI();
      this.setupControls();
      this.state = 'CREATE';
      document.getElementById('loadingOverlay').classList.add('hidden');
      const createEl = document.getElementById('createOverlay');
      createEl.classList.remove('hidden');
      createEl.style.backgroundImage = 'url("assets/ui/bg/bg_character_select.webp")';

      this.lastTime = performance.now();
      requestAnimationFrame(t => this.loop(t));
    },

    renderLoading(ratio, msg) {
      const c = document.getElementById('loadingCanvas');
      const w = window.innerWidth, h = window.innerHeight;
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#090c12';
      ctx.fillRect(0, 0, w, h);

      const bg = VPQC.UIManager.getImage('bg_loading');
      if (bg) {
        const scale = Math.max(w / bg.width, h / bg.height);
        const bw = bg.width * scale, bh = bg.height * scale;
        ctx.drawImage(bg, (w - bw) / 2, (h - bh) / 2, bw, bh);
      }

      const barW = Math.min(420, w * 0.72), barH = 34;
      VPQC.UIManager.drawBarFill(ctx, 'bar_long_frame', 'part_fill_exp_yellow', (w - barW) / 2, h - 88, barW, barH, ratio, 0.03, 0.22);
      document.getElementById('loadingText').textContent = msg;
    },

    setupCreateUI() {
      // Danh sách 5 hướng tu luyện
      const list = document.getElementById('pathList');
      list.innerHTML = '';
      for (const key of Object.keys(VPQC.Config.PATHS)) {
        const p = VPQC.Config.PATHS[key];
        const card = document.createElement('div');
        card.className = 'path-card' + (key === this.selectedPath ? ' selected' : '');
        card.innerHTML = `<div class="path-card-title" style="color:${p.color}">${p.name}</div><div class="path-card-desc">${p.desc}</div>`;
        card.onclick = () => {
          this.selectedPath = key;
          list.querySelectorAll('.path-card').forEach(el => el.classList.remove('selected'));
          card.classList.add('selected');
        };
        list.appendChild(card);
      }

      // Chọn giới tính
      const setGender = g => {
        this.selectedGender = g;
        document.getElementById('btnGenderMale').classList.toggle('active', g === 'male');
        document.getElementById('btnGenderFemale').classList.toggle('active', g === 'female');
        this.syncPreviewAnimator();
      };
      document.getElementById('btnGenderMale').onclick = () => setGender('male');
      document.getElementById('btnGenderFemale').onclick = () => setGender('female');

      // Chọn animation xem trước (idle / walk 4 hướng)
      document.querySelectorAll('button[data-prev]').forEach(btn => {
        btn.onclick = () => {
          this.previewAnim = btn.dataset.prev;
          document.querySelectorAll('button[data-prev]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.previewAnimator.play(this.previewAnim, true, true);
        };
      });

      document.getElementById('inputSeed').value = VPQC.Utils.randomSeedString();
      document.getElementById('btnRandSeed').onclick = () => { document.getElementById('inputSeed').value = VPQC.Utils.randomSeedString(); };
      document.getElementById('btnRollRoot').onclick = () => this.rollRoots();
      this.rollRoots();
      this.syncPreviewAnimator();

      // Vào sân tập Bước 1
      document.getElementById('btnStartGame').onclick = () => {
        VPQC.Player.init(document.getElementById('inputName').value, this.selectedGender, this.selectedPath, this.rolledRoots);
        VPQC.Player.x = 0; VPQC.Player.y = 0;
        this.state = 'TEST_ARENA';
        document.getElementById('createOverlay').classList.add('hidden');
        document.getElementById('step1Bar').classList.remove('hidden');
        this.updateStep1Info();
      };

      // Các nút test nhanh Bước 1
      document.getElementById('btnTestRealm').onclick = () => {
        const P = VPQC.Player;
        P.realmIdx = (P.realmIdx + 1) % VPQC.Config.REALMS.length;
        P.recalcStats(true);
        P.updateOutfit();
        this.updateStep1Info();
        this.toast(`Đột phá đạt ${P.getRealmLabel()} (${P.charId})`);
      };
      document.getElementById('btnTestMeditate').onclick = () => VPQC.Player.toggleMeditate();
      document.getElementById('btnBackCreate').onclick = () => {
        this.state = 'CREATE';
        document.getElementById('step1Bar').classList.add('hidden');
        document.getElementById('createOverlay').classList.remove('hidden');
      };
    },

    syncPreviewAnimator() {
      const charId = this.selectedGender === 'female' ? 'char_female' : 'char_white';
      const meta = VPQC.AssetLoader.spritesManifest.characters[charId];
      this.previewAnimator = new VPQC.Animator(meta, { idle: 7, walk_down: 9, walk_up: 9, walk_left: 9, walk_right: 9 });
      this.previewAnimator.play(this.previewAnim, true, true);
    },

    rollRoots() {
      const keys = Object.keys(VPQC.Config.ELEMENTS);
      const count = Math.random() < 0.42 ? 1 : 2;
      const chosen = [];
      while (chosen.length < count) {
        const k = keys[Math.floor(Math.random() * keys.length)];
        if (!chosen.includes(k)) chosen.push(k);
      }
      this.rolledRoots = chosen;
      document.getElementById('rootDisplay').innerHTML = chosen.map(k => {
        const e = VPQC.Config.ELEMENTS[k];
        return `<span class="element-pill" style="background:${e.bg}; color:${e.color}">${e.name} Linh Căn</span>`;
      }).join('');
      document.getElementById('rootBonusDesc').textContent = count === 1
        ? 'Thiên Linh Căn: Tu luyện +25%, khắc hệ +32%.'
        : 'Song Linh Căn: Tu luyện +10%, linh hoạt nhiều hệ.';
    },

    setupControls() {
      this.canvas.addEventListener('pointerdown', e => {
        if (this.state !== 'TEST_ARENA') return;
        const x = e.clientX, y = e.clientY, W = window.innerWidth, H = window.innerHeight;
        // Nút đánh thường (phải dưới) & nút lướt né
        if (VPQC.Utils.dist(x, y, W - 88, H - 78) <= 44) { VPQC.Player.triggerAttack(); return; }
        if (VPQC.Utils.dist(x, y, W - 180, H - 68) <= 34) { VPQC.Player.triggerDash(this.joy.dx, this.joy.dy); return; }
        if (x < W * 0.55 && !this.joy.active) {
          this.joy = { active: true, id: e.pointerId, ox: x, oy: y, cx: x, cy: y, dx: 0, dy: 0, maxR: 54 };
        }
      });
      window.addEventListener('pointermove', e => {
        if (!this.joy.active || e.pointerId !== this.joy.id) return;
        const dx = e.clientX - this.joy.ox, dy = e.clientY - this.joy.oy, d = Math.hypot(dx, dy);
        if (d > this.joy.maxR) { this.joy.cx = this.joy.ox + (dx / d) * this.joy.maxR; this.joy.cy = this.joy.oy + (dy / d) * this.joy.maxR; }
        else { this.joy.cx = e.clientX; this.joy.cy = e.clientY; }
        this.joy.dx = d < 8 ? 0 : (dx / d) * Math.min(1, d / this.joy.maxR);
        this.joy.dy = d < 8 ? 0 : (dy / d) * Math.min(1, d / this.joy.maxR);
      });
      const endJoy = e => { if (this.joy.active && e.pointerId === this.joy.id) { this.joy.active = false; this.joy.dx = 0; this.joy.dy = 0; } };
      window.addEventListener('pointerup', endJoy);
      window.addEventListener('pointercancel', endJoy);
      window.addEventListener('keydown', e => {
        if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
        this.keys[e.code] = true;
        if (this.state === 'TEST_ARENA' && e.code === 'Space') { e.preventDefault(); VPQC.Player.triggerDash(this.getMove().x, this.getMove().y); }
        if (this.state === 'TEST_ARENA' && e.code === 'KeyJ') VPQC.Player.triggerAttack();
      });
      window.addEventListener('keyup', e => { this.keys[e.code] = false; });
    },

    getMove() {
      let x = this.joy.dx, y = this.joy.dy;
      if (this.keys.KeyW || this.keys.ArrowUp) y -= 1;
      if (this.keys.KeyS || this.keys.ArrowDown) y += 1;
      if (this.keys.KeyA || this.keys.ArrowLeft) x -= 1;
      if (this.keys.KeyD || this.keys.ArrowRight) x += 1;
      const len = Math.hypot(x, y);
      return len > 1 ? { x: x / len, y: y / len } : { x, y };
    },

    updateStep1Info() {
      const P = VPQC.Player;
      document.getElementById('step1Info').textContent = `${P.name} • ${VPQC.Config.PATHS[P.pathId].name} • ${P.getRealmLabel()}`;
    },

    toast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg; el.classList.add('show');
      clearTimeout(this._t); this._t = setTimeout(() => el.classList.remove('show'), 2200);
    },

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, VPQC.Config.MAX_DPR);
      this.viewW = window.innerWidth; this.viewH = window.innerHeight;
      this.canvas.width = Math.floor(this.viewW * dpr);
      this.canvas.height = Math.floor(this.viewH * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.ctx.imageSmoothingEnabled = false;
      VPQC.UIManager.clearCache();
      this.checkOrientation();
    },

    checkOrientation() {
      const isPortrait = window.innerHeight > window.innerWidth * 1.05;
      document.getElementById('rotateOverlay').classList.toggle('show', isPortrait && !this.rotateDismissed);
    },

    loop(now) {
      requestAnimationFrame(t => this.loop(t));
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;

      if (this.state === 'CREATE') {
        this.renderPreview(dt);
      } else if (this.state === 'TEST_ARENA') {
        const mv = this.getMove();
        VPQC.Player.update(dt, mv.x, mv.y);
        this.camX = VPQC.Utils.lerp(this.camX, VPQC.Player.x - this.viewW / 2, Math.min(1, dt * 8));
        this.camY = VPQC.Utils.lerp(this.camY, VPQC.Player.y - this.viewH / 2, Math.min(1, dt * 8));
        this.renderArena();
      }
    },

    renderPreview(dt) {
      if (!this.previewAnimator) return;
      this.previewAnimator.update(dt);
      const c = document.getElementById('previewCanvas');
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, c.width, c.height);
      const charId = this.selectedGender === 'female' ? 'char_female' : 'char_white';
      const img = VPQC.AssetLoader.getImage(`assets/characters/${charId}/${charId}_spritesheet.png`);
      this.previewAnimator.draw(ctx, img, c.width / 2, c.height - 20, 1.5, false);
    },

    renderArena() {
      const ctx = this.ctx, W = this.viewW, H = this.viewH;
      const camX = Math.floor(this.camX), camY = Math.floor(this.camY);

      // Nền cỏ lưới đơn giản để test di chuyển Bước 1
      ctx.fillStyle = '#2d4f32';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      const step = 64;
      for (let x = -(camX % step); x < W; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = -(camY % step); y < H; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      VPQC.Player.render(ctx, camX, camY);

      // Vẽ Joystick & nút Đánh bằng UIManager (ảnh thật từ assets/ui/hud_parts/)
      if (this.joy.active) {
        VPQC.UIManager.drawButton(ctx, { normal: 'part_joystick_base' }, this.joy.ox, this.joy.oy, 108, 108);
        VPQC.UIManager.drawButton(ctx, { normal: 'part_joystick_knob' }, this.joy.cx, this.joy.cy, 44, 44);
      }
      VPQC.UIManager.drawButton(ctx, { normal: 'part_btn_attack_a' }, W - 88, H - 78, 84, 84);
      VPQC.UIManager.drawButton(ctx, { normal: 'part_btn_skill_blank' }, W - 180, H - 68, 62, 62);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center';
      ctx.fillText('Lướt', W - 180, H - 64);
    }
  };

  window.addEventListener('DOMContentLoaded', () => Step1.start());
})(window.VPQC);
