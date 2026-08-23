# SOUSSOL — portfolio

Portfolio construit comme une page d'artiste sur une plateforme de diffusion fictive.
HTML, CSS et JavaScript vanilla. GSAP et Lenis chargés par CDN.

## Lancer le site

Le site utilise des chemins relatifs, mais ouvre-le via un serveur local plutôt qu'en
double-cliquant sur `index.html` (les polices et le CDN se comportent mieux) :

```bash
python3 -m http.server 8000
# ou
php -S localhost:8000
```

Puis `http://localhost:8000`.

## Où modifier quoi

| Ce que tu veux changer | Fichier |
|---|---|
| Textes, projets, compétences, liens | `js/data.js` |
| Couleurs, polices, espacements | `css/tokens.css` |
| Structure de la page | `index.html` |
| Comportement du lecteur | `js/player.js` |
| Grille et filtres | `js/discography.js` |
| Séquence d'entrée et scroll | `js/animations.js` |

**Presque tout le contenu vit dans `js/data.js`.** Les projets 05 à 08 sont des
placeholders : remplace-les par les tiens.

Ta photo va dans `assets/portrait.jpg`. Si le fichier n'existe pas, le dégradé du
header prend le relais — le site reste correct sans.

## Le principe du lecteur

Le scroll de la page pilote la tête de lecture. Descendre dans la page fait avancer
la forme d'onde en bas d'écran ; cliquer ou glisser dans la forme d'onde fait sauter
la page à l'endroit correspondant. Le bouton **Lecture** fait défiler la page toute
seule, et n'importe quelle action manuelle la remet en pause.

Un flag `state.scrubbing` coupe le lien dans un sens pendant l'interaction, pour
éviter la boucle de rétroaction scroll → onde → scroll.

## Raccourcis

- `Espace` — lecture / pause
- `Échap` — fermer la vue étendue d'un projet

## Accessibilité

`prefers-reduced-motion` est respecté : la séquence d'entrée, le grain et toutes les
révélations sont désactivés, le contenu s'affiche directement. Le focus clavier est
visible, un lien d'évitement mène aux projets, et le site reste lisible si GSAP ne
se charge pas.

## À faire ensuite

- Remplacer les projets placeholders et le portrait
- Vraies pochettes de projet à la place des lettres générées
- Sous-pages de case study si tu veux aller plus loin que la vue étendue
- Balises Open Graph pour le partage
