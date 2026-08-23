/* ============================================================
   SOUSSOL — discographie
   Grille de projets + filtres par pastilles.
   Le réordonnancement passe par GSAP Flip.
   ============================================================ */

window.PF = window.PF || {};

PF.Disco = (function () {
  const $ = s => document.querySelector(s);

  const LIBELLE = { album: 'Album', ep: 'EP', single: 'Single' };
  let filtreActif = 'tous';

  /* ---------- construction ---------- */

  function carte(p) {
    const el = document.createElement('button');
    el.className = 'card';
    el.type = 'button';
    el.dataset.id = p.id;
    el.dataset.tags = p.tags.join('|');
    el.dataset.type = p.type;
    el.style.setProperty('--card-color', p.couleur);
    el.setAttribute('aria-label', `Ouvrir le projet ${p.titre}`);

    const art = p.vignette
      ? `<img class="card__img" src="${p.vignette}" alt="" loading="lazy">`
      : `<span class="card__initial">${p.titre.charAt(0).toUpperCase()}</span>`;

    el.innerHTML = `
      <div class="card__art">
        <span class="card__type">${LIBELLE[p.type]}</span>
        ${art}
        <span class="card__play">
          <svg width="16" height="16" fill="currentColor" aria-hidden="true"><use href="#i-play"></use></svg>
        </span>
      </div>
      <div class="card__title">${p.titre}</div>
      <div class="card__meta">${p.annee} · ${p.soustitre}</div>
    `;

    el.addEventListener('click', () => PF.Player.ouvrirStage(p, el));

    /* La teinte du projet survolé envahit l'interface */
    el.addEventListener('mouseenter', () => {
      document.documentElement.style.setProperty('--live', p.couleur);
      document.documentElement.style.setProperty(
        '--live-soft', 'color-mix(in srgb, ' + p.couleur + ' 16%, transparent)');
      PF.Player.redraw();
    });

    return el;
  }

  function pastilles() {
    const liste = ['tous', ...Object.keys(LIBELLE)];

    $('#filters').innerHTML = liste.map(t => `
      <button class="chip${t === 'tous' ? ' is-on' : ''}" type="button"
              data-filtre="${t}" aria-pressed="${t === 'tous'}">
        ${t === 'tous' ? 'Tout' : (LIBELLE[t] || t)}
      </button>
    `).join('');

    $('#filters').addEventListener('click', e => {
      const chip = e.target.closest('.chip');
      if (chip) filtrer(chip.dataset.filtre);
    });
  }

  /* ---------- filtrage ---------- */

  function filtrer(valeur) {
    filtreActif = valeur;

    document.querySelectorAll('.chip').forEach(c => {
      const on = c.dataset.filtre === valeur;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', String(on));
    });

    const cartes = [...document.querySelectorAll('.card')];
    const etat = (window.Flip && !PF.reduced) ? Flip.getState(cartes) : null;

    let visibles = 0;
    cartes.forEach(c => {
      const ok = valeur === 'tous'
        || c.dataset.type === valeur
        || c.dataset.tags.split('|').includes(valeur);
      c.classList.toggle('is-hidden', !ok);
      if (ok) visibles++;
    });

    vide(visibles === 0, valeur);

    if (etat) {
      Flip.from(etat, {
        duration: 0.55,
        ease: 'power3.inOut',
        stagger: 0.02,
        absolute: true,
        onEnter: el => gsap.fromTo(el, { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 0.4 }),
        onLeave: el => gsap.to(el, { opacity: 0, scale: 0.86, duration: 0.28 })
      });
    }
  }

  function vide(afficher, valeur) {
    let el = $('#empty');
    if (afficher && !el) {
      el = document.createElement('p');
      el.id = 'empty';
      el.className = 'empty';
      el.innerHTML = `<b>Aucun projet avec « ${valeur} ».</b>Choisis un autre filtre, ou reviens à la vue complète.`;
      $('#grid').appendChild(el);
    } else if (!afficher && el) {
      el.remove();
    }
  }

  /* ---------- lecture aléatoire ---------- */

  function aleatoire() {
    const dispo = [...document.querySelectorAll('.card:not(.is-hidden)')];
    if (!dispo.length) return;
    const el = dispo[Math.floor(Math.random() * dispo.length)];
    const projet = PF.projets.find(p => p.id === el.dataset.id);

    if (window.gsap && !PF.reduced) {
      gsap.fromTo(el, { scale: 1 }, { scale: 1.06, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' });
    }
    setTimeout(() => PF.Player.ouvrirStage(projet, el), PF.reduced ? 0 : 220);
  }

  /* ---------- init ---------- */

  function init() {
    const grid = $('#grid');
    PF.projets.forEach(p => grid.appendChild(carte(p)));
    pastilles();

    ['#shuffle', '#shuffle-top', '#shuffle-player'].forEach(sel => {
      const b = $(sel);
      if (b) b.addEventListener('click', aleatoire);
    });
  }

  return { init, filtrer, aleatoire };
})();
