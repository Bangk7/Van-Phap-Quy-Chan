(function (VPQC) {
  'use strict';

  // Quản lý nhân vật người chơi: 9 cảnh giới, 9 bộ trang phục nam / 1 bộ nữ + aura, animation chuẩn JSON
  VPQC.Player = {
    name: 'Hàn Lập',
    gender: 'male',
    pathId: 'KIEM',
    roots: ['KIM'],
    realmIdx: 0,
    layer: 1,
    xp: 0,
    xpMax: 90,

    x: 0, y: 0,
    dir: 'down',
    aimAngle: Math.PI / 2,
    hp: 100, maxHp: 100,
    mp: 100, maxMp: 100,
    atk: 20, def: 8, spd: 165, luck: 10,

    dashCd: 0, dashMaxCd: 1.4, dashTime: 0, dashVx: 0, dashVy: 0,
    atkCd: 0, actionLock: 0, meditating: false,

    charId: 'char_white',
    animator: null,

    init(name, gender, pathId, roots) {
      this.name = (name || 'Vô Danh').trim();
      this.gender = gender === 'female' ? 'female' : 'male';
      this.pathId = pathId || 'KIEM';
      this.roots = (roots && roots.length) ? roots.slice() : ['KIM'];
      this.realmIdx = 0;
      this.layer = 1;
      this.xp = 0;
      this.meditating = false;
      this.actionLock = 0;
      this.dashTime = 0;
      this.dashCd = 0;

      this.recalcStats(true);
      this.updateOutfit();
    },

    resolveCharId() {
      const out = VPQC.AssetLoader.outfitsManifest;
      if (this.gender === 'female') return out.female || 'char_female';
      const realmNum = this.realmIdx + 1;
      const map = out.male_by_realm_id || {};
      for (const key of Object.keys(map)) {
        if (map[key] === realmNum) return key;
      }
      return 'char_white';
    },

    updateOutfit() {
      this.charId = this.resolveCharId();
      const meta = VPQC.AssetLoader.spritesManifest.characters[this.charId];
      if (!this.animator) {
        this.animator = new VPQC.Animator(meta, {
          idle: 7, walk_down: 10, walk_up: 10, walk_left: 10, walk_right: 10,
          running: 12, attack1: 15, attack2: 14, meditation: 6,
          hurt: 10, death: 8, revive: 8, flying_sword: 10
        }, {
          idle: 0.84 // Cân bằng kích thước đứng im cho đều với hoạt ảnh đi
        });
      } else {
        this.animator.setMeta(meta);
      }
      VPQC.AssetLoader.ensureCharacter(this.charId);
    },

    recalcStats(fullHeal = false) {
      const base = VPQC.Config.PATHS[this.pathId].stats;
      const power = this.realmIdx * 2.8 + (this.layer - 1) * 0.3;
      const mult = 1 + power * 0.45;
      this.maxHp = Math.round(base.hp * mult);
      this.maxMp = Math.round(base.mp * (1 + power * 0.36));
      this.atk = Math.round(base.atk * mult);
      this.def = Math.round(base.def * (1 + power * 0.38));
      this.spd = Math.round(base.spd + this.realmIdx * 6);
      this.luck = base.luck + this.realmIdx * 2;
      const rCfg = VPQC.Config.REALMS[this.realmIdx];
      this.xpMax = Math.round(rCfg.xpBase * (1 + (this.layer - 1) * 0.32));
      if (fullHeal) { this.hp = this.maxHp; this.mp = this.maxMp; }
    },

    getRealmLabel() {
      const r = VPQC.Config.REALMS[this.realmIdx];
      return r.maxLayer > 1 ? `${r.name} Tầng ${this.layer}` : r.name;
    },

    triggerAttack() {
      if (this.atkCd > 0) return;
      this.meditating = false;
      this.atkCd = 0.36;
      this.actionLock = 0.34;
      const animName = (this.pathId === 'PHAP' || this.pathId === 'PHU') ? 'attack2' : 'attack1';
      this.animator.play(animName, false, true);
    },

    triggerDash(mx, my) {
      if (this.dashCd > 0 || this.dashTime > 0) return;
      this.meditating = false;
      const ang = Math.hypot(mx, my) > 0.15 ? Math.atan2(my, mx) : this.aimAngle;
      this.aimAngle = ang;
      this.dashCd = this.dashMaxCd;
      this.dashTime = 0.24;
      this.dashVx = Math.cos(ang) * this.spd * 2.8;
      this.dashVy = Math.sin(ang) * this.spd * 2.8;
      // Kiếm Tu ngự phi kiếm khi lướt; các hướng khác chạy nhanh (running)
      this.animator.play(this.pathId === 'KIEM' ? 'flying_sword' : 'running', true, true);
    },

    toggleMeditate() {
      this.meditating = !this.meditating;
      if (this.meditating) this.animator.play('meditation', true, true);
    },

    update(dt, mx, my) {
      if (this.dashCd > 0) this.dashCd = Math.max(0, this.dashCd - dt);
      if (this.atkCd > 0) this.atkCd = Math.max(0, this.atkCd - dt);
      if (this.actionLock > 0) this.actionLock = Math.max(0, this.actionLock - dt);

      if (this.dashTime > 0) {
        this.dashTime -= dt;
        this.x += this.dashVx * dt;
        this.y += this.dashVy * dt;
      } else {
        const len = Math.hypot(mx, my);
        if (len > 0.08) {
          this.meditating = false;
          const nx = mx / Math.max(1, len);
          const ny = my / Math.max(1, len);
          this.x += nx * this.spd * dt;
          this.y += ny * this.spd * dt;
          this.aimAngle = Math.atan2(ny, nx);
          this.dir = Math.abs(nx) > Math.abs(ny) ? (nx > 0 ? 'right' : 'left') : (ny > 0 ? 'down' : 'up');
          if (this.actionLock <= 0) this.animator.play('walk_' + this.dir, true);
        } else if (this.actionLock <= 0) {
          this.animator.play(this.meditating ? 'meditation' : 'idle', true);
        }
      }

      this.animator.update(dt);
    },

    render(ctx, camX, camY) {
      const sx = Math.round(this.x - camX);
      const sy = Math.round(this.y - camY);

      // Hào quang phía sau chân
      const pathCol = VPQC.Config.PATHS[this.pathId].color;
      const realmCol = VPQC.Config.REALMS[this.realmIdx].aura;
      ctx.save();
      ctx.strokeStyle = this.gender === 'female' ? realmCol : pathCol;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = this.gender === 'female' ? 3 : 2;
      ctx.beginPath();
      ctx.ellipse(sx, sy - 2, 20, 8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Bóng đổ dưới chân
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath();
      ctx.ellipse(sx, sy, 16, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tự lật ngang khi lướt (flying_sword / running) sang bên phải
            const cur = this.animator.current;
      const cosA = Math.cos(this.aimAngle);
      let flipX = false;
      if (cur === 'flying_sword' || cur === 'running') {
        flipX = cosA > 0; // Sprite gốc quay trái -> lật khi lướt sang phải
      } else if (cur === 'attack1' || cur === 'attack2') {
        flipX = cosA < 0; // Sprite gốc đánh phải -> lật khi đánh sang trái
      }

      const img = VPQC.AssetLoader.getImage(`assets/characters/${this.charId}/${this.charId}_spritesheet.png`);
      this.animator.draw(ctx, img, sx, sy, 1, flipX);
    }
  };
})(window.VPQC);
