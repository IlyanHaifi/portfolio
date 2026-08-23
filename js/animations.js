/* ============================================================
   SOUSSOL — animations
   Séquence de démarrage, compteur d'auditeurs, parallaxe du
   header, révélations au scroll.
   ============================================================ */

window.PF = window.PF || {};

PF.Anim = (function () {
  const $ = s => document.querySelector(s);

  /* ---------- séquence de démarrage ---------- */

  function boot(onDone) {
    const el = $('#boot');
    const bar = $('#boot-bar');
    const status = $('#boot-status');

    if (PF.reduced || !window.gsap) {
      el.remove();
      onDone();
      return;
    }

    const etapes = [
      'Connexion au serveur',
      'Lecture du catalogue',
      'Chargement de la file',
      'Prêt'
    ];

    const tl = gsap.timeline({
      onComplete: () => { el.remove(); onDone(); }
    });

    tl.fromTo('.boot__mark', { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)' })
      .to(bar, { width: '100%', duration: 1.1, ease: 'power2.inOut' }, '-=0.1');

    etapes.forEach((t, i) => {
      tl.call(() => { status.textContent = t; }, null, 0.35 + i * 0.28);
    });

    tl.to('.boot__inner', { opacity: 0, y: -12, duration: 0.3, ease: 'power2.in' })
      .to(el, { opacity: 0, duration: 0.35 }, '-=0.1');
  }

  /* ---------- entrée de la page ---------- */

  /* GSAP n'interpole pas font-variation-settings : on anime un nombre
     et on réécrit la propriété à chaque frame. */
  function largeurNom() {
    const el = $('.hero__name');
    const proxy = { wdth: 68 };
    return gsap.to(proxy, {
      wdth: 124,
      duration: 1.15,
      ease: 'expo.out',
      onUpdate: () => {
        el.style.fontVariationSettings = '"wdth" ' + proxy.wdth.toFixed(1);
      }
    });
  }

  /* Si GSAP n'a pas pu être chargé (hors ligne, CDN bloqué), le site
     doit rester lisible : on rend tout visible sans animation. */
  function toutAfficher() {
    const sel = '.sidebar, .topbar, .player, .hero__name, .hero__meta, ' +
                '.hero__stats, .hero__actions, [data-reveal], .card, #topbar-name';
    document.querySelectorAll(sel).forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    niveauxSansAnim();
  }

  function entree() {
    if (PF.reduced || !window.gsap) { toutAfficher(); return; }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to('.sidebar', { opacity: 1, x: 0, duration: 0.5, startAt: { x: -24 } })
      .to('.topbar', { opacity: 1, duration: 0.4 }, '-=0.3')
      /* Le nom se déploie : la largeur de la fonte variable passe de 68 à 124 */
      .fromTo('.hero__name',
        { opacity: 0, filter: 'blur(7px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 1.05, ease: 'expo.out' },
        '-=0.25')
      .add(largeurNom(), '<')
      .to('.hero__meta',    { opacity: 1, y: 0, duration: 0.5, startAt: { y: 14 } }, '-=0.75')
      .to('.hero__stats',   { opacity: 1, y: 0, duration: 0.5, startAt: { y: 14 } }, '-=0.4')
      .to('.hero__actions', { opacity: 1, y: 0, duration: 0.5, startAt: { y: 14 } }, '-=0.35')
      .to('.player',        { opacity: 1, y: 0, duration: 0.55, startAt: { y: 30 } }, '-=0.3');

    return tl;
  }

  /* ---------- compteur d'auditeurs ---------- */

  function compteur() {
    const el = $('#listeners');
    const cible = PF.artist.auditeurs;
    const fmt = n => Math.floor(n).toLocaleString('fr-FR');

    if (PF.reduced || !window.gsap) {
      el.textContent = fmt(cible);
    } else {
      const obj = { v: 0 };
      gsap.to(obj, {
        v: cible,
        duration: 1.8,
        ease: 'power2.out',
        delay: 0.5,
        onUpdate: () => { el.textContent = fmt(obj.v); }
      });
    }

    /* Puis il continue de monter, très lentement, pendant toute la visite. */
    let n = cible;
    setInterval(() => {
      n += 1;
      el.textContent = fmt(n);
      el.classList.remove('is-bumped');
      void el.offsetWidth;
      el.classList.add('is-bumped');
    }, 2600);
  }

  /* ---------- parallaxe et compression du header ---------- */

  function header() {
    if (PF.reduced || !window.ScrollTrigger) {
      toutAfficher();
      return;
    }

    gsap.to('.hero__portrait', {
      yPercent: 16,
      scale: 1.08,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    /* Le nom migre dans la barre haute */
    gsap.to('#topbar-name', {
      opacity: 1, y: 0, duration: 0.35, ease: 'power2.out',
      scrollTrigger: {
        trigger: '.hero',
        start: '55% top',
        toggleActions: 'play none none reverse'
      }
    });

    ScrollTrigger.create({
      start: 40,
      onToggle: self => $('#topbar').classList.toggle('is-scrolled', self.isActive)
    });
  }

  /* ---------- révélations au scroll ---------- */

  function reveals() {
    if (PF.reduced || !window.ScrollTrigger) {
      toutAfficher();
      return;
    }

    gsap.utils.toArray('[data-reveal]').forEach(el => {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });

    /* Les cartes arrivent en cascade */
    ScrollTrigger.batch('.card', {
      start: 'top 92%',
      onEnter: batch => gsap.fromTo(batch,
        { opacity: 0, y: 34 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out', overwrite: true })
    });
    gsap.set('.card', { opacity: 0 });

    /* Les barres de niveau se remplissent */
    gsap.utils.toArray('.track__level i').forEach(bar => {
      const niveau = Number(bar.dataset.level) || 0;
      gsap.to(bar, {
        width: (niveau / 5 * 100) + '%',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: bar, start: 'top 94%' }
      });
    });
  }

  function niveauxSansAnim() {
    document.querySelectorAll('.track__level i').forEach(b => {
      b.style.width = ((Number(b.dataset.level) || 0) / 5 * 100) + '%';
    });
  }

  return { boot, entree, compteur, header, reveals, niveauxSansAnim, toutAfficher };
})();
