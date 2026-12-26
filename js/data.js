/* ============================================================
   SOUSSOL — données du site
   C'est LE fichier à modifier pour changer le contenu.
   Tout le reste (HTML/CSS/JS) se génère à partir d'ici.
   ============================================================ */

window.PF = window.PF || {};

/* ---------- L'ARTISTE ---------- */
PF.artist = {
  nom: "ILYAN",
  auditeurs: 1073941826,
  ville: "Dijon, FR",
  formation: "BUT MMI — Développement web",
  chart: "#1 dans les charts Côte-d'Or",
  // Mets ta photo dans assets/portrait.jpg — sinon le dégradé prend le relais.
  portrait: "assets/banniere.jpg",
  bio: [
    "Développeur fullstack en devenir, actuellement sur ma 3ème année de BUT MMI à Dijon, une formation qui m'a notamment permis de réaliser un semestre d'étude en Corée du Sud.",
    "J'ai eu l'occasion de travailler sur des projets assez variés, allant du développement web à la conception UX, en passant par le design graphique et l'animation web.",
    "Actuellement en recherche d'un stage pour la suite, et de projets sur lesquels apprendre autre chose."
  ],
  liens: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/ilyan-haïfi-709aab386",
    mail: "mailto: ilyan.haifi@gmail.com"
  }
};

