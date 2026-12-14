# TODO — pistes d'enrichissement du portfolio

Pistes relevées pendant le redesign éditorial (revues de design incluses).
Rien ici n'est bloquant : le site est livrable en l'état.

## Images (à fournir)

- [ ] **Portrait** : déposer la photo dans `public/portrait.jpg`, puis ajouter
      `"portrait": "/portrait.jpg"` dans `data/personal.json`. Le hero (grande
      arche en desktop, petite arche à côté du nom sur mobile) affiche le
      monogramme « jg » en attendant.
- [ ] **Détourage du portrait** : détourer la photo avec un vrai masque alpha
      (pas un cercle ni un `clip-path`) pour que le sujet déborde du haut de
      l'arche et se fonde dans les rayures, comme dans la référence.
- [ ] **Captures des projets** : seuls ING'EURO, GGHB et MS Motors ont une capture
      (restaurées depuis l'historique git). À faire pour les projets avec une
      interface, en priorité les projets mis en avant : NeuroRacer, TinyInsta,
      LogixPack, market-prediction, puis Hardpoint et OpenSettlers. Les projets
      en ligne de commande (42sh, Tiger, projets C) n'en auront pas.
- [ ] **Aperçu des projets au survol** : à faire une fois les captures disponibles.

## Contenu à fournir

- [ ] **Citation en exergue** (pull-quote) en serif italique : il faut une vraie
      phrase de toi, à ne pas inventer.

## Environnement

- [ ] pnpm : le message « pnpm is running through Node.js because the script
      that installs its native binary was skipped » vient de l'installation
      de pnpm elle-même, pas du projet. Réinstaller pnpm en autorisant ses
      scripts de build pour le faire disparaître.

## Fait

- [x] Accent corrigé dans `data/experience.json` (« Ingénieur »).
- [x] Dates en anglais : déjà traduites à la volée (`localizePeriod`).
- [x] Mobile : petite arche à côté du nom, le portrait est visible dès le
      premier écran.
- [x] Légende sous l'arche (nom — lieu), façon crédit photo.
- [x] Titre courant (folio) dans le bandeau latéral : affiche la section en
      cours de lecture.
- [x] Titres de section variés : condensé encre (Projets, Compétences),
      condensé vermillon plus grand (Expérience), serif italique (Parcours).
- [x] « Ce que je construis » : compteur collant 01/04 et barres de
      progression cliquables à côté de la pile de cartes.
- [x] Thème sombre vérifié à l'écran, section par section.
- [x] `themeColor` aligné exactement sur les jetons `--paper` (clair et sombre).
- [x] Boutons du contact passés par les recettes de `lib/ui.ts`.
