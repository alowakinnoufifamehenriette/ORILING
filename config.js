/* ==========================================================================
   OriLing — CONFIGURATION (seul fichier à modifier pour brancher les services)
   --------------------------------------------------------------------------
   ⚠ Ne JAMAIS écrire ici de mot de passe ni de clé secrète : ce fichier est
   public (visible par tous les visiteurs). Un identifiant de mesure GA4 et une
   adresse d'envoi de formulaire sont publics par nature : aucun risque.
   ========================================================================== */
window.ORILING_CONFIG = {

  /* 1) GOOGLE ANALYTICS 4 ------------------------------------------------
     Collez ici votre identifiant de mesure, de la forme "G-XXXXXXXXXX"
     (GA4 > Admin > Flux de données > votre flux Web > « ID de mesure »).
     Tant que ce champ est vide : AUCUN traceur n'est chargé, AUCUN bandeau
     de cookies n'est affiché. Voir GUIDE_GA4.md. */
  GA4_MEASUREMENT_ID: '',

  /* 2) FORMULAIRE « COLLABORER AVEC ORILING » -----------------------------
     Service d'envoi (compatible hébergement statique, sans clé secrète).
     Par défaut : FormSubmit, qui transmet les demandes à l'e-mail officiel.
     ► Activation obligatoire à la 1re utilisation : après la mise en ligne,
       envoyez une demande de test ; FormSubmit envoie un e-mail d'activation
       à oriling.contact@gmail.com : cliquez sur le lien qu'il contient.
     ► Alternative : Formspree (https://formspree.io) — créez un formulaire,
       puis remplacez la valeur par "https://formspree.io/f/VOTRE_ID".
     Voir README.md, section « Formulaire de collaboration ». */
  FORM_ENDPOINT: 'https://formsubmit.co/ajax/oriling.contact@gmail.com',

  /* Clubs et espaces : true = contacts vérifiés visibles + bouton d'orientation ;
     false = bouton d'orientation seul. */
  SHOW_CLUB_CONTACTS: true,

  /* 3) CONTACT OFFICIEL --------------------------------------------------- */
  CONTACT_EMAIL: 'oriling.contact@gmail.com'
};
