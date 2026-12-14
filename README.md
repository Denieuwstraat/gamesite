# Gameplek

Een statische website voor GitHub Pages. De homepage staat in `index.html`.

## Publiceren

Upload de inhoud van dit pakket naar de hoofdmap van een GitHub-repository.
Zet GitHub Pages aan via **Settings → Pages → Deploy from a branch**, met de hoofdbranch en `/ (root)`.
Een domeinnaam is niet nodig om te beginnen.

## Een spel toevoegen

1. Maak `spellen/naam-van-het-spel/index.html` en zet daar het complete HTML-spel.
2. Voeg in `catalog.js` één item toe aan `window.GAMES` met een uniek `id`,
   `title`, `category`, `visual`, `artwork`, een relatief `url` en een Nederlandse
   én Engelse `description`.
3. Test de homepage, het spel, de taalkeuze en de links op een telefoon en computer.
4. Publiceer de bijgewerkte bestanden. De homepage vult de spelkaarten automatisch.

Bij meerdere genres verschijnen filters. Vanaf vijf spellen verschijnt een zoekveld.
Het uitgelichte spel in de hero is voorlopig handmatig Abyss Rush; pas de hero in
`index.html` aan wanneer je een ander spel wilt uitlichten.
