/* ============================================================
   SOUSSOL — point d'entrée
   ============================================================ */

window.PF = window.PF || {};

(function () {
  document.documentElement.classList.add('js');

  PF.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- scroll fluide ---------- */

  PF.lenis = null;

  if (window.Lenis && !PF.reduced) {
    PF.lenis = new Lenis({ duration: 1.05, smoothWheel: true });

    if (window.gsap) {
      PF.lenis.on('scroll', () => {
        if (window.ScrollTrigger) ScrollTrigger.update();
      });
      gsap.ticker.add(t => PF.lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { PF.lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  PF.scrollY = () => (PF.lenis ? PF.lenis.scroll : window.scrollY);

  PF.scrollTo = (y, immediat) => {
    if (PF.lenis) PF.lenis.scrollTo(y, { immediate: !!immediat, duration: immediat ? 0 : 1.1 });
    else window.scrollTo({ top: y, behavior: immediat ? 'auto' : 'smooth' });
  };

  /* ---------- démarrage ---------- */

  function lancer() {
    /* 1. Contenu */
    PF.Render.artiste();
    PF.Render.marquee();
    PF.Render.album();
    PF.Render.booking();
    PF.Render.queue(id => {
      const p = PF.projets.find(x => x.id === id);
      if (p) PF.Player.ouvrirStage(p);
    });

    /* 2. Modules */
    PF.Disco.init();
    PF.Player.init();

    /* 3. Navigation interne */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const cible = document.querySelector(a.getAttribute('href'));
        if (!cible) return;
        e.preventDefault();
        PF.scrollTo(cible.offsetTop);
      });
    });

    /* 4. Scroll → tête de lecture */
    if (PF.lenis) PF.lenis.on('scroll', ({ scroll }) => PF.Player.onScroll(scroll));
    else window.addEventListener('scroll', () => PF.Player.onScroll(window.scrollY), { passive: true });

    /* 5. Bouton Lecture du header */
    document.querySelector('#hero-play').addEventListener('click', () => PF.Player.toggleLecture(true));

    /* 6. Animations */
    PF.Anim.boot(() => {
      PF.Anim.entree();
      PF.Anim.compteur();
      PF.Anim.header();
      PF.Anim.reveals();
      if (PF.reduced) PF.Anim.niveauxSansAnim();
      PF.Player.onScroll(PF.scrollY());
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });

    /* 7. Recalcul après chargement des polices */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (window.ScrollTrigger) ScrollTrigger.refresh();
        PF.Player.redraw();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', lancer);
  } else {
    lancer();
  }
})();
