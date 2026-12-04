(function (VPQC) {
  'use strict';

  // Quản lý vẽ UI từ assets/ui/ui_manifest.json: cache ảnh đã scale với smoothing BẬT, 9-slice, thanh fill
  VPQC.UIManager = {
    scaledCache: new Map(),

    clearCache() {
      this.scaledCache.clear();
    },

    getEntry(key) {
      const m = VPQC.AssetLoader.uiManifest;
      return (m && m.items && m.items[key]) ? m.items[key] : null;
    },

    getImage(key) {
      const entry = this.getEntry(key);
      if (!entry) return null;
      return VPQC.AssetLoader.getImage('assets/' + entry.file);
    },

    // Cache bản đã thu nhỏ vào offscreen canvas một lần (bật smoothing để ảnh HD mượt)
    getScaled(key, targetW, targetH) {
      const w = Math.max(1, Math.round(targetW));
      const h = Math.max(1, Math.round(targetH));
      const cacheKey = `${key}_${w}x${h}`;
      if (this.scaledCache.has(cacheKey)) return this.scaledCache.get(cacheKey);

      const img = this.getImage(key);
      if (!img) return null;

      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, w, h);
      this.scaledCache.set(cacheKey, c);
      return c;
    },

    // Vẽ khung 9-slice theo slice_estimate_px (hoặc override trong Config)
    drawNineSlice(ctx, key, x, y, w, h, sliceScale = 0.25) {
      const entry = this.getEntry(key);
      const img = this.getImage(key);
      if (!entry || !img) {
        ctx.fillStyle = 'rgba(14,18,28,0.85)';
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
        return;
      }

      const rawSlice = VPQC.Config.UI_SLICE_OVERRIDES[key] || entry.slice_estimate_px || 32;
      const s = Math.min(rawSlice, Math.floor(img.width / 3), Math.floor(img.height / 3));
      const d = Math.min(Math.round(s * sliceScale), Math.floor(w / 3), Math.floor(h / 3));
      const ix = Math.round(x), iy = Math.round(y), iw = Math.round(w), ih = Math.round(h);
      const sw = img.width, sh = img.height;

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      // 4 góc
      ctx.drawImage(img, 0, 0, s, s, ix, iy, d, d);
      ctx.drawImage(img, sw - s, 0, s, s, ix + iw - d, iy, d, d);
      ctx.drawImage(img, 0, sh - s, s, s, ix, iy + ih - d, d, d);
      ctx.drawImage(img, sw - s, sh - s, s, s, ix + iw - d, iy + ih - d, d, d);
      // 4 cạnh
      ctx.drawImage(img, s, 0, sw - s * 2, s, ix + d, iy, iw - d * 2, d);
      ctx.drawImage(img, s, sh - s, sw - s * 2, s, ix + d, iy + ih - d, iw - d * 2, d);
      ctx.drawImage(img, 0, s, s, sh - s * 2, ix, iy + d, d, ih - d * 2);
      ctx.drawImage(img, sw - s, s, s, sh - s * 2, ix + iw - d, iy + d, d, ih - d * 2);
      // Phần giữa
      ctx.drawImage(img, s, s, sw - s * 2, sh - s * 2, ix + d, iy + d, iw - d * 2, ih - d * 2);
      ctx.restore();
    },

    // Vẽ thanh tiến trình / HP / Mana / EXP (clip ảnh fill rồi vẽ khung đè lên)
    drawBarFill(ctx, frameKey, fillKey, x, y, w, h, ratio, padX = 0.04, padY = 0.22) {
      const r = VPQC.Utils.clamp(ratio, 0, 1);
      const ix = Math.round(x), iy = Math.round(y), iw = Math.round(w), ih = Math.round(h);
      const fx = ix + Math.round(iw * padX);
      const fy = iy + Math.round(ih * padY);
      const fw = iw - Math.round(iw * padX * 2);
      const fh = ih - Math.round(ih * padY * 2);

      const fillImg = this.getScaled(fillKey, fw, fh);
      if (fillImg && r > 0) {
        const clipW = Math.max(1, Math.round(fw * r));
        ctx.drawImage(fillImg, 0, 0, clipW, fh, fx, fy, clipW, fh);
      }
      const frameImg = this.getScaled(frameKey, iw, ih);
      if (frameImg) ctx.drawImage(frameImg, ix, iy);
    },

    // Vẽ nút ảnh cố định (hỗ trợ 3 trạng thái: normal / pressed / disabled)
    drawButton(ctx, keys, x, y, w, h, state = 'normal') {
      const key = (state === 'disabled' && keys.disabled) ? keys.disabled
        : (state === 'pressed' && keys.pressed) ? keys.pressed : keys.normal;
      const scaled = this.getScaled(key, w, h);
      if (scaled) {
        ctx.drawImage(scaled, Math.round(x - w / 2), Math.round(y - h / 2));
        return true;
      }
      return false;
    }
  };
})(window.VPQC);
