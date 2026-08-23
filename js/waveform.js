/* ============================================================
   SOUSSOL — waveform
   Pas d'audio réel : la forme d'onde est générée de façon
   déterministe à partir du titre du projet. Même titre =
   même dessin, à chaque chargement.
   ============================================================ */

window.PF = window.PF || {};

PF.Wave = (function () {

  /* Générateur pseudo-aléatoire à graine (mulberry32) */
  function seeded(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  /* Renvoie un tableau de N amplitudes entre 0.12 et 1 */
  function generate(key, bars) {
    const rand = seeded(hash(String(key)));
    const out = [];
    for (let i = 0; i < bars; i++) {
      const p = i / bars;
      // Enveloppe : montée courte, corps stable, chute en fin de piste
      const env = Math.min(1, p / 0.06) * (1 - Math.pow(p, 6));
      // Deux oscillations lentes pour donner une structure de morceau
      const groove = 0.55 + 0.28 * Math.sin(p * Math.PI * 5.5) + 0.17 * Math.sin(p * Math.PI * 17);
      const noise = 0.55 + rand() * 0.45;
      out.push(Math.max(0.12, Math.min(1, env * groove * noise)));
    }
    return out;
  }

  /* Dessine la forme d'onde, avec la partie lue colorée */
  function draw(canvas, values, progress, colors) {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;

    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const n = values.length;
    const slot = w / n;
    const barW = Math.max(1, slot * 0.62);
    const head = progress * n;

    for (let i = 0; i < n; i++) {
      const barH = Math.max(2, values[i] * h);
      const x = i * slot + (slot - barW) / 2;
      const y = (h - barH) / 2;

      if (i < head - 1) {
        ctx.fillStyle = colors.played;
      } else if (i < head) {
        ctx.fillStyle = colors.head;       // la tête de lecture elle-même
      } else {
        ctx.fillStyle = colors.pending;
      }

      ctx.fillRect(x, y, barW, barH);
    }
  }

  return { generate, draw };
})();
