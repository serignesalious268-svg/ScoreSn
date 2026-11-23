# ScoreSn

Site d’information sportive : scores en direct, calendrier, classements, soirées européennes et football sénégalais.
Site statique (HTML + CSS + JavaScript), sans framework ni étape de build.

## Structure

```
scoresn-site/
├── index.html          Accueil
├── direct.html         Matchs en direct
├── calendrier.html     Calendrier et résultats
├── classements.html    Classements des championnats
├── europe.html         Ligue des champions et Ligue Europa
├── competitions.html   Liste des compétitions
├── match.html          Fiche match (match.html?id=…)
├── css/style.css       Styles et animations
└── js/app.js           Logique, données, appels API
```

Chaque page contient le même en-tête et pied de page. Seuls `<title>`, la description et `data-page` du `<body>` changent.
`app.js` lit `data-page` pour savoir quel écran afficher.

## Lancer en local

Ouvrez `index.html` dans un navigateur, ou lancez un petit serveur :

```
npx serve .
```

## Deux modes

1. **Démo** (par défaut) : données simulées, les scores évoluent seuls toutes les 5 secondes.
2. **Direct** : vraies données via API-Football (https://www.api-football.com).

## Passer en mode direct

Tout se règle dans le bloc `CONFIG` en haut de `js/app.js` :

```js
const CONFIG={
  API_URL:'',      // '' = démo. Exemple : '/api' (votre proxy)
  API_KEY:'',      // test local uniquement, la clé serait visible publiquement
  SEASON:2026,
  REFRESH:60000,   // rafraîchissement du direct, en millisecondes
  LEAGUES:{l1:61,pl:39,liga:140,sa:135,bl:78,ldc:2,el:3,sn:0}
};
```

1. Créez un compte API-Football. Le plan gratuit ne couvre pas la saison en cours ni un rafraîchissement fréquent : prévoyez un plan payant.
2. **Ne mettez jamais votre clé dans le code publié.** Créez un proxy qui la garde côté serveur, par exemple un Cloudflare Worker :

```js
export default{async fetch(req,env){const u=new URL(req.url);
const r=await fetch('https://v3.football.api-sports.io'+u.pathname.replace('/api','')+u.search,
{headers:{'x-apisports-key':env.API_KEY},cf:{cacheTtl:30}});
return new Response(r.body,{headers:{'content-type':'application/json','access-control-allow-origin':'*'}})}}
```

3. Mettez l’adresse du proxy dans `API_URL` (ex. `/api` si le proxy est sur le même domaine).
4. **Ligue 1 Sénégal** : renseignez son identifiant dans `LEAGUES.sn` (cherchez-le avec `/leagues?country=Senegal`).

Le pied de page indique l’état : mode démo, chargement, données à jour (avec l’heure) ou source indisponible.

## Requêtes consommées

- Au chargement puis toutes les 10 minutes : 6 requêtes (hier à J+4) + 1 par championnat pour les classements au démarrage.
- Toutes les `REFRESH` ms : 1 requête (`fixtures?live=all`).
- Ouverture d’une fiche match : 3 requêtes (évènements, compositions, statistiques) puis à chaque rafraîchissement.

Surveillez votre quota et augmentez `REFRESH` si besoin.

## Logos

Les logos d’équipes et de compétitions sont chargés depuis `media.api-sports.io`.
Si une image ne charge pas, un écusson avec les initiales s’affiche à la place.
Les logos appartiennent à leurs détenteurs : vérifiez les conditions de votre abonnement avant une mise en production commerciale.

## Personnaliser

- **Ajouter une compétition** : ajoutez une entrée dans `C` (nom), dans `TB` (classement de démo) et dans `CONFIG.LEAGUES` (identifiant API). Pensez à la catégorie dans `CAT` pour le filtre.
- **Couleurs** : variables CSS au début de `css/style.css` (`--hd`, `--gd`, `--gr`, `--live`…). Le mode sombre suit le réglage du système.
- **Image d’accueil** : dessinée en SVG dans la fonction `hero()` de `app.js`. Pour une photo, remplacez le `<svg>` par une `<img>` ou un `background-image`.

## Déployer

Envoyez le dossier tel quel sur Netlify, Vercel, Cloudflare Pages, GitHub Pages ou votre hébergeur.

## Limites connues

- Les classements de démo ne montrent que 6 à 8 équipes.
- En mode démo, les compositions sont un schéma 4-3-3 indicatif.
- Le filtre de catégorie repart sur « Tout » quand on change de page.
