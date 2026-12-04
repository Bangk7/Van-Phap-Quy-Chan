(function (VPQC) {
  'use strict';

  VPQC.Utils = {
    clamp(v, min, max) { return v < min ? min : (v > max ? max : v); },
    lerp(a, b, t) { return a + (b - a) * t; },
    dist(x1, y1, x2, y2) { return Math.hypot(x2 - x1, y2 - y1); },

    hashSeed(str) {
      let h = 2166136261 >>> 0;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    },

    hash2D(ix, iy, seed) {
      let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
      n = (n ^ (n >>> 13)) >>> 0;
      n = Math.imul(n, 1274126177) >>> 0;
      return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
    },

    createNoise2D(seedNum) {
      const smooth = t => t * t * (3 - 2 * t);
      const val = (x, y) => {
        const ix = Math.floor(x), iy = Math.floor(y);
        const fx = smooth(x - ix), fy = smooth(y - iy);
        const a = this.hash2D(ix, iy, seedNum);
        const b = this.hash2D(ix + 1, iy, seedNum);
        const c = this.hash2D(ix, iy + 1, seedNum);
        const d = this.hash2D(ix + 1, iy + 1, seedNum);
        return this.lerp(this.lerp(a, b, fx), this.lerp(c, d, fx), fy);
      };
      return (x, y) => val(x, y) * 0.58 + val(x * 2.05, y * 2.05) * 0.28 + val(x * 4.2, y * 4.2) * 0.14;
    },

    createRNG(seedNum) {
      let a = seedNum >>> 0;
      return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    },

    randomSeedString() {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let s = '';
      for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
      return s;
    },

    elementMultiplier(atkElements, defEl) {
      const EL = VPQC.Config.ELEMENTS;
      if (!defEl || !EL[defEl]) return 1.0;
      let mult = 1.0;
      for (const el of atkElements) {
        const cfg = EL[el];
        if (!cfg) continue;
        if (cfg.beats === defEl) mult = Math.max(mult, 1.32);
        else if (EL[defEl].beats === el && mult <= 1.0) mult = 0.85;
      }
      return mult;
    }
  };
})(window.VPQC);
