# Google Analytics 4 pour OriLing

## 1. Activer le suivi
1. analytics.google.com > créer un compte puis une propriété GA4 > flux de données **Web** avec l'adresse du site.
2. Copier l'**ID de mesure** (`G-XXXXXXXXXX`).
3. Ouvrir `config.js`, coller entre les guillemets : `GA4_MEASUREMENT_ID: 'G-XXXXXXXXXX',` puis republier.
4. Le bandeau de consentement apparaît alors. **Aucun traceur ne se charge avant « Accepter »**. Un bouton « Gérer mes préférences de mesure d'audience » est ajouté en pied de page.
5. Vérifier : GA4 > Rapports > Temps réel, ouvrir le site, accepter, naviguer.

Seuls les visiteurs ayant accepté sont mesurés : les chiffres sont donc inférieurs au trafic réel.

## 2. Liens de campagne (UTM)
Format : `https://VOTRE-DOMAINE/?utm_source=SOURCE&utm_medium=MEDIUM&utm_campaign=CAMPAGNE`

| Origine | Lien |
|---|---|
| YouTube | `?utm_source=youtube&utm_medium=video&utm_campaign=lancement_oriling` |
| Facebook | `?utm_source=facebook&utm_medium=social&utm_campaign=lancement_oriling` |
| TikTok | `?utm_source=tiktok&utm_medium=video&utm_campaign=lancement_oriling` |
| WhatsApp | `?utm_source=whatsapp&utm_medium=social&utm_campaign=chaine_oriling` |

Utilisez toujours des UTM pour WhatsApp, TikTok et les applications mobiles : elles masquent souvent la provenance.

## 3. Où lire chaque statistique
| Besoin | Emplacement GA4 |
|---|---|
| Visiteurs, actifs, sessions, évolution jour/semaine/mois | Rapports > Vue d'ensemble ; changer la période et la granularité |
| Sources (YouTube, Facebook, TikTok, WhatsApp, moteurs) | Acquisition > Acquisition de trafic (dimension « Source / support ») |
| Pages les plus vues | Engagement > Pages et écrans (titres : Orientation, Offres & Coaching…) |
| Pages d'entrée / de sortie | Explorer > rapport libre, dimensions « Page de destination » |
| Temps d'engagement | Engagement > Vue d'ensemble |
| Clics, offres, Chariow, structures, formulaire | Engagement > Événements |

## 4. Événements envoyés
`page_view` (une par section), `cta_click` (button, section), `pillar_click` (pillar), `offer_click` (offer = FREE / PRACTICE_PLUS / VIP_COACHING, action), `chariow_click` (product = english_immersion_kit / french_learning_guide, price, offer), `structure_view` (structure_id, structure_name, category, city), `structure_contact_click` (structure_name, method = phone/email/website), `partner_orient_click`, `social_click` (network), `contact_click` (method), `ef_set_click`, `opportunity_click`, `video_play` (video_name), `orientation_request_prepared` (language, goal, structure_type), `collaboration_form_submitted` (structure_type, country, collaboration_type, envoyé **seulement après confirmation du service d'envoi**).

## 5. À faire dans GA4 (une fois)
- Admin > Événements : marquer `chariow_click` et `collaboration_form_submitted` comme **événements clés**.
- Admin > Définitions personnalisées > créer des dimensions **de portée événement** pour : `product`, `offer`, `structure_name`, `network`, `method`, `button`, `pillar`. Elles apparaissent dans les rapports sous ~24 h (à partir de là seulement, pas rétroactivement).
- Admin > Collecte de données : durée de conservation à 14 mois.

## 6. Confidentialité
Aucun nom, e-mail, téléphone, mot de passe ni texte de formulaire n'est envoyé (vérifié par test automatisé). Signaux Google et personnalisation publicitaire désactivés. Aucun tableau de bord interne n'est publié sur le site : vos données restent derrière la connexion à votre compte Google.
