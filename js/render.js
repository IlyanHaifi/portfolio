/* ============================================================
   SOUSSOL — rendu du contenu statique
   ============================================================ */

window.PF = window.PF || {};

PF.Render = (function () {
  const $ = (s, r) => (r || document).querySelector(s);

  /* Durée d'une piste de l'album, dérivée du niveau (1 → 5) */
  function dureePiste(niveau) {
    const secondes = 62 + niveau * 47 + (niveau * 13) % 29;
    const m = Math.floor(secondes / 60);
    const s = secondes % 60;
    return m + ':' + String(s).padStart(2, '0');
  }

  function artiste() {
    const a = PF.artist;

    $('#hero-name').textContent = a.nom;
    $('#topbar-name').textContent = a.nom;
    $('#stat-ville').textContent = a.ville;
    $('#stat-formation').textContent = a.formation;
    $('#chartband').textContent = a.chart;
    $('#hero-follow').href = a.liens.linkedin;
    $('#year').textContent = new Date().getFullYear();

    document.title = a.nom + ' — Portfolio';

    /* Portrait : si le fichier n'existe pas, le dégradé prend le relais */
    const img = $('#portrait');
    img.addEventListener('error', () => img.setAttribute('data-missing', ''));
    if (a.portrait) img.src = a.portrait; else img.setAttribute('data-missing', '');

    /* Bio + bouton « voir plus » */
    const bio = $('#bio');
    bio.innerHTML = a.bio.map(p => `<p>${p}</p>`).join('');
    if (a.bio.length > 2) {
      const more = document.createElement('button');
      more.className = 'btn btn--ghost';
      more.type = 'button';
      more.style.padding = '0';
      more.textContent = 'Voir plus';
      more.addEventListener('click', () => {
        const open = bio.classList.toggle('is-clamped');
        more.textContent = open ? 'Voir plus' : 'Voir moins';
      });
      bio.appendChild(more);
    }

    /* Fiche artiste */
    $('#info-ville').textContent = a.ville;
    $('#info-formation').textContent = a.formation;
    $('#info-sorties').textContent = PF.projets.length + ' projets';

  }

  function marquee() {
    const types = { album: 'Albums', ep: 'EP', single: 'Singles' };
    const compte = t => PF.projets.filter(p => p.type === t).length;

    const items = [
      compte('album') + ' ' + types.album,
      compte('ep') + ' ' + types.ep,
      compte('single') + ' ' + types.single,
      'Ouvert au booking',
      PF.artist.chart
    ];

    // Dupliqué une fois pour que le défilement boucle proprement à -50 %
    const html = items.concat(items).map(t => `<span>${t}</span>`).join('');
    $('#marquee').innerHTML = html;
  }

  function album() {
    const al = PF.album;
    $('#cover-title').textContent = al.titre;
    $('#cover-meta').textContent = al.type + ' · ' + al.annee;
    $('#cover-label').textContent = al.label;

    $('#tracks').innerHTML = al.pistes.map((p, i) => `
      <div class="track">
        <span class="track__idx num">${String(i + 1).padStart(2, '0')}</span>
        <span>
          <span class="track__name">${p.titre}</span><br>
          <span class="track__detail">${p.detail}</span>
        </span>
        <span class="track__level" role="img"
              aria-label="Niveau ${p.niveau} sur 5">
          <i data-level="${p.niveau}"></i>
        </span>
        <span class="track__dur num">${p.duree || dureePiste(p.niveau)}</span>
      </div>
    `).join('');
  }

  function booking() {
    const b = PF.booking;
    const l = PF.artist.liens;

    $('#booking-hook').textContent = b.accroche;
    $('#booking-text').textContent = b.texte;
    $('#booking-rep').textContent = b.representant;

    $('#booking-links').innerHTML = `
      <a class="btn btn--primary" href="${l.mail}">Écrire un message</a>
      <a class="btn btn--outline" href="${l.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
    `;

    $('#alsolike').innerHTML = PF.inspirations.map(i => `
      <a class="alsolike__item" href="${i.url}" target="_blank" rel="noopener">
        ${i.nom}<span>${i.role}</span>
      </a>
    `).join('');
  }

  function queue(onPick) {
    const el = document.querySelector('#queue');
    if (!el) return;
    el.innerHTML = PF.projets.slice(0, 5).map(p => `
      <button class="queue__item" type="button" data-id="${p.id}">
        <span>${p.titre}</span><span>${p.duree}</span>
      </button>
    `).join('');
    el.querySelectorAll('[data-id]').forEach(b => {
      b.addEventListener('click', () => onPick(b.dataset.id));
    });
  }

  return { artiste, marquee, album, booking, queue, dureePiste };
})();
