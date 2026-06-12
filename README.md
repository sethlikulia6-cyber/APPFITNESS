IGAF Fitness Club
=================

Site statique pour la présentation des équipements et programmes.

Hébergement recommandé (gratuit)
- GitHub Pages: créez un dépôt et poussez la branche `main`. Voir: https://pages.github.com/ et https://docs.github.com/en/pages
- Netlify: drag & drop du fichier ZIP sur https://app.netlify.com/drop ou lier votre repo. Docs: https://docs.netlify.com/

Actions incluses dans l'archive
- `index.html`, `styles.css`, `script.js`

Comment déployer rapidement

1) Publier sur GitHub Pages
```bash
git init
git add .
git commit -m "Site IGAF Fitness"
git branch -M main
git remote add origin https://github.com/<votre-utilisateur>/<repo>.git
git push -u origin main
```
Puis activer Pages depuis GitHub > Settings > Pages.

2) Déployer via Netlify (drag & drop)
- Zipper le dossier et déposer sur https://app.netlify.com/drop

3) Tester localement
- Python: `python -m http.server 8000`
- Node: `npx http-server -p 8080`

Démo panier & paiement
----------------------
Ce projet contient une version de démonstration du panier et des endpoints serverless dans `/api` :
- `api/create-payment.js` : simule la création d'un paiement (retourne un `paymentUrl` factice)
- `api/create-subscription.js` : simule la création d'un abonnement (monthly/annual)
- `api/webhook.js` : endpoint webhook de démonstration

Notes pour passer en production
- Sur Vercel, configurez les variables d'environnement pour les clefs API de vos fournisseurs :
	- `MPESA_API_KEY`, `ORANGE_API_KEY`, `AIRTEL_API_KEY`, etc.
- Remplacez la logique dans `/api/*.js` par des appels réels aux APIs des opérateurs (ou passez par une passerelle tierce).
- Activez l'URL du webhook dans la console du fournisseur et vérifiez la signature des événements.

Déploiement sur Vercel (rapide)
1. Installer Vercel CLI : `npm i -g vercel` ou utiliser `npx vercel`.
2. Depuis le dossier du projet :
```bash
cd c:\Users\Muksoft\fitnessApp
npx vercel login
npx vercel
```
3. Lors du premier déploiement, indiquez le nom du projet (par ex. `fitnessapp`) et acceptez les valeurs par défaut.

Variables d'environnement recommandées (Vercel Dashboard -> Project -> Settings -> Environment Variables):
- `MPESA_API_KEY` — clé API M-Pesa (ou autre paramètre d'authentification)
- `ORANGE_API_KEY`
- `AIRTEL_API_KEY`
- `WEBHOOK_SECRET` — secret pour vérifier les webhooks

Support d'abonnement
- L'UI de démonstration permet d'appeler `/api/create-subscription` pour générer un lien de souscription monthly/annual.

Sécurité
- Ne stockez jamais les clefs API côté client.
- Validez les webhooks en production et vérifiez toujours les montants côté serveur.


Si vous voulez, je peux aussi créer le dépôt Git local (`git init`) pour vous, ou vous guider pour le push vers GitHub.
