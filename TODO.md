# TODO — pistes d'enrichissement du portfolio

Pistes relevées pendant le redesign éditorial (revues de design incluses).
Rien ici n'est bloquant : le site est livrable en l'état.

## Contenu à fournir

- [ ] **Portrait** : déposer la photo dans `public/portrait.jpg`, puis ajouter
      `"portrait": "/portrait.jpg"` dans `data/personal.json`. En attendant,
      l'arche du hero affiche le monogramme « jg ».
- [ ] **Captures des projets** : les images référencées dans `data/projects.json`
      (`/NeuroRacer.png`, `/tinyinsta.png`, …) n'existent pas dans `public/`.
      Elles permettraient d'illustrer les projets phares.
- [ ] **Accents dans les données** : `data/experience.json` contient
      « Ingenieur logiciel et IA » (sans accent sur le « é »).
- [ ] **Dates en anglais** : les champs `period` sont saisis en français et
      traduits à la volée (`localizePeriod` dans `lib/ui.ts`). Les formations
      (`data/education.json`) n'ont que des années, donc rien à traduire.

## Mise en scène du portrait (dès que la photo est là)

- [ ] Détourer la photo avec un vrai masque alpha (pas un cercle ni un
      `clip-path`) pour que le sujet déborde du haut de l'arche et se fonde
      dans les rayures, comme dans la référence.
- [ ] Remplacer le monogramme de repli de l'arche par la photo et vérifier
      le cadrage (`object-top`) en desktop et mobile.
- [ ] Mobile : faire apparaître le portrait dès le premier écran (hero plus
      court, ou arche remontée à côté du nom). Aujourd'hui il est sous la
      ligne de flottaison sur téléphone.

## Détails éditoriaux

- [ ] Légende sous l'arche (nom, lieu, année), façon crédit photo de magazine.
- [ ] Folio / titre courant discret (ex. numéro de section dans la marge).
- [ ] Une citation mise en exergue (pull-quote) en serif italique, tirée d'une
      vraie phrase de toi (à fournir, ne pas inventer).
- [ ] Varier le traitement des titres de section : aujourd'hui les cinq actes
      (Projets, Expérience, Compétences, Parcours, Contact) partagent le même
      modèle. Jouer sur l'échelle ou la couleur d'un acte à l'autre pour que le
      défilement ne se lise pas comme une liste.

## Interactions et mouvement

- [ ] Section « Ce que je construis » : ajouter un compteur collant (01/04) et
      des barres de progression à côté de la pile de cartes.
- [ ] Projets phares : un aperçu visuel au survol (une fois les captures
      disponibles).

## Technique

- [ ] Vérifier le thème sombre à l'écran : il n'a été validé que sur ses
      valeurs de couleur, jamais capturé.
- [ ] `app/layout.tsx` : les couleurs `themeColor` (#f3ede3, #171b26) sont
      codées en dur et n'approchent qu'imparfaitement les jetons `--paper`.
- [ ] `components/sections/contact.tsx` : les boutons sur fond vermillon ont
      leurs propres classes au lieu de passer par les recettes de `lib/ui.ts`.
- [ ] pnpm : le message « pnpm is running through Node.js because the script
      that installs its native binary was skipped » vient de l'installation
      de pnpm elle-même, pas du projet. Réinstaller pnpm en autorisant ses
      scripts de build pour le faire disparaître.
