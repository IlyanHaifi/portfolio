/* ============================================================
   SOUSSOL — lecteur persistant
   Principe : le scroll de la page EST la lecture.
   - descendre dans la page fait avancer la tête de lecture
   - cliquer dans la forme d'onde fait sauter la page au bon endroit
   - le bouton Lecture fait défiler la page tout seul
   ============================================================ */

window.PF = window.PF || {};

PF.Player = (function () {
  const $ = s => document.querySelector(s);

  const BARS_MINI = 120;
  const BARS_STAGE = 220;

  /* Les 4 sections de la page = les 4 pistes par défaut */
  const PISTES = [
    { id: 'top', titre: 'Introduction', sub: 'Profil', duree: '1:40', couleur: '#E3C614' },
    { id: 'projets', titre: 'Discographie', sub: 'Projets', duree: '3:20', couleur: '#7C7BE8' },
    { id: 'competences', titre: "L'album", sub: 'Compétences', duree: '2:45', couleur: '#3FA9C9' },
    { id: 'contact', titre: 'Booking', sub: 'Contact', duree: '1:05', couleur: '#E2725B' }
  ];

  const state = {
    piste: PISTES[0],
    projet: null,        // projet ouvert dans la vue étendue, sinon null
    progress: 0,
    lecture: false,
    scrubbing: false,    // coupe le lien scroll → onde pendant un scrub
    valuesMini: [],
    valuesStage: []
  };

  let els = {};
  let raf = null;

  /* ---------- utilitaires ---------- */

  function toSec(mmss) {
    const [m, s] = String(mmss).split(':').map(Number);
    return (m || 0) * 60 + (s || 0);
  }

  function toMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + String(s).padStart(2, '0');
  }

  function setLive(couleur) {
    document.documentElement.style.setProperty('--live', couleur);
    document.documentElement.style.setProperty(
      '--live-soft',
      'color-mix(in srgb, ' + couleur + ' 16%, transparent)'
    );
  }

  function couleursOnde() {
    const css = getComputedStyle(document.documentElement);
    return {
      played: css.getPropertyValue('--live').trim() || '#E3C614',
      head: css.getPropertyValue('--bone').trim() || '#EAE6DB',
      pending: css.getPropertyValue('--line').trim() || '#26262E'
    };
  }

  /* ---------- dessin ---------- */

  function redraw() {
    const c = couleursOnde();
    PF.Wave.draw(els.wave, state.valuesMini, state.progress, c);
    if (els.stage.classList.contains('is-open')) {
      PF.Wave.draw(els.stageWave, state.valuesStage, state.progress, c);
    }
    const total = toSec(state.projet ? state.projet.duree : state.piste.duree);
    els.timeNow.textContent = toMMSS(state.progress * total);
    els.timeEnd.textContent = toMMSS(total);
  }

  /* ---------- piste en cours ---------- */

  function chargerPiste(piste) {
    if (state.projet) return;         // un projet ouvert a la priorité
    if (state.piste.id === piste.id) return;

    state.piste = piste;
    state.valuesMini = PF.Wave.generate(piste.titre, BARS_MINI);
    state.valuesStage = PF.Wave.generate(piste.titre, BARS_STAGE);

    els.title.textContent = piste.titre;
    els.sub.textContent = PF.artist.nom + ' · ' + piste.sub;
    els.art.textContent = piste.titre.charAt(0).toUpperCase();
    setLive(piste.couleur);

    if (window.gsap && !PF.reduced) {
      gsap.fromTo(els.title, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' });
    }
    redraw();
  }

  function chargerProjet(projet) {
    state.projet = projet;
    state.valuesMini = PF.Wave.generate(projet.titre, BARS_MINI);
    state.valuesStage = PF.Wave.generate(projet.titre, BARS_STAGE);

    els.title.textContent = projet.titre;
    els.sub.textContent = PF.artist.nom + ' · ' + projet.soustitre;
    els.art.textContent = projet.titre.charAt(0).toUpperCase();
    setLive(projet.couleur);
    redraw();
  }

  /* ---------- lien scroll → tête de lecture ---------- */

  function onScroll(y) {
    if (state.scrubbing) return;

    const max = document.documentElement.scrollHeight - window.innerHeight;
    state.progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

    /* Quelle section occupe le milieu de l'écran ? */
    if (!state.projet) {
      const milieu = y + window.innerHeight * 0.4;
      let courante = PISTES[0];
      PISTES.forEach(p => {
        const el = document.getElementById(p.id);
        if (el && el.offsetTop <= milieu) courante = p;
      });
      chargerPiste(courante);
      surlignerNav(courante.id);
    }

    redraw();
  }

  function surlignerNav(id) {
    document.querySelectorAll('.nav__link').forEach(a => {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
    });
  }

  /* ---------- scrub : onde → page ---------- */

  function brancherScrub(canvas) {
    const appliquer = e => {
      const r = canvas.getBoundingClientRect();
      const x = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) / r.width;
      state.progress = Math.min(1, Math.max(0, x));
      redraw();
    };

    const relacher = () => {
      if (!state.scrubbing) return;
      state.scrubbing = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      PF.scrollTo(state.progress * max);
      window.removeEventListener('pointermove', appliquer);
      window.removeEventListener('pointerup', relacher);
    };

    canvas.addEventListener('pointerdown', e => {
      state.scrubbing = true;
      appliquer(e);
      window.addEventListener('pointermove', appliquer);
      window.addEventListener('pointerup', relacher);
    });
  }

  /* ---------- lecture automatique ---------- */

  function toggleLecture(forcer) {
    state.lecture = typeof forcer === 'boolean' ? forcer : !state.lecture;

    els.player.classList.toggle('is-paused', !state.lecture);
    els.ppIcon.querySelector('use').setAttribute('href', state.lecture ? '#i-pause' : '#i-play');
    els.pp.setAttribute('aria-label', state.lecture ? 'Pause' : 'Lecture');

    if (state.lecture) {
      const boucle = () => {
        if (!state.lecture) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const y = PF.scrollY();
        if (y >= max - 1) { toggleLecture(false); return; }
        PF.scrollTo(y + 1.15, true);
        raf = requestAnimationFrame(boucle);
      };
      raf = requestAnimationFrame(boucle);
    } else if (raf) {
      cancelAnimationFrame(raf);
      raf = null;
    }
  }

  /* ---------- vue étendue ---------- */

  function ouvrirStage(projet, sourceEl) {
    const p = projet || state.projet;
    if (!p) return;

    chargerProjet(p);

    els.stageTitle.textContent = p.titre;
    els.stageSub.textContent = p.soustitre;
    els.stageRole.textContent = p.role;
    els.stageDate.textContent = p.date;
    els.stageCredits.textContent = p.credits;
    els.stageKicker.textContent = p.type === 'album' ? 'Album' : p.type === 'ep' ? 'EP' : 'Single';
    
    if (p.vignette) {
      els.stageArt.innerHTML = `<img class="stage__img" src="${p.vignette}" alt="">`;
    } else {
      els.stageArt.textContent = p.titre.charAt(0).toUpperCase();
    }

    els.stageSections.innerHTML = p.sections.map(s => `
      <div class="stage__section">
        <h4>${s.titre}</h4>
        <p>${s.texte}</p>
      </div>
    `).join('');

    const galerie = document.querySelector('#stage-galerie');
    const shots = p.visuels || [];

    if (!shots.length) {
      galerie.innerHTML = '';
    } else {
      galerie.innerHTML = `
        <div class="carousel">
          <div class="carousel__piste" id="carousel-piste">
            ${shots.map(v => `
              <figure class="shot">
                <img src="${v.src}" alt="${v.legende || ''}" loading="lazy" draggable="false">
                ${v.legende ? `<figcaption>${v.legende}</figcaption>` : ''}
              </figure>
            `).join('')}
          </div>
          <button class="carousel__fleche carousel__fleche--prev" type="button" aria-label="Visuel précédent">
            <svg class="btn__icon" style="transform:rotate(180deg)" aria-hidden="true"><use href="#i-play"></use></svg>
          </button>
          <button class="carousel__fleche carousel__fleche--next" type="button" aria-label="Visuel suivant">
            <svg class="btn__icon" aria-hidden="true"><use href="#i-play"></use></svg>
          </button>
          <div class="carousel__points" id="carousel-points">
            ${shots.map((_, i) => `
              <button class="carousel__point${i === 0 ? ' is-on' : ''}" type="button"
                      data-index="${i}" aria-label="Visuel ${i + 1}"></button>
            `).join('')}
          </div>
        </div>
      `;
      brancherCarousel(galerie);
    }

    const liens = document.querySelector('#stage-liens');
    liens.innerHTML = (p.liens || []).map(l => `
      <a class="btn btn--outline" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>
    `).join('');

    els.stage.classList.add('is-open');
    els.stage.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (PF.lenis) PF.lenis.stop();

    /* Flip depuis la pochette de la carte cliquée */
    if (window.Flip && sourceEl && !PF.reduced) {
      const art = sourceEl.querySelector('.card__art') || sourceEl;
      const rect = art.getBoundingClientRect();
      const cible = els.stageArt.getBoundingClientRect();
      gsap.fromTo(els.stageArt, {
        x: rect.left - cible.left,
        y: rect.top - cible.top,
        scaleX: rect.width / cible.width,
        scaleY: rect.height / cible.height,
        transformOrigin: 'top left'
      }, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.65, ease: 'expo.out' });
    }

    if (window.gsap && !PF.reduced) {
      gsap.fromTo(els.stage, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo('.stage__section, .stage__body dl, #stage-title, #stage-sub',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.05, ease: 'power3.out', delay: 0.12 });
    }

    /* Dans la vue étendue, c'est le scroll interne qui pilote l'onde */
    const body = els.stage.querySelector('.stage__body');
    body.scrollTop = 0;
    state.progress = 0;
    body.onscroll = () => {
      if (state.scrubbing) return;
      const max = body.scrollHeight - body.clientHeight;
      state.progress = max > 0 ? body.scrollTop / max : 0;
      redraw();
    };

    requestAnimationFrame(redraw);
    els.stageClose.focus();
  }

    /* ---------- carrousel de visuels ---------- */

  function brancherCarousel(racine) {
    const piste  = racine.querySelector('#carousel-piste');
    const points = [...racine.querySelectorAll('.carousel__point')];
    const prev   = racine.querySelector('.carousel__fleche--prev');
    const next   = racine.querySelector('.carousel__fleche--next');
    const total  = points.length;
    let index = 0;

    function aller(i) {
      index = Math.min(total - 1, Math.max(0, i));
      piste.scrollTo({
        left: index * piste.clientWidth,
        behavior: PF.reduced ? 'auto' : 'smooth'
      });
      majEtat();
    }

    function majEtat() {
      points.forEach((p, i) => p.classList.toggle('is-on', i === index));
      prev.disabled = index === 0;
      next.disabled = index === total - 1;
    }

    /* Le scroll natif reste la source de vérité : on se contente de le suivre */
    let t = null;
    piste.addEventListener('scroll', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        index = Math.round(piste.scrollLeft / piste.clientWidth);
        majEtat();
      }, 90);
    }, { passive: true });

    prev.addEventListener('click', () => aller(index - 1));
    next.addEventListener('click', () => aller(index + 1));
    points.forEach(p => p.addEventListener('click', () => aller(Number(p.dataset.index))));

    racine.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  { e.preventDefault(); aller(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); aller(index + 1); }
    });

    majEtat();
  }

  function fermerStage() {
    els.stage.classList.remove('is-open');
    els.stage.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (PF.lenis) PF.lenis.start();
    state.projet = null;
    state.piste = { id: '', titre: '', sub: '', duree: '1:00', couleur: '#E3C614' };
    onScroll(PF.scrollY());
  }

  /* ---------- navigation entre pistes ---------- */

  function sauter(sens) {
    if (state.projet) { fermerStage(); return; }
    const i = PISTES.findIndex(p => p.id === state.piste.id);
    const cible = PISTES[Math.min(PISTES.length - 1, Math.max(0, i + sens))];
    const el = document.getElementById(cible.id);
    if (el) PF.scrollTo(el.offsetTop);
  }

  /* ---------- initialisation ---------- */

  function init() {
    els = {
      player: $('#player'),
      title: $('#player-title'),
      sub: $('#player-sub'),
      art: $('#player-art'),
      wave: $('#wave'),
      timeNow: $('#time-now'),
      timeEnd: $('#time-end'),
      pp: $('#playpause'),
      ppIcon: $('#playpause-icon'),
      stage: $('#stage'),
      stageWave: $('#stage-wave'),
      stageArt: $('#stage-art'),
      stageTitle: $('#stage-title'),
      stageSub: $('#stage-sub'),
      stageRole: $('#stage-role'),
      stageDate: $('#stage-date'),
      stageCredits: $('#stage-credits'),
      stageKicker: $('#stage-kicker'),
      stageSections: $('#stage-sections'),
      stageClose: $('#stage-close')
    };

    state.valuesMini = PF.Wave.generate(PISTES[0].titre, BARS_MINI);
    state.valuesStage = PF.Wave.generate(PISTES[0].titre, BARS_STAGE);

    brancherScrub(els.wave);
    brancherScrub(els.stageWave);

    els.pp.addEventListener('click', () => toggleLecture());
    $('#prev').addEventListener('click', () => sauter(-1));
    $('#next').addEventListener('click', () => sauter(1));
    $('#expand').addEventListener('click', () => ouvrirStage(state.projet || PF.projets[0]));
    els.art.addEventListener('click', () => ouvrirStage(state.projet || PF.projets[0]));
    els.stageClose.addEventListener('click', fermerStage);

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && els.stage.classList.contains('is-open')) fermerStage();
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        toggleLecture();
      }
    });

    /* Toute interaction manuelle met la lecture automatique en pause.
       La barre d'espace est exclue : c'est elle qui déclenche la lecture. */
    ['wheel', 'touchmove'].forEach(evt => {
      window.addEventListener(evt, () => { if (state.lecture) toggleLecture(false); }, { passive: true });
    });
    window.addEventListener('keydown', e => {
      if (e.code === 'Space') return;
      if (state.lecture) toggleLecture(false);
    }, { passive: true });

    window.addEventListener('resize', redraw);
    redraw();
  }

  return {
    init, onScroll, ouvrirStage, fermerStage, toggleLecture, redraw,
    chargerProjet, state, PISTES
  };
})();
