(function (VPQC) {
  'use strict';

  const Step2 = {
    state: 'LOADING',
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
    biomeCheckTimer: 0,
    nearNpc: null,
    activeNpc: null,

    async start() {
      try { localStorage.removeItem(VPQC.Config.OLD_SAVE_KEY); } catch {}
      this.canvas = document.getElementById('gameCanvas');
      this.ctx = this.canvas.getContext('2d', { alpha: false });
      VPQC.Lighting.init();
      this.resize();
      window.addEventListener('resize', () => this.resize());
      window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 120));

      document.getElementById('btnDismissRotate').onclick = () => { this.rotateDismissed = true; this.checkOrientation(); };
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
      const c = document.getElementById('loadingCanvas'), w = window.innerWidth, h = window.innerHeight;
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#090c12'; ctx.fillRect(0, 0, w, h);
      const bg = VPQC.UIManager.getImage('bg_loading');
      if (bg) {
        const s = Math.max(w / bg.width, h / bg.height);
        ctx.drawImage(bg, (w - bg.width * s) / 2, (h - bg.height * s) / 2, bg.width * s, bg.height * s);
      }
      const barW = Math.min(420, w * 0.72), barH = 34;
      VPQC.UIManager.drawBarFill(ctx, 'bar_long_frame', 'part_fill_exp_yellow', (w - barW) / 2, h - 88, barW, barH, ratio, 0.03, 0.22);
      document.getElementById('loadingText').textContent = msg;
    },

    setupCreateUI() {
      const list = document.getElementById('pathList'); list.innerHTML = '';
      for (const key of Object.keys(VPQC.Config.PATHS)) {
        const p = VPQC.Config.PATHS[key], card = document.createElement('div');
        card.className = 'path-card' + (key === this.selectedPath ? ' selected' : '');
        card.innerHTML = `<div class="path-card-title" style="color:${p.color}">${p.name}</div><div class="path-card-desc">${p.desc}</div>`;
        card.onclick = () => { this.selectedPath = key; list.querySelectorAll('.path-card').forEach(el => el.classList.remove('selected')); card.classList.add('selected'); };
        list.appendChild(card);
      }
      const setGender = g => {
        this.selectedGender = g;
        document.getElementById('btnGenderMale').classList.toggle('active', g === 'male');
        document.getElementById('btnGenderFemale').classList.toggle('active', g === 'female');
        this.syncPreviewAnimator();
      };
      document.getElementById('btnGenderMale').onclick = () => setGender('male');
      document.getElementById('btnGenderFemale').onclick = () => setGender('female');
      document.querySelectorAll('button[data-prev]').forEach(btn => {
        btn.onclick = () => {
          this.previewAnim = btn.dataset.prev;
          document.querySelectorAll('button[data-prev]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active'); this.previewAnimator.play(this.previewAnim, true, true);
        };
      });
      document.getElementById('inputSeed').value = VPQC.Utils.randomSeedString();
      document.getElementById('btnRandSeed').onclick = () => { document.getElementById('inputSeed').value = VPQC.Utils.randomSeedString(); };
      document.getElementById('btnRollRoot').onclick = () => this.rollRoots();
      this.rollRoots(); this.syncPreviewAnimator();

      document.getElementById('btnStartGame').onclick = () => {
        const seed = document.getElementById('inputSeed').value.trim().toUpperCase() || VPQC.Utils.randomSeedString();
        VPQC.World.generate(seed);
        VPQC.Player.init(document.getElementById('inputName').value, this.selectedGender, this.selectedPath, this.rolledRoots);
        const center = (VPQC.World.size / 2) * VPQC.Config.TILE_SIZE;
        VPQC.Player.x = center; VPQC.Player.y = center + 80;
        this.camX = VPQC.Player.x - this.viewW / 2; this.camY = VPQC.Player.y - this.viewH / 2;
        this.state = 'PLAYING';
        document.getElementById('createOverlay').classList.add('hidden');
        document.getElementById('step1Bar').classList.remove('hidden');
        this.updateInfo();
        this.toast(`Chào mừng tới Thanh Vân Thôn! Seed: ${VPQC.World.seedStr}`);
      };

      document.getElementById('btnTestRealm').onclick = () => {
        const P = VPQC.Player;
        P.realmIdx = (P.realmIdx + 1) % VPQC.Config.REALMS.length;
        P.recalcStats(true); P.updateOutfit(); this.updateInfo();
        this.toast(`Đột phá đạt ${P.getRealmLabel()}`);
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
      const keys = Object.keys(VPQC.Config.ELEMENTS), count = Math.random() < 0.42 ? 1 : 2, chosen = [];
      while (chosen.length < count) { const k = keys[Math.floor(Math.random() * keys.length)]; if (!chosen.includes(k)) chosen.push(k); }
      this.rolledRoots = chosen;
      document.getElementById('rootDisplay').innerHTML = chosen.map(k => `<span class="element-pill" style="background:${VPQC.Config.ELEMENTS[k].bg}; color:${VPQC.Config.ELEMENTS[k].color}">${VPQC.Config.ELEMENTS[k].name} Linh Căn</span>`).join('');
      document.getElementById('rootBonusDesc').textContent = count === 1 ? 'Thiên Linh Căn: Tu luyện +25%, khắc hệ +32%.' : 'Song Linh Căn: Tu luyện +10%, linh hoạt nhiều hệ.';
    },

    setupControls() {
      this.canvas.addEventListener('pointerdown', e => {
        if (this.state !== 'PLAYING') return;
        const x = e.clientX, y = e.clientY, W = window.innerWidth, H = window.innerHeight;
        if (this.nearNpc && VPQC.Utils.dist(x, y, W - 180, H - 140) <= 34) {
          this.talkTo(this.nearNpc); return;
        }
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
        if (this.state === 'PLAYING' && e.code === 'Space') { e.preventDefault(); VPQC.Player.triggerDash(this.getMove().x, this.getMove().y); }
        if (this.state === 'PLAYING' && e.code === 'KeyJ') VPQC.Player.triggerAttack();
        if (this.state === 'PLAYING' && e.code === 'KeyE' && this.nearNpc) this.talkTo(this.nearNpc);
      });
      window.addEventListener('keyup', e => { this.keys[e.code] = false; });
    },

    talkTo(npc) {
      if (this.activeNpc) this.activeNpc.talking = false;
      this.activeNpc = npc;
      npc.talking = true;
      this.toast(`${npc.name}: "${npc.quote}"`);
      clearTimeout(this._talkTimer);
      this._talkTimer = setTimeout(() => { npc.talking = false; this.activeNpc = null; }, 3200);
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

    updateInfo() {
      const P = VPQC.Player;
      const bName = VPQC.World.getBiomeName(VPQC.World.getBiomeAtWorld(P.x, P.y));
      document.getElementById('step1Info').textContent = `${P.getRealmLabel()} • ${bName} • ${VPQC.Lighting.getTimeLabel()}`;
    },

    toast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg; el.classList.add('show');
      clearTimeout(this._t); this._t = setTimeout(() => el.classList.remove('show'), 3200);
    },

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, VPQC.Config.MAX_DPR);
      this.viewW = window.innerWidth; this.viewH = window.innerHeight;
      this.canvas.width = Math.floor(this.viewW * dpr);
      this.canvas.height = Math.floor(this.viewH * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.ctx.imageSmoothingEnabled = false;
      VPQC.Lighting.resize(this.viewW, this.viewH);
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
      } else if (this.state === 'PLAYING') {
        const mv = this.getMove();
        const P = VPQC.Player, oldX = P.x, oldY = P.y;
        P.update(dt, mv.x, mv.y);
        // Chặn va chạm với nước/dung nham/nhà/deco lớn
        if (VPQC.World.isBlocked(P.x, oldY)) P.x = oldX;
        if (VPQC.World.isBlocked(P.x, P.y)) P.y = oldY;

        VPQC.World.updateNPCs(dt);
        VPQC.Lighting.update(dt);

        // Tìm NPC gần nhất để hiện nút Nói
        this.nearNpc = null; let bestD = 88;
        for (const n of VPQC.World.npcs) {
          const d = VPQC.Utils.dist(P.x, P.y, n.x, n.y);
          if (d < bestD) { bestD = d; this.nearNpc = n; }
        }

        this.biomeCheckTimer += dt;
        if (this.biomeCheckTimer >= 0.8) {
          this.biomeCheckTimer = 0;
          VPQC.World.ensureNearbyBiomes(P.x, P.y);
          this.updateInfo();
        }

        this.camX = VPQC.Utils.lerp(this.camX, P.x - this.viewW / 2, Math.min(1, dt * 8));
        this.camY = VPQC.Utils.lerp(this.camY, P.y - this.viewH / 2, Math.min(1, dt * 8));
        this.renderWorld();
      }
    },

    renderPreview(dt) {
      if (!this.previewAnimator) return;
      this.previewAnimator.update(dt);
      const c = document.getElementById('previewCanvas'), ctx = c.getContext('2d');
      ctx.clearRect(0, 0, c.width, c.height);
      const charId = this.selectedGender === 'female' ? 'char_female' : 'char_white';
      const img = VPQC.AssetLoader.getImage(`assets/characters/${charId}/${charId}_spritesheet.png`);
      this.previewAnimator.draw(ctx, img, c.width / 2, c.height - 20, 1.5, false);
    },

    renderWorld() {
      const ctx = this.ctx, W = this.viewW, H = this.viewH;
      const camX = Math.floor(this.camX), camY = Math.floor(this.camY);

      ctx.fillStyle = '#090c12'; ctx.fillRect(0, 0, W, H);
      VPQC.World.renderGround(ctx, camX, camY, W, H);
      VPQC.World.renderEntities(ctx, camX, camY, W, H);
      VPQC.Lighting.render(ctx, camX, camY, W, H, 'high');

      // Mini-map góc trên phải
      if (VPQC.World.minimapCanvas) {
        const ms = 96, mx = W - ms - 12, my = 12, ts = VPQC.Config.TILE_SIZE;
        const px = Math.floor(VPQC.Player.x / ts), py = Math.floor(VPQC.Player.y / ts), r = 28;
        ctx.fillStyle = 'rgba(8,12,20,0.85)'; ctx.fillRect(mx - 2, my - 2, ms + 4, ms + 4);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(VPQC.World.minimapCanvas, px - r, py - r, r * 2, r * 2, mx, my, ms, ms);
        ctx.strokeStyle = '#c9a66b'; ctx.lineWidth = 2; ctx.strokeRect(mx - 1, my - 1, ms + 2, ms + 2);
        ctx.fillStyle = '#fff'; ctx.fillRect(mx + ms / 2 - 2, my + ms / 2 - 2, 4, 4);
      }

      // Điều khiển cảm ứng
      if (this.joy.active) {
        VPQC.UIManager.drawButton(ctx, { normal: 'part_joystick_base' }, this.joy.ox, this.joy.oy, 108, 108);
        VPQC.UIManager.drawButton(ctx, { normal: 'part_joystick_knob' }, this.joy.cx, this.joy.cy, 44, 44);
      }
      VPQC.UIManager.drawButton(ctx, { normal: 'part_btn_attack_a' }, W - 88, H - 78, 84, 84);
      VPQC.UIManager.drawButton(ctx, { normal: 'part_btn_skill_blank' }, W - 180, H - 68, 62, 62);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center';
      ctx.fillText('Lướt', W - 180, H - 64);

      if (this.nearNpc) {
        VPQC.UIManager.drawButton(ctx, { normal: 'part_btn_skill_blank' }, W - 180, H - 140, 62, 62);
        ctx.fillStyle = '#9ae6b4'; ctx.fillText('Nói', W - 180, H - 136);
      }
    }
  };

  window.addEventListener('DOMContentLoaded', () => Step2.start());
})(window.VPQC);
