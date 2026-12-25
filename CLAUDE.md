# Mes jeux : règles pour les agents

Site statique de jeux pour téléphone, publié par GitHub Pages depuis `main`. Pas de build : ces fichiers sont la source, modifie-les directement.

## Règle n° 1 : tout passe par Lumen

Toute tâche qui crée ou modifie une interface (jeu, écran, menu, bouton, icône, texte) utilise le design system **Lumen**. Pas d'exception sans l'accord explicite de Hakan.

- Avant de commencer, lis `lumen/tokens.css`, `lumen/bundle.css`, `lumen/shell.css` et `lumen/lumen.js`. Exemple complet : `takuzu.html`.
- Guide complet, si tu y as accès : design system « Lumen » sur claude.ai, https://claude.ai/artifact/95AgjrfMCQsHqF2XWKXQSi
- `tokens.css` et `bundle.css` sont des copies de Lumen : ne les modifie pas ici.
- Il manque un jeton, un composant ou une icône ? Propose de l'ajouter à Lumen d'abord. Ne bricole pas dans le jeu.
- Jeux d'avant Lumen : `undercover`, `insider`, `sudoku`, `gribouille`, `taupe`, `ballons`, `pareil`, `memory`. Si tu modifies l'interface de l'un d'eux, passe l'écran touché en Lumen. Une correction de logique seule ne l'exige pas.

### À respecter

- Couleurs, rayons, espaces, durées et police : uniquement `var(--…)`. Aucun code couleur écrit à la main. Seules exceptions : les illustrations des jeux et l'icône du site.
- Composants `lm-*` d'abord, structure `sh-*` ensuite, CSS propre au jeu seulement pour le plateau.
- Un seul `lm-btn--filled` par écran ou dialogue. Secondaire `--tonal`, non choisi `--outlined`, discret sans variante. Le sélecteur de thème compte à part.
- Ni ombre, ni dégradé, ni bordure décorative, ni emoji. La hiérarchie vient des niveaux de `surface-container`.
- Texte en accent chaud : `--tertiary-text`, jamais `--tertiary`.
- Une couleur n'est jamais seule : rond = rouge, triangle = jaune, carré = bleu.
- Cibles tactiles de 48 px, 56 px pour les actions en jeu. Sur un plateau, vise 48 px et ne descends pas sous 44.
- Thèmes clair, sombre et système, via `lumen.js`.
- Français, tutoiement, phrases courtes, boutons de 1 à 3 mots. Point d'exclamation seulement pour une victoire.

## Ajouter un jeu

1. Un fichier `nom.html` à la racine, avec dans `<head>` les trois feuilles de style `lumen/` puis `lumen/lumen.js`.
2. Un retour vers `./` nommé « Tous les jeux », dans l'interface du jeu. Pas de bouton flottant : il ne répondait pas toujours sur iPhone. Pour les petits, demande deux touches pendant la partie.
3. Une carte dans `index.html`, dans la bonne partie : « Jeux de société », ou « Autres jeux » puis « Pour les grands » ou « Pour les enfants ».
4. Le fichier dans la liste `FILES` de `sw.js`, et dans `README.md`.

Chaque jeu est une vraie page. Ne l'ouvre pas dans une `iframe`.

## À chaque modification

- Augmente le numéro `mes-jeux-vN` dans `sw.js`, sinon le mode hors ligne garde l'ancienne version.
- Le site marche sans connexion : aucune ressource externe (police, script, image).
- Garde les clés `localStorage` existantes : elles contiennent les scores et les parties en cours.

## Avant de conclure

- Teste avec un écran tactile de taille iPhone (390 × 664), en clair et en sombre, puis sans connexion.
- Cherche les couleurs écrites à la main (`#…`, `rgb(`) dans le CSS que tu as ajouté.
- Dis ce que tu n'as pas pu tester sur un vrai téléphone.
