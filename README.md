# Sites Urikas Group

Une seule application Next.js affiche les six sites, selon le sous-domaine.

| Adresse locale | Site |
|---|---|
| http://localhost:3000 | Urikas Group |
| http://farm.localhost:3000 | Urikas Farm |
| http://icehaven.localhost:3000 | Urikas Ice-Haven |
| http://realestate.localhost:3000 | Urikas Real Estate |
| http://construction.localhost:3000 | Urikas Construction Company |
| http://admin.localhost:3000 | Administration |

## Commandes

- `npm run dev` : lancer les sites en local
- `npm test` : lancer les tests
- `npm run lint` : vérifier le code
- `npm run build` : préparer la version de production
- `npm run photos` : refaire les photos web, sans position GPS

## Démonstration

Chaque envoi sur `main` met à jour https://sjrafob.github.io/urikas-group/ (GitHub Pages).
Cette version n'a pas de serveur : une société par dossier, sans administration, et cachée de Google.
Le vrai site utilisera les sous-domaines et un hébergement avec serveur.

## Où trouver quoi

- `src/config/sites.ts` : sociétés, couleurs, sous-domaines
- `src/proxy.ts` : choix du site selon l'adresse
- `src/app/[locale]/<site>/` : pages de chaque site
- `src/components/` : en-tête, menu et pied de page communs
- `messages/en.json` : tous les textes

## Règles

- Les informations inconnues sont marquées `TODO:` dans le code et sur le site.
- Ne jamais ajouter une photo directement dans `public/` : passer par `npm run photos`.
- Aucun texte en dur dans les composants.
- Aucun secret dans Git : utiliser `.env.local`.

Site réalisé par [SJRAFOB](https://sjrafob.github.io).