/* ---------- LA DISCOGRAPHIE (tes projets) ----------
   type   : "album" (gros projet) | "ep" (projet moyen) | "single" (petit / expé)
   couleur: teinte dominante, injectée dans l'interface au survol
   duree  : temps de lecture estimé du case study
   tags   : servent aux filtres, écris-les exactement pareil d'un projet à l'autre
------------------------------------------------------ */
PF.projets = [
  {
    id: "dataviz",
    titre: "Spotify DataViz",
    soustitre: "Site web de visualisation de données Spotify",
    type: "album",
    annee: 2026,
    date: "Décembre 2026",
    duree: "4:12",
    couleur: "#23c438",
    tags: ["Javascript", "Plotly", "Solo"],
    role: "Producteur",
    credits: "Développement, JavaScript",
    sections: [
      { titre: "Description", texte: "Le catalogue Spotify expose pour chaque morceau une série de caractéristiques quantifiées : dansabilité, énergie, valence, acousticité, tempo, durée. Ce projet part d'une question simple, est-ce qu'un titre populaire a un profil reconnaissable ? Cette dataviz essaie d'y répondre par la visualisation de données." },
      { titre: "", texte: "Les visualisations sont construites en JavaScript avec Plotly. Elles montrent la distribution de chaque caractéristique sur l'ensemble du catalogue, puis comparent les titres les plus écoutés au reste, et enfin croisent les variables entre elles. Le rendu est interactif (survol, zoom, filtrage), ce qui permet au lecteur de vérifier lui-même les analyses." },
    ],
    liens: [
      { label: "Voir le site",  url: "https://ilyanhaifi.github.io/spotify-hit-dataviz/" },
    ],
  },
  {
    id: "site_dune",
    titre: "Dune: site web",
    soustitre: "Site web utilisant les APIs de youtube et la carte opensource Leaflet",
    type: "ep",
    annee: 2026,
    date: "Novembre 2026",
    duree: "2:38",
    couleur: "#c7a23d",
    tags: ["PHP", "Freelance", "Solo"],
    role: "Producteur",
    credits: "Développement, intégration, utilisation d'APIs",
    sections: [
      { titre: "Description", texte: "Un site consacré au film Dune, conçu comme une expérience de navigation plutôt que comme une page de présentation. Le défilement est entièrement en snap scrolling : chaque section occupe l'écran complet et le scroll se cale automatiquement sur elle." },
      { titre: "", texte: "Le site utilise deux APIs : celle de YouTube pour intégrer les vidéos, et celle de Leaflet pour afficher la carte. Cliquer sur une vidéo la lance normalement, mais si le visiteur continue à défiler, le lecteur se détache et vient se réduire dans un coin de l'écran, où il continue à jouer. Pour ce qui est de l'utilisation de l'API leaflet, un bouton de géolocalisation récupère la position du visiteur via l'API du navigateur, centre la carte dessus et affiche les cinémas alentour." },
    ],
    liens: [
      { label: "Voir le site",  url: "https://ilyanhaifi.github.io/parallaxe-dune/" },
    ],
  },
  

  {
    id: "Dossier_presse",
    titre: "Dossier de presse pour A$AP Rocky",
    soustitre: "Réalisation d'un dossier de presse pour le rappeur A$AP Rocky",
    type: "single",
    annee: 2026,
    date: "Novembre 2026",
    duree: "1:47",
    couleur: "#E3C614",
    tags: ["Design", "Rédaction", "Solo"],
    role: "Producteur",
    credits: "Design, rédaction, mise en page",
    sections: [
      { titre: "Description", texte: "Un dossier de presse complet consacré à A$AP Rocky, réalisé dans le cadre d'un exercice de design éditorial. L'objet à produire était celui qu'un label envoie réellement aux rédactions : biographie, parcours, discographie, visuels et contacts, rassemblés dans un document." },
      { titre: "", texte: "Le travail a donc consisté à définir une hiérarchie stricte, ce qui doit être lisible en dix secondes, ce qui vient ensuite, ce qui va en annexe, puis à construire une grille et un système typographique capables de tenir sur l'ensemble des pages. L'univers visuel de l'artiste, entre mode et rap new-yorkais, orientait naturellement vers un traitement proche du magazine, mais il fallait qu'il reste au service de la lecture autant que de l'esthétique." },
    
    ],
    vignette: "assets/projets/cover_DP.png",
    liens: [
      { label: "Dossier de presse complet",  url: "assets/projets/HAIFI_Ilyan_DP.pdf" }
    ],
  },


  {
    id: "MVC",
    titre: "Site web en architecture MVC",
    soustitre: "Site web permettant de publier et noter des photos en architecture avec PHP",
    type: "ep",
    annee: 2025,
    date: "Juin 2025",
    duree: "2:20",
    couleur: "#b5bdb8",
    tags: ["Php", "Sql", "Solo"],
    role: "Producteur",
    credits: "Architecture, développement, modélisation de données",
    sections: [
      { titre: "Description", texte: "Une plateforme de publication de photos avec comptes utilisateurs, développée en PHP selon une architecture MVC et utilisant une base de données. Un visiteur peut s'inscrire, se connecter, publier ses propres images et noter celles des autres sur une échelle de cinq étoiles." },
      { titre: "", texte: "Il faut gérer l'inscription, la vérification des identifiants, le maintien de la session, et surtout distinguer partout ce qu'un visiteur peut voir de ce qu'un utilisateur connecté peut faire. Pour gérer une note, qui n'appartient ni à l'utilisateur ni à la photo mais au lien entre les deux, il faut donc empêcher qu'une même personne note deux fois le même cliché tout en lui permettant de changer d'avis. Une table de jointure règle le problème au niveau de la base plutôt que dans le code." },

    ],
    visuels: [
      { src: "assets/projets/php1.png", legende: "Page d'accueil (non connecté)" },
      { src: "assets/projets/php2.png", legende: "Page d'inscription" },
      { src: "assets/projets/php3.png", legende: "Page d'accueil (connecté)" },
      { src: "assets/projets/php4.png", legende: "Poster une photo" },
      { src: "assets/projets/php5.png", legende: "Noter une photo" }
    ],
  },
  {
    id: "petite-faim",
    titre: "Petite Faim",
    soustitre: "Charte graphique pour un service de livraison fictif",
    type: "single",
    annee: 2025,
    date: "Juin 2025",
    duree: "1:10",
    couleur: "#cfa227",
    tags: ["Design", "Solo"],
    role: "Producteur",
    credits: "Identité visuelle, design",
    vignette: "assets/projets/cover_CG.png",
    sections: [
      { titre: "Description", texte: "La charte graphique complète de Petite Faim, un service fictif de livraison de repas implanté uniquement à Dijon et son agglomération. Exercice de design éditorial mené seul, livré sous forme d'un dossier de normes en PDF : logo et ses déclinaisons, système typographique, palette, et règles d'usage." },
      { titre: "", texte: "Une charte n'est utile que si quelqu'un d'autre peut l'appliquer sans se tromper : zones de protection, tailles minimales, ce qui est interdit, comment le logo se comporte sur fond clair, sur fond sombre, sur une photo. Écrire ces règles oblige à anticiper des situations qu'on n'a pas soi-même rencontrées." }
    ],
    liens: [
      { label: "Charte graphique complète",   url: "assets/projets/Haifi_Ilyan.pdf" }
    ],
  },
  {
    id: "dentlo",
    titre: "Dent L'O",
    soustitre: "Site vitrine d'un cabinet dentaire",
    type: "album",
    annee: 2026,
    date: "Août 2026",
    duree: "3:40",
    couleur: "#ececec",
    tags: ["Developpement web", "PHP", "Solo"],
    role: "Producteur",
    credits: "Conception, développement, déploiement",
    sections: [
      { titre: "Description", texte: "Le premier site du cabinet Dent L'O, construit de zéro pendant un stage de 280 heures, en tant que seul profil technique de la structure. Le cabinet n'avait aucune présence en ligne, et personne en interne ne code, ce qui a orienté la conception." },
      { titre: "", texte: "L'enjeu n'était pas que de livrer un site, mais de livrer un site que l'équipe puisse faire vivre sans moi. Un CMS complet était surdimensionné pour six pages et ajoutait une couche de maintenance dont personne ne voulait s'occuper. J'ai donc construit en PHP, HTML, CSS et JavaScript, en centralisant tout le contenu éditable dans un fichier unique : l'équipe modifie une variable, et l'information se met à jour partout où elle apparaît." },

    ],
    liens: [
      { label: "Voir le site",  url: "https://dent-lo-test.ifree.page" },
    ],
  },
  {
    id: "Maison_bleue",
    titre: "La Maison Bleue",
    soustitre: "Participation au développement — site associatif",
    type: "ep",
    annee: 2026,
    date: "Août 2026",
    duree: "0:58",
    couleur: "#5e7fbe",
    tags: ["Developpement web", "Solo"],
    role: "Remix - En featuring",
    credits: "Développement de pages, ajustements d'intégrations",
    sections: [
      { titre: "Description²", texte: "Participation au développement du site d'une association dijonnaise, déjà en ligne et maintenu par d'autres avant mon intervention. Je m'occupe principalement de deux nouvelles pages : « On parle de nous » et « Nos projets », ainsi que de quelques améliorations globales sur l'existant." },
      { titre: "", texte: "Travailler dans le code de quelqu'un d'autre impose des contraintes qu'un projet neuf n'a pas. Le site avait ses propres conventions CSS, sa structure de fichiers, sa logique de nommage. Il a donc fallu pour moi m'adapter à ces conventions." }
    ],
    liens: [
      { label: "Voir le projet", url: "https://lamaisonbleueciel.fr" }
    ],
  },
  {
    id: "scanner",
    titre: "Scanner de sécurité web",
    soustitre: "Outil en ligne qui note les protections d'un site de A à F",
    type: "album",
    annee: 2026,
    date: "Décembre 2026",
    duree: "3:20",
    couleur: "#ff7a62",
    tags: ["Next.js", "TypeScript"],
    role: "Producteur",
    credits: "Développement, sécurité, tests, déploiement",
    sections: [
      { titre: "Description", texte: "On entre l'adresse d'un site, et l'outil vérifie ses protections : connexion HTTPS, certificat, cookies et en-têtes de sécurité, ces consignes invisibles que le serveur envoie au navigateur. Il donne une note de A à F, puis explique chaque problème et comment le corriger. La page entière prend la couleur de la note." },
      { titre: "", texte: "Le plus délicat était de sécuriser l'outil lui-même. Un serveur qui visite des adresses données par des inconnus peut être détourné pour atteindre des machines internes. Le scanner contrôle donc l'adresse réelle derrière chaque nom de domaine au moment de s'y connecter, et recommence à chaque redirection. Le nombre de scans est aussi limité pour éviter les abus." },

    ],
    liens: [
      { label: "Essayer le scanner", url: "https://scanner-securite.vercel.app" },
      { label: "Voir le code", url: "https://github.com/IlyanHaifi/scanner_securite" },
    ],
  },
];


