# OriLing — version finale

Site statique (HTML / CSS / JavaScript), sans dépendance à installer. Compatible GitHub Pages, Netlify, Cloudflare Pages ou tout hébergement de fichiers.

## Structure

```
index.html            page unique (vues : accueil, orientation, partenaires, clubs, pratique, challenges, offres, opportunités, communauté, passeport, collaborer)
style.css             design (couleurs, typographie et composants d'origine conservés)
script.js             logique du site
analytics.js          Google Analytics 4 + consentement (inactif tant que l'ID est vide)
config.js             ⚙ SEUL fichier de réglages : ID GA4, service du formulaire, e-mail
data/catalogue.js     ⚙ catalogue des centres, clubs, espaces, certifications
images/hero/          photo d'accueil (oriling-home-hero.jpg, version 560 px pour mobile)
images/logos/         crystali-logo.jpg, coach-cyrus-language-institute-logo.jpg
images/resources/     vignettes des vidéos
images/social/        aperçu de partage (1200x630)
videos/               english-immersion-90-days.mp4, french-learning-guide.mp4
GUIDE_GA4.md          configuration et lecture des statistiques
```

## Déploiement (GitHub Pages)
1. Créer un dépôt, y envoyer **le contenu** de ce dossier (index.html à la racine).
2. Settings > Pages > Branch `main` / dossier `/ (root)`.
3. Ouvrir l'adresse fournie. Tous les chemins sont relatifs.
(Double-cliquer sur index.html fonctionne aussi, sauf l'envoi du formulaire.)

## Ce qui fonctionne tout de suite
Navigation, catalogue + filtres + fiches, orientation (récapitulatif + message WhatsApp), pratique 8 langues, challenges 7/14/30 jours, offres, deux liens Chariow, vidéos, EF SET, passeport (stockage local), assistant Ori.

## Ce qui demande une configuration
### 1. Formulaire « Collaborer avec OriLing » (config.js > FORM_ENDPOINT)
Préconfiguré avec **FormSubmit** (gratuit, sans clé secrète) vers oriling.contact@gmail.com.
- Après mise en ligne, envoyez **une demande de test**. FormSubmit envoie un e-mail d'activation à oriling.contact@gmail.com : cliquez sur le lien. Ensuite chaque demande arrive dans cette boîte.
- Le message « demande reçue » ne s'affiche que si le service confirme la réception. Sinon : message d'erreur + lien e-mail de secours.
- Alternative : créer un formulaire sur formspree.io et mettre `https://formspree.io/f/VOTRE_ID` dans FORM_ENDPOINT.
- ⚠ Cet envoi réel n'a pas pu être testé depuis l'environnement de développement (réseau bloqué) : faites le test de bout en bout après déploiement.

### 2. Google Analytics 4 → voir GUIDE_GA4.md
### 3. Aperçu de partage (Facebook / WhatsApp)
Dans index.html, remplacer les deux `images/social/oriling-share-preview.jpg` (balises og:image et twitter:image) par l'URL **absolue** : `https://VOTRE-DOMAINE/images/social/oriling-share-preview.jpg`. Ajouter aussi une balise `<link rel="canonical" href="https://VOTRE-DOMAINE/">`.

## Centres partenaires et clubs : fonctionnement évolutif
Tout est piloté par `data/catalogue.js` : le site construit les fiches, les listes de filtres (pays, villes, langues, services, modalités, activités) et les compteurs à partir de ces données. Aucune fiche n'est écrite dans le HTML.
- Champs `published` (false = masquée) et `order` (ordre d'affichage) sur chaque fiche ; le visiteur ne voit que les fiches publiées.
- Un partenaire contient : nom, logo, pays, ville, adresse, présentation, langues, `services` (formation, traduction, interpretation, formationTI : un service absent n'est pas affiché), modalités, site, coordonnées, réseaux sociaux, « Adapté si… ».
- Un club contient aussi : activités (+ `activityTags`), public, adhésion, horaires, modalité, image.
- Le filtre « modalité » des clubs n'apparaît que lorsqu'au moins un club renseigne sa modalité.

### Deux façons d'ajouter ou modifier une fiche
1. **Outil d'administration local (recommandé)** : dossier séparé `ORILING_ADMIN_LOCAL` (voir son README). Il permet d'ajouter, modifier, publier/dépublier, supprimer, changer logo/image et l'ordre, puis génère un nouveau `data/catalogue.js` à déposer sur le site.
2. À la main : copier un bloc de `data/catalogue.js` et modifier ses champs.

### ⚠ Administration en ligne : non incluse
Un site GitHub Pages est statique : il ne peut ni enregistrer des modifications de façon permanente, ni vérifier un mot de passe de manière sécurisée. Une « page admin » cachée dans le site ne serait pas protégée et n'enregistrerait rien. Si vous voulez une administration en ligne (connexion + sauvegarde), il faut un service externe (par ex. Firebase ou Supabase, offres gratuites) : c'est un développement distinct.

## Section « À propos » : statistiques
Cartes : 5+ ans, 500+ personnes orientées, 8 langues (valeurs fixes confirmées) ; **centres partenaires** et **clubs/espaces** sont calculés automatiquement à partir des fiches **publiées** de `data/catalogue.js` (fiches dépubliées ou supprimées non comptées ; une structure présente comme club ET espace n'est comptée qu'une fois). Pour modifier les valeurs fixes : `index.html` (cartes) et `script.js` (textes FR/EN).

## Limites assumées
- Le passeport est **local à l'appareil** (pas de compte, pas de synchronisation) ; c'est indiqué sur la page. Un vrai compte nécessiterait un backend (ex. Firebase / Supabase).
- Il n'y a **pas de page d'administration** : les statistiques se consultent dans votre compte Google Analytics (accès privé). Rien de secret n'est dans les fichiers.
- Les mentions légales du site sont un texte de base : à faire valider selon la réglementation applicable au Bénin.

## Pratique gratuite (pratique.js + data/practice.js)
8 langues : prononciation (écouter, ralentir, s'enregistrer), sons difficiles, sons proches, accentuation / tons, rythme, vocabulaire thématique, dialogues, quiz, grammaire et compréhension.
- L'audio est la **voix de synthèse de l'appareil** (pas d'enregistrements de locuteurs natifs). Si aucune voix n'existe pour une langue, un message l'indique.
- L'enregistrement de l'apprenant reste sur son appareil ; il demande l'autorisation du micro (HTTPS requis).
- Contenu de départ, à faire relire par un formateur pour chaque langue. Pour l'enrichir : modifier `data/practice.js`.

## Certifications
Liste et portails dans `data/catalogue.js` (certifications). La demande de préparation ouvre un message WhatsApp pré-rempli ; rien n'est envoyé tant que la personne n'appuie pas sur Envoyer. La base des centres spécialisés reste interne (ne pas la mettre dans les fichiers du site).

## Contacts des clubs et espaces
`config.js` > `SHOW_CLUB_CONTACTS` : `true` (contacts + bouton d'orientation) ou `false` (bouton d'orientation seul ; les coordonnées restent toutefois lisibles dans `data/catalogue.js`).
