const STRINGS = {
  nl: {
    nav:'Spellen',eyebrow:'Zelfgemaakte browsergames',headline1:'Nog één',headline2:'potje?',
    lead:'Ontdek spellen waar je voor terugkomt. Kies je uitdaging en begin meteen.',
    explore:'Ontdek de spellen',featured:'Speel Abyss Rush',browser:'Direct in je browser',
    noAccount:'Geen account',noDownload:'Geen download',float:'Klaar voor je eerste duik?',
    libraryKicker:'De spelbibliotheek',libraryTitle:'Kies je volgende spel.',
    libraryNote:'Vandaag deze spellen. Binnenkort meer: we blijven nieuwe ideeën uitproberen.',
    empty:'Geen spellen gevonden. Probeer een andere zoekterm.',
    moreTitle:'Dit is nog maar het begin.',moreText:'We voegen regelmatig nieuwe spellen toe. Kom later nog eens kijken.',
    footer1:'Gameplek · Zelfgemaakte spellen, direct te spelen',footer2:'Speel voor de lol. Blijf voor nog een potje.',
    all:'Alles',quiz:'Quiz',action:'Actie',puzzle:'Puzzel',other:'Overig',play:'Speel nu',search:'Zoek een spel',filterLabel:'Filter spellen'
  },
  en: {
    nav:'Games',eyebrow:'Original browser games',headline1:'Just one',headline2:'more game?',
    lead:'Find games you will want to come back to. Pick a challenge and jump right in.',
    explore:'Explore games',featured:'Play Abyss Rush',browser:'Play in your browser',
    noAccount:'No account',noDownload:'No download',float:'Ready for your first dive?',
    libraryKicker:'The game library',libraryTitle:'Pick your next game.',
    libraryNote:'Play these today. More are on the way as we keep trying new ideas.',
    empty:'No games found. Try another search.',
    moreTitle:'This is just the beginning.',moreText:'We add new games regularly. Come back and see what is new.',
    footer1:'Gameplek · Original games, ready to play',footer2:'Play for fun. Stay for one more game.',
    all:'All',quiz:'Quiz',action:'Action',puzzle:'Puzzle',other:'Other',play:'Play now',search:'Search games',filterLabel:'Filter games'
  }
};

const games = Array.isArray(window.GAMES) ? window.GAMES : [];
const grid = document.getElementById('game-grid');
const filters = document.getElementById('filters');
const search = document.getElementById('search');
const empty = document.getElementById('empty');
let language;
try { language = localStorage.getItem('gameplek-language') === 'en' ? 'en' : 'nl'; }
catch { language = 'nl'; }
let category = 'all';

function render() {
  const t = STRINGS[language];
  document.documentElement.lang = language;
  document.title = language === 'nl' ? 'Gameplek — speel zelfgemaakte browsergames' : 'Gameplek — play original browser games';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t[el.dataset.i18n]; });
  search.placeholder = t.search;
  search.setAttribute('aria-label', t.search);
  filters.setAttribute('aria-label', t.filterLabel);
  for (const code of ['nl','en']) document.getElementById(code).setAttribute('aria-pressed',String(code === language));

  const categories = ['all',...new Set(games.map(game => game.category))];
  filters.replaceChildren();
  if (categories.length > 2) for (const key of categories) {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'filter';
    button.textContent = t[key] || t.other;
    button.setAttribute('aria-pressed', String(category === key));
    button.addEventListener('click', () => { category = key; render(); });
    filters.append(button);
  }
  search.classList.toggle('hidden', games.length < 5);
  const query = search.value.toLocaleLowerCase(language).trim();
  const shown = games.filter(game => (category === 'all' || game.category === category) &&
    (game.title.toLocaleLowerCase(language).includes(query) || (game.description[language] || '').toLocaleLowerCase(language).includes(query)));
  grid.replaceChildren();
  for (const game of shown) {
    const article = document.createElement('article'); article.className = 'game-tile';
    const visual = document.createElement('div'); visual.className = 'tile-art' + (game.visual === 'violet' ? ' violet' : '');
    visual.setAttribute('aria-hidden','true');
    const art = document.createElement('strong');
    art.innerHTML = game.artwork; // Alleen door ons beheerde tekst uit catalog.js.
    visual.append(art);
    const body = document.createElement('div'); body.className = 'tile-body';
    const tag = document.createElement('span'); tag.className = 'tile-category'; tag.textContent = t[game.category] || t.other;
    const title = document.createElement('h3'); title.textContent = game.title;
    const description = document.createElement('p'); description.textContent = game.description[language] || game.description.nl;
    const link = document.createElement('a'); link.className = 'button'; link.href = game.url; link.textContent = t.play;
    body.append(tag,title,description,link); article.append(visual,body); grid.append(article);
  }
  empty.classList.toggle('hidden', shown.length > 0);
}

for (const code of ['nl','en']) document.getElementById(code).addEventListener('click', () => {
  language = code;
  try { localStorage.setItem('gameplek-language',code); } catch {}
  render();
});
search.addEventListener('input',render);
render();
