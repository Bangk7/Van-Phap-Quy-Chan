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
