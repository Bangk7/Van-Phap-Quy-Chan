(function (VPQC) {
  'use strict';

  // Bộ điều khiển animation dùng chung cho Nhân vật, Quái, Boss, NPC
  // Đọc trực tiếp cell_w, cell_h, anchor_x, baseline_y, anims{row, frames} từ JSON
  class Animator {
    constructor(meta, fpsMap) {
      this.meta = meta || null;
      this.fpsMap = fpsMap || {};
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
        // Fallback hình khối màu nếu ảnh hoặc JSON chưa sẵn sàng
        ctx.fillStyle = '#4fd1c5';
        ctx.fillRect(Math.round(x - 16), Math.round(y - 36), 32, 36);
        return;
      }

      const anim = this.meta.anims[this.current] || this.meta.anims.idle;
      if (!anim) return;

      const cw = this.meta.cell_w;
      const ch = this.meta.cell_h;
      const sx = (this.frame % anim.frames) * cw;
      const sy = anim.row * ch;
      const dw = Math.round(cw * scale);
      const dh = Math.round(ch * scale);
      const ax = Math.round((this.meta.anchor_x || cw / 2) * scale);
      const by = Math.round((this.meta.baseline_y || ch) * scale);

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