/* ---------- L'ALBUM « COMPÉTENCES » ----------
   niveau : 1 à 5. Il pilote la longueur de la piste ET la barre de niveau.
   La durée est calculée automatiquement à partir du niveau, mais tu peux
   la forcer en ajoutant une propriété "duree".
--------------------------------------------- */
PF.album = {
  titre: "Skills",
  type: "Album",
  annee: 2026,
  pistes: [
    { titre: "Front-end", detail: "HTML, CSS, JavaScript", niveau: 5 },
    { titre: "Back-end", detail: "PHP, Python, APIs", niveau: 4 },
    { titre: "Bases de données", detail: "SQL, Neo4j, modélisation", niveau: 4 },
    { titre: "Frameworks", detail: "React, Laravel", niveau: 3 },
    { titre: "CMS", detail: "Wordpress, Drupal", niveau: 3 },  
    { titre: "Outils", detail: "Git, Linux, Docker", niveau: 3 },
    { titre: "Mise en ligne", detail: "OVH, FTP", niveau: 4 },
    { titre: "Langues (Bonus Track)", detail: "Français, anglais", niveau: 5 }
  ]
};

/* ---------- « LES FANS ÉCOUTENT AUSSI » ----------
------------------------------------------------- */
/* ---------- « CE QUE J'UTILISE » ---------- */
PF.inspirations = [
  { nom: "VS Code", role: "Éditeur", url: "https://code.visualstudio.com/" },
  { nom: "Git", role: "Versionnage", url: "https://git-scm.com/" },
  { nom: "Figma", role: "Maquettes", url: "https://www.figma.com/" },
  { nom: "XAMPP", role: "Serveur local", url: "https://www.apachefriends.org/" }
];
/* ---------- BOOKING ---------- */
PF.booking = {
  accroche: "Alternance, stage ou collaboration",
  representant: "Représenté par l'IUT de Dijon — BUT MMI"
};
