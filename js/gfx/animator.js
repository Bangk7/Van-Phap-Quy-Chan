(function (VPQC) {
  'use strict';

  // Bộ điều khiển animation dùng chung cho Nhân vật, Quái, Boss, NPC
  // Đọc trực tiếp cell_w, cell_h, anchor_x, baseline_y, anims{row, frames} từ JSON
  class Animator {
    constructor(meta, fpsMap, scaleMap) {
      this.meta = meta || null;
      this.fpsMap = fpsMap || {};
      // Tự cân bằng kích thước hoạt ảnh nhân vật (96x96) cho đều nhau
      this.scaleMap = scaleMap || ((meta && meta.cell_w === 96) ? {
        idle: 0.84,
        walk_down: 0.88
      } : {});

      this.current = 'idle';
      this.frame = 0;
      this.timer = 0;
      this.loop = true;
      this.finished = false;
      this.onFrameEvent = null;
      this._firedFrames = new Set();
    }

    setMeta(meta) {
      this.meta = meta;
    }

    play(name, loop = true, forceRestart = false) {
      if (!forceRestart && this.current === name && !this.finished) return;
      this.current = name;
      this.frame = 0;
      this.timer = 0;
      this.loop = loop;
      this.finished = false;
      this._firedFrames.clear();
    }

    update(dt) {
      if (!this.meta || !this.meta.anims || this.finished) return;
      const anim = this.meta.anims[this.current] || this.meta.anims.idle;
      if (!anim || anim.frames <= 1) return;

      const fps = this.fpsMap[this.current] || 10;
      this.timer += dt;
      const frameDur = 1 / fps;

      while (this.timer >= frameDur) {
        this.timer -= frameDur;
        this.frame++;

        if (this.onFrameEvent && !this._firedFrames.has(this.frame)) {
          this._firedFrames.add(this.frame);
          this.onFrameEvent(this.current, this.frame);
        }

        if (this.frame >= anim.frames) {
          if (this.loop) {
            this.frame = 0;
            this._firedFrames.clear();
          } else {
            this.frame = anim.frames - 1;
            this.finished = true;
            break;
          }
        }
      }
    }

    // Vẽ khung hiện tại canh đúng chân tại (x, y) theo anchor_x & baseline_y
    draw(ctx, img, x, y, scale = 1, flipX = false) {
      if (!img || !this.meta || !this.meta.anims) {
        ctx.fillStyle = '#4fd1c5';
        ctx.fillRect(Math.round(x - 16), Math.round(y - 36), 32, 36);
        return;
      }

      const anim = this.meta.anims[this.current] || this.meta.anims.idle;
      if (!anim) return;

      const animScale = scale * (this.scaleMap[this.current] || 1);
      const cw = this.meta.cell_w;
      const ch = this.meta.cell_h;
      const sx = (this.frame % anim.frames) * cw;
      const sy = anim.row * ch;
      const dw = Math.round(cw * animScale);
      const dh = Math.round(ch * animScale);
      const ax = Math.round((this.meta.anchor_x || cw / 2) * animScale);
      const by = Math.round((this.meta.baseline_y || ch) * animScale);

      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.translate(Math.round(x), Math.round(y));
      if (flipX) ctx.scale(-1, 1);
      ctx.drawImage(img, sx, sy, cw, ch, -ax, -by, dw, dh);
      ctx.restore();
    }
  }

  VPQC.Animator = Animator;
})(window.VPQC);
