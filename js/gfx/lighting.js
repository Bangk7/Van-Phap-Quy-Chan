(function (VPQC) {
  'use strict';

  // Chu kỳ ngày đêm & ánh sáng động (offscreen canvas 1/4 độ phân giải để giữ 60 FPS)
  VPQC.Lighting = {
    canvas: null,
    ctx: null,
    timeOfDay: 0.38, // 0.0 nửa đêm .. 0.5 trưa .. 0.75 hoàng hôn

    init() {
      this.canvas = document.createElement('canvas');
      this.ctx = this.canvas.getContext('2d');
    },

    resize(w, h) {
      if (!this.canvas) this.init();
      this.canvas.width = Math.max(64, Math.floor(w / 4));
      this.canvas.height = Math.max(64, Math.floor(h / 4));
    },

    update(dt) {
      this.timeOfDay = (this.timeOfDay + dt / VPQC.Config.DAY_LENGTH_SEC) % 1;
    },

    getTimeLabel() {
      const names = ['Giờ Tý','Giờ Sửu','Giờ Dần','Giờ Mão','Giờ Thìn','Giờ Tỵ','Giờ Ngọ','Giờ Mùi','Giờ Thân','Giờ Dậu','Giờ Tuất','Giờ Hợi'];
      return names[Math.floor(this.timeOfDay * 12) % 12];
    },

    render(mainCtx, camX, camY, viewW, viewH, quality) {
      if (quality === 'low' || !this.canvas) return;
      const sun = Math.sin(this.timeOfDay * Math.PI * 2 - Math.PI / 2);
      const darkness = VPQC.Utils.clamp((0.25 - sun) * 0.62, 0.04, 0.72);

      const lw = this.canvas.width, lh = this.canvas.height;
      const sx = lw / viewW, sy = lh / viewH, lctx = this.ctx;

      lctx.globalCompositeOperation = 'source-over';
      lctx.clearRect(0, 0, lw, lh);
      lctx.fillStyle = Math.abs(sun) < 0.25
        ? `rgba(42, 22, 34, ${darkness})`
        : `rgba(8, 12, 28, ${darkness})`;
      lctx.fillRect(0, 0, lw, lh);

      lctx.globalCompositeOperation = 'destination-out';
      const punch = (wx, wy, rad) => {
        const px = (wx - camX) * sx, py = (wy - camY) * sy, pr = rad * sx;
        if (px + pr < 0 || px - pr > lw || py + pr < 0 || py - pr > lh) return;
        const g = lctx.createRadialGradient(px, py, pr * 0.1, px, py, pr);
        g.addColorStop(0, 'rgba(0,0,0,0.95)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        lctx.fillStyle = g;
        lctx.beginPath();
        lctx.arc(px, py, pr, 0, Math.PI * 2);
        lctx.fill();
      };

      punch(VPQC.Player.x, VPQC.Player.y - 24, 210);
      for (const l of VPQC.World.lights) punch(l.x, l.y, l.radius);

      mainCtx.save();
      mainCtx.imageSmoothingEnabled = true;
      mainCtx.drawImage(this.canvas, 0, 0, viewW, viewH);

      if (quality === 'high' && darkness > 0.24) {
        mainCtx.globalCompositeOperation = 'lighter';
        for (const l of VPQC.World.lights) {
          const x = l.x - camX, y = l.y - camY;
          if (x < -220 || x > viewW + 220 || y < -220 || y > viewH + 220) continue;
          const g = mainCtx.createRadialGradient(x, y, 4, x, y, l.radius * 0.55);
          g.addColorStop(0, l.color + '44');
          g.addColorStop(1, l.color + '00');
          mainCtx.fillStyle = g;
          mainCtx.beginPath();
          mainCtx.arc(x, y, l.radius * 0.55, 0, Math.PI * 2);
          mainCtx.fill();
        }
      }
      mainCtx.restore();
      mainCtx.imageSmoothingEnabled = false;
    }
  };
})(window.VPQC);
