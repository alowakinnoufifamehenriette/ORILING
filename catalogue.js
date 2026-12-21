/* ==========================================================================
   OriLing — CATALOGUE DES STRUCTURES (données)
   --------------------------------------------------------------------------
   Champs communs : published (false = non affiché), order (ordre d'affichage).
   Pour AJOUTER une structure : copier un bloc existant dans "directory" (clubs,
   espaces culturels) ou dans "partners" (Language Partners), puis modifier ses
   champs. Aucune autre modification de code n'est nécessaire.

   RÈGLES : ne renseigner que des informations confirmées (téléphone, e-mail,
   horaires, site). Un champ absent n'est tout simplement pas affiché.
   Un logo / une photo n'est ajouté(e) (champ "logo") que s'il / elle appartient
   sans ambiguïté à la structure. Les fichiers vont dans images/logos/ ou
   images/centres/ (noms en minuscules, tirets, sans accents).
   "sameAs" : relie la version « club » et la version « espace » d'une même
   structure afin qu'elle ne soit comptée et affichée qu'une fois dans « Tous ».
   ========================================================================== */
window.ORILING_DATA = {
  partners: [],

  directory: [
    { id: 'club-be-fss', category: 'club', name: 'English Club de Bénin Excellence – site de la Faculté des Sciences de la Santé', country: 'Bénin', city: 'Cotonou', address: 'Site FSS, Cotonou', languages: ['Anglais'], activities: 'Échanges et pratique de l’anglais', presentation: 'Club d’anglais hébergé sur le site Bénin Excellence de la FSS.' },
    { id: 'club-dogbe', category: 'club', name: 'Dogbe English Club', country: 'Bénin', city: 'Abomey-Calavi', languages: ['Anglais'], activities: 'Pratique de l’anglais', presentation: 'Club de pratique orale en anglais à Abomey-Calavi.' },
    { id: 'club-titigweti', category: 'club', name: 'Titigweti English Club – Université d’Abomey-Calavi', country: 'Bénin', city: 'Abomey-Calavi', address: 'Université d’Abomey-Calavi', languages: ['Anglais'], activities: 'Pratique de l’anglais en milieu universitaire', presentation: 'Club étudiant dédié à la pratique de l’anglais à l’UAC.' },
    { id: 'club-be-calavi', category: 'club', name: 'English Club de Bénin Excellence – site d’Abomey-Calavi', country: 'Bénin', city: 'Abomey-Calavi', languages: ['Anglais'], activities: 'Pratique orale en anglais', presentation: 'Club d’anglais sur le site Bénin Excellence d’Abomey-Calavi.' },
    { id: 'club-ac-calavi', category: 'club', sameAs: 'esp-ac-calavi', name: 'American Corner – Université d’Abomey-Calavi', country: 'Bénin', city: 'Abomey-Calavi', address: 'Université d’Abomey-Calavi', languages: ['Anglais'], presentation: 'Activités d’échange et pratique de l’anglais au sein de l’American Corner UAC.', phone: '+229 96 07 95 07', email: 'americancorner.uacbenin@gmail.com', website: 'https://bj.usembassy.gov/education/american-spaces/' },
    { id: 'club-be-godomey', category: 'club', name: 'English Club de Bénin Excellence – site de Godomey', country: 'Bénin', city: 'Godomey', languages: ['Anglais'], activities: 'Pratique de l’anglais', presentation: 'Club d’anglais sur le site Bénin Excellence de Godomey.' },
    { id: 'club-ac-portonovo', category: 'club', sameAs: 'esp-ac-portonovo', name: 'Club d’anglais — American Corner (Maison des Jeunes de Djègan-Kpèvi)', country: 'Bénin', city: 'Porto-Novo', address: 'Maison des Jeunes de Djègan-Kpèvi, Porto-Novo', languages: ['Anglais'], schedule: 'Mercredi, 15 h à 17 h', presentation: 'Club d’anglais hebdomadaire confirmé par l’Ambassade des États-Unis au Bénin.', phone: '+229 97 58 64 45', email: 'americancornerportonovo3@gmail.com', website: 'https://bj.usembassy.gov/education/american-spaces/' },
    { id: 'club-yee-parakou', category: 'club', name: 'Young Eagles of English (YEE) / YEE International English Club', country: 'Bénin', city: 'Parakou', languages: ['Anglais'], schedule: 'Lundi, mercredi et vendredi', activities: 'Échanges, pratique de l’anglais et challenges', motto: '« Le club qui vous challenge ! »', presentation: 'Club d’anglais actif à Parakou.', phone: '+229 95 83 25 32' },
    { id: 'club-rainbow-accra', category: 'club', name: 'Rainbow English Club', country: 'Ghana', city: 'Accra', languages: ['Anglais'], activities: 'Pratique de l’anglais', presentation: 'Club de pratique orale de l’anglais à Accra.' },
    { id: 'esp-ccc-cotonou', category: 'espace_culturel', name: 'Centre culturel chinois de Cotonou', country: 'Bénin', city: 'Cotonou', languages: ['Mandarin'], activities: 'Apprentissage linguistique du chinois / mandarin et activités culturelles', presentation: 'Espace culturel dédié à la langue et à la culture chinoises à Cotonou.' },
    { id: 'esp-kennedy-king', category: 'espace_culturel', name: 'Bibliothèque Kennedy-King / American Center – Cotonou', country: 'Bénin', city: 'Cotonou', address: 'Boulevard de France, en face de l’hôtel Novotel, Cotonou', languages: ['Anglais'], schedule: 'Lundi au jeudi : 9 h à 16 h ; vendredi : 9 h à 13 h', presentation: 'Espace du réseau American Spaces (Ambassade des États-Unis au Bénin), distinct des services consulaires de l’Ambassade.', phone: '+229 21 30 03 12', email: 'ACCotonou@state.gov', website: 'https://bj.usembassy.gov/education/american-spaces/' },
    { id: 'esp-ac-calavi', category: 'espace_culturel', name: 'American Corner – Université d’Abomey-Calavi', country: 'Bénin', city: 'Abomey-Calavi', address: 'Université d’Abomey-Calavi', languages: ['Anglais'], presentation: 'Espace du réseau American Spaces à l’Université d’Abomey-Calavi.', phone: '+229 96 07 95 07', email: 'americancorner.uacbenin@gmail.com', website: 'https://bj.usembassy.gov/education/american-spaces/' },
    { id: 'esp-ac-portonovo', category: 'espace_culturel', name: 'American Corner – Maison des Jeunes de Djègan-Kpèvi, Porto-Novo', country: 'Bénin', city: 'Porto-Novo', address: 'Maison des Jeunes de Djègan-Kpèvi, Porto-Novo', languages: ['Anglais'], schedule: 'Club d’anglais : mercredi, 15 h à 17 h', presentation: 'Espace du réseau American Spaces à Porto-Novo.', phone: '+229 97 58 64 45', email: 'americancornerportonovo3@gmail.com', website: 'https://bj.usembassy.gov/education/american-spaces/' },
    { id: 'esp-ac-parakou', category: 'espace_culturel', name: 'American Corner – Université de Parakou', country: 'Bénin', city: 'Parakou', address: 'Université de Parakou', languages: ['Anglais'], presentation: 'Espace du réseau American Spaces à l’Université de Parakou.', phone: '+229 23 11 12 40', email: 'mathias.azoua@yahoo.fr', website: 'https://bj.usembassy.gov/education/american-spaces/' }
  ],

  certifications: [
    { id: 'cert-ielts', title: 'IELTS', language: 'Anglais', usage: 'Études, bourses et mobilité internationale', description: 'Évalue les quatre compétences en anglais.', officialUrl: 'https://ielts.org/' },
    { id: 'cert-toefl', title: 'TOEFL iBT', language: 'Anglais', usage: 'Admissions universitaires internationales', description: 'Test d’anglais académique conçu par ETS.', officialUrl: 'https://www.ets.org/toefl' },
    { id: 'cert-cambridge', title: 'Cambridge English', language: 'Anglais', usage: 'Études et travail', description: 'Examens de Cambridge (B2 First, C1 Advanced, etc.).', officialUrl: 'https://www.cambridgeenglish.org/' },
    { id: 'cert-toeic', title: 'TOEIC', language: 'Anglais', usage: 'Anglais du monde professionnel', description: 'Test d’anglais orienté travail, conçu par ETS.', officialUrl: 'https://www.ets.org/toeic' },
    { id: 'cert-pte', title: 'PTE Academic', language: 'Anglais', usage: 'Études et certaines démarches de mobilité', description: 'Test d’anglais de Pearson passé sur ordinateur.', officialUrl: 'https://www.pearsonpte.com/' },
    { id: 'cert-delf-dalf', title: 'DELF / DALF', language: 'Français', usage: 'Études, travail et mobilité', description: 'Diplômes officiels du ministère français de l’Éducation, de A1 à C2.', officialUrl: 'https://www.france-education-international.fr/hub/diplomes-tests' },
    { id: 'cert-tcf', title: 'TCF', language: 'Français', usage: 'Études, immigration et nationalité selon la version', description: 'Test de connaissance du français de France Éducation international.', officialUrl: 'https://www.france-education-international.fr/hub/diplomes-tests' },
    { id: 'cert-tef', title: 'TEF', language: 'Français', usage: 'Études, immigration et nationalité selon la version', description: 'Test d’évaluation de français de la CCI Paris Île-de-France.', officialUrl: 'https://www.lefrancaisdesaffaires.fr/tests-diplomes/test-evaluation-francais-tef/' },
    { id: 'cert-hsk', title: 'HSK', language: 'Mandarin', usage: 'Études, bourses et travail', description: 'Test officiel de chinois pour non-natifs.', officialUrl: 'https://www.chinesetest.cn/' },
    { id: 'cert-hskk', title: 'HSKK', language: 'Mandarin', usage: 'Expression orale', description: 'Volet oral associé au HSK.', officialUrl: 'https://www.chinesetest.cn/' },
    { id: 'cert-yct', title: 'YCT', language: 'Mandarin', usage: 'Jeunes apprenants', description: 'Test de chinois destiné aux enfants et adolescents.', officialUrl: 'https://www.chinesetest.cn/' },
    { id: 'cert-tocfl', title: 'TOCFL', language: 'Mandarin', usage: 'Études et travail, notamment à Taïwan', description: 'Test de compétence en chinois de Taïwan.', officialUrl: 'https://tocfl.edu.tw/' },
    { id: 'cert-goethe', title: 'Goethe-Zertifikat', language: 'Allemand', usage: 'Études, travail et mobilité', description: 'Examens du Goethe-Institut, de A1 à C2.', officialUrl: 'https://www.goethe.de/' },
    { id: 'cert-testdaf', title: 'TestDaF', language: 'Allemand', usage: 'Admission dans l’enseignement supérieur', description: 'Test d’allemand pour les études supérieures.', officialUrl: 'https://www.testdaf.de/' },
    { id: 'cert-telc', title: 'telc Deutsch', language: 'Allemand', usage: 'Travail, intégration et études', description: 'Examens de langue telc.', officialUrl: 'https://www.telc.net/' },
    { id: 'cert-dele', title: 'DELE', language: 'Espagnol', usage: 'Diplôme officiel d’espagnol', description: 'Diplômes délivrés au nom du ministère espagnol, gérés par l’Institut Cervantes.', officialUrl: 'https://examenes.cervantes.es/' },
    { id: 'cert-siele', title: 'SIELE', language: 'Espagnol', usage: 'Certification en ligne dans des centres agréés', description: 'Service international d’évaluation de l’espagnol.', officialUrl: 'https://siele.org/' },
    { id: 'cert-cils', title: 'CILS', language: 'Italien', usage: 'Études, travail et citoyenneté selon le niveau', description: 'Certification de l’Université pour étrangers de Sienne.', officialUrl: 'https://cils.unistrasi.it/' },
    { id: 'cert-celi', title: 'CELI', language: 'Italien', usage: 'Études et travail', description: 'Certification de l’Université pour étrangers de Pérouse.', officialUrl: 'https://cvcl.unistrapg.it/pagine/esami-celi-generici' },
    { id: 'cert-plida', title: 'PLIDA', language: 'Italien', usage: 'Études et travail', description: 'Certification de la Società Dante Alighieri.', officialUrl: 'https://plida.it/' },
    { id: 'cert-caple', title: 'CAPLE', language: 'Portugais', usage: 'Portugais européen', description: 'Examens du centre d’évaluation de l’Université de Lisbonne.', officialUrl: 'https://caple.letras.ulisboa.pt/' },
    { id: 'cert-celpebras', title: 'CELPE-Bras', language: 'Portugais', usage: 'Portugais du Brésil', description: 'Certificat officiel brésilien, géré par l’Inep.', officialUrl: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/celpe-bras' },
    { id: 'cert-torfl', title: 'TORFL / TRKI', language: 'Russe', usage: 'Études et travail', description: 'Test d’État de russe langue étrangère. Lien : centre de tests de l’Université d’État de Saint-Pétersbourg.', officialUrl: 'https://testingcenter.spbu.ru/en/exams/russian/torfl.html' }
  ]
};
