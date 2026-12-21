/* OriLing — contenu de la pratique gratuite.
   words[niveau] : [expression, transcription, aide « à lire comme » (facultatif), traduction, exemple]
   sounds : [titre, explication, [mots à écouter]]   pairs : [mot A, mot B, différence]
   stress : [mot (pour l'audio), [syllabes], index de la syllabe accentuée]   rhythm : [phrase, conseil]
   themes : {thème: [[mot, traduction]]}   dialogues : [titre, [[phrase, traduction]]]   quiz : [question, [choix], index juste, explication] */
window.ORILING_PRACTICE = {
  Anglais: {
    code: 'en-US', gloss: 'Français',
    words: {
      debutant: [
        ['Hello, nice to meet you.', '/həˈloʊ, naɪs tə ˈmiːt juː/', 'he-LÔ, naïce te MITE you', 'Bonjour, ravi de vous rencontrer.', 'Hello, nice to meet you. I’m Ama.'],
        ['Thank you very much.', '/ˈθæŋk juː ˈvɛri mʌtʃ/', 'SSÈNK you VÈ-ri meutch (langue entre les dents)', 'Merci beaucoup.', 'Thank you very much for your help.'],
        ['Excuse me', '/ɪkˈskjuːz mi/', 'ik-SKIOUZ mi', 'Excusez-moi', 'Excuse me, where is the library?'],
        ['How much is it?', '/haʊ ˈmʌtʃ ɪz ɪt/', 'haou MEUTCH iz it', 'Combien ça coûte ?', 'This book is nice. How much is it?'],
        ['I don’t understand.', '/aɪ doʊnt ˌʌndərˈstænd/', 'aï dônt eun-der-STÈND', 'Je ne comprends pas.', 'Sorry, I don’t understand.'],
        ['Could you repeat, please?', '/kʊd juː rɪˈpiːt pliːz/', 'koud you ri-PITE pliz', 'Pouvez-vous répéter, s’il vous plaît ?', 'Could you repeat, please? A bit more slowly.']
      ],
      intermediaire: [
        ['I’d like to make an appointment.', '/aɪd laɪk tə meɪk ən əˈpɔɪntmənt/', '', 'J’aimerais prendre rendez-vous.', 'I’d like to make an appointment for Monday.'],
        ['Could you clarify the deadline?', '/kʊd juː ˈklærəfaɪ ðə ˈdɛdlaɪn/', '', 'Pourriez-vous préciser la date limite ?', 'Could you clarify the application deadline?'],
        ['I’m looking forward to it.', '/aɪm ˈlʊkɪŋ ˈfɔːrwərd tə ɪt/', '', 'J’ai hâte.', 'The meeting is on Friday. I’m looking forward to it.'],
        ['What do you do for a living?', '/wʌt də juː duː fər ə ˈlɪvɪŋ/', '', 'Que faites-vous dans la vie ?', 'So, what do you do for a living?']
      ],
      avance: [
        ['I see your point, but I’d argue otherwise.', '/aɪ ˈsiː jər pɔɪnt bət aɪd ˈɑːrɡjuː ˈʌðərwaɪz/', '', 'Je comprends votre point de vue, mais je soutiendrais le contraire.', 'I see your point, but I’d argue otherwise.'],
        ['To put it in a nutshell', '/tə pʊt ɪt ɪn ə ˈnʌtʃɛl/', '', 'En résumé', 'To put it in a nutshell, the project works.'],
        ['thoroughly', '/ˈθɜːroʊli/', '', 'minutieusement', 'Please read the contract thoroughly.']
      ]
    },
    sounds: [
      ['Le « th » /θ/ et /ð/', 'Placez le bout de la langue entre les dents et soufflez. /θ/ est sans voix (think), /ð/ fait vibrer les cordes vocales (this). Ne le remplacez pas par « s », « z » ou « d ».', ['think', 'three', 'this', 'mother']],
      ['Voyelles courtes et longues', '/ɪ/ (ship) est bref et relâché ; /iː/ (sheep) est long et tendu, lèvres étirées.', ['ship', 'sheep', 'live', 'leave']],
      ['Le « h » aspiré', 'Le h se prononce par un léger souffle. L’oublier change le sens (hair / air).', ['house', 'happy', 'hair', 'air']],
      ['Les liaisons naturelles', 'Une consonne finale s’enchaîne à la voyelle suivante : « turn it off » se dit presque « tur-ni-toff ».', ['turn it off', 'pick it up', 'an apple', 'not at all']]
    ],
    pairs: [['ship', 'sheep', '/ɪ/ bref contre /iː/ long'], ['think', 'sink', '/θ/ contre /s/'], ['hat', 'at', 'avec ou sans h'], ['full', 'fool', '/ʊ/ bref contre /uː/ long'], ['bad', 'bed', '/æ/ contre /ɛ/']],
    stress: [['photograph', ['pho', 'to', 'graph'], 0], ['photographer', ['pho', 'to', 'gra', 'pher'], 1], ['education', ['ed', 'u', 'ca', 'tion'], 2], ['development', ['de', 've', 'lop', 'ment'], 1], ['comfortable', ['com', 'for', 'ta', 'ble'], 0]],
    rhythm: [['Are you coming tonight?', 'Question fermée : la voix monte à la fin.'], ['Where do you live?', 'Question en wh- : la voix descend à la fin.'], ['I want to go to the market.', 'Accentuez want, go, market ; les mots « to » et « the » sont très brefs.']],
    themes: { 'Voyage': [['boarding pass', 'carte d’embarquement'], ['luggage', 'bagages'], ['customs', 'douane'], ['round trip', 'aller-retour'], ['delay', 'retard'], ['booking', 'réservation']], 'Études et travail': [['application', 'candidature'], ['scholarship', 'bourse d’études'], ['deadline', 'date limite'], ['résumé / CV', 'curriculum vitae'], ['interview', 'entretien'], ['salary', 'salaire']] },
    dialogues: [['À l’accueil d’un centre', [['Good morning, how can I help you?', 'Bonjour, comment puis-je vous aider ?'], ['I’d like some information about your English classes.', 'J’aimerais des renseignements sur vos cours d’anglais.'], ['Sure. Are you a beginner?', 'Bien sûr. Êtes-vous débutant ?'], ['Not really. I can read, but speaking is hard for me.', 'Pas vraiment. Je lis, mais parler m’est difficile.']]], ['Demander son chemin', [['Excuse me, where is the bus station?', 'Excusez-moi, où est la gare routière ?'], ['Go straight ahead, then turn left.', 'Allez tout droit, puis tournez à gauche.'], ['Is it far?', 'C’est loin ?'], ['No, about five minutes on foot.', 'Non, environ cinq minutes à pied.']]]],
    quiz: [['« Actually » signifie…', ['actuellement', 'en fait', 'activement'], 1, 'Faux ami : « actuellement » se dit currently.'], ['She ___ to school every day.', ['go', 'goes', 'going'], 1, 'Au présent simple, on ajoute -s / -es avec he, she, it.'], ['I have lived here ___ 2020.', ['since', 'for', 'during'], 0, 'since + point de départ ; for + durée.'], ['Quelle phrase est correcte ?', ['I am agree.', 'I agree.', 'I agreeing.'], 1, '« agree » est un verbe : pas de « be ».']]
  },
  Français: {
    code: 'fr-FR', gloss: 'English',
    words: {
      debutant: [
        ['Bonjour, comment allez-vous ?', '/bɔ̃ʒuʁ kɔmɑ̃ talevu/', 'bon-ZHOOR, ko-mahn ta-lay VOO', 'Hello, how are you?', 'Bonjour madame, comment allez-vous ?'],
        ['Merci beaucoup.', '/mɛʁsi boku/', 'mair-SEE bo-KOO', 'Thank you very much.', 'Merci beaucoup pour votre aide.'],
        ['S’il vous plaît', '/sil vu plɛ/', 'seel voo PLEH', 'Please', 'Un café, s’il vous plaît.'],
        ['Je ne comprends pas.', '/ʒə nə kɔ̃pʁɑ̃ pa/', 'zhuh nuh kohn-prahn PAH', 'I don’t understand.', 'Pardon, je ne comprends pas.'],
        ['Je voudrais…', '/ʒə vudʁɛ/', 'zhuh voo-DREH', 'I would like…', 'Je voudrais un billet.'],
        ['Combien ça coûte ?', '/kɔ̃bjɛ̃ sa kut/', 'kohn-BYAN sa KOOT', 'How much does it cost?', 'Ce livre, combien ça coûte ?']
      ],
      intermediaire: [
        ['Je souhaite prendre rendez-vous.', '/ʒə swɛt pʁɑ̃dʁ ʁɑ̃devu/', '', 'I would like to make an appointment.', 'Je souhaite prendre rendez-vous lundi.'],
        ['Pourriez-vous me préciser la date limite ?', '/puʁje vu mə pʁesize la dat limit/', '', 'Could you tell me the deadline?', 'Pourriez-vous me préciser la date limite ?'],
        ['Ça dépend.', '/sa depɑ̃/', '', 'It depends.', 'Tu viens demain ? — Ça dépend.'],
        ['J’ai l’habitude de…', '/ʒe labityd də/', '', 'I’m used to…', 'J’ai l’habitude de lire le matin.']
      ],
      avance: [
        ['Cela dit, il faut nuancer.', '/s(ə)la di il fo nyɑ̃se/', '', 'That said, we need to qualify this.', 'Cela dit, il faut nuancer.'],
        ['En ce qui concerne', '/ɑ̃ sə ki kɔ̃sɛʁn/', '', 'As far as … is concerned', 'En ce qui concerne le budget, tout est prêt.'],
        ['bienveillance', '/bjɛ̃vɛjɑ̃s/', '', 'kindness, goodwill', 'Il nous a accueillis avec bienveillance.']
      ]
    },
    sounds: [
      ['« u » /y/ et « ou » /u/', 'Pour /y/, dites « ee » puis arrondissez les lèvres. For /y/, say “ee” with rounded lips.', ['tu', 'tout', 'rue', 'roue']],
      ['Les voyelles nasales', '/ɑ̃/ (vent), /ɔ̃/ (vont), /ɛ̃/ (vin) : l’air passe par le nez, sans prononcer le « n ».', ['vent', 'vont', 'vin', 'bon']],
      ['Le « r » français /ʁ/', 'Il se forme au fond de la gorge, langue basse, et non avec la pointe de la langue.', ['rouge', 'Paris', 'merci', 'rendez-vous']],
      ['Lettres finales et liaisons', 'La consonne finale est souvent muette (petit), mais se prononce en liaison : « les amis » → /lez‿ami/.', ['petit', 'petit ami', 'les amis', 'vous avez']]
    ],
    pairs: [['tu', 'tout', '/y/ contre /u/'], ['vent', 'vont', '/ɑ̃/ contre /ɔ̃/'], ['poisson', 'poison', '/s/ contre /z/'], ['des', 'deux', '/e/ contre /ø/']],
    stress: [['université', ['u', 'ni', 'ver', 'si', 'té'], 4], ['téléphone', ['té', 'lé', 'phone'], 2], ['information', ['in', 'for', 'ma', 'tion'], 3]],
    rhythm: [['Tu viens avec nous ?', 'La voix monte à la fin pour une question.'], ['Je voudrais un café, s’il vous plaît.', 'L’accent tombe sur la dernière syllabe de chaque groupe.'], ['Demain, nous partons à Cotonou.', 'Petite montée après « Demain », descente à la fin.']],
    themes: { 'Travel': [['le billet', 'ticket'], ['la gare', 'station'], ['les bagages', 'luggage'], ['l’aller-retour', 'return trip'], ['le retard', 'delay'], ['la douane', 'customs']], 'Study and work': [['la candidature', 'application'], ['la bourse', 'scholarship'], ['l’entretien', 'interview'], ['le stage', 'internship'], ['la réunion', 'meeting'], ['le salaire', 'salary']] },
    dialogues: [['Au marché', [['Bonjour, combien coûtent les tomates ?', 'Hello, how much are the tomatoes?'], ['Cinq cents francs le tas.', 'Five hundred francs a pile.'], ['C’est un peu cher. Quatre cents ?', 'That’s a bit expensive. Four hundred?'], ['D’accord, prenez-les.', 'All right, take them.']]], ['Se présenter', [['Comment tu t’appelles ?', 'What’s your name?'], ['Je m’appelle Kofi. Je viens du Ghana.', 'My name is Kofi. I come from Ghana.'], ['Tu apprends le français depuis longtemps ?', 'Have you been learning French for long?'], ['Depuis six mois.', 'For six months.']]]],
    quiz: [['Choose the correct sentence.', ['Je suis 24 ans.', 'J’ai 24 ans.', 'J’ai étudiant.'], 1, 'Age takes “avoir” in French.'], ['Nous ___ au Bénin.', ['habite', 'habitons', 'habitez'], 1, '“nous” takes the ending -ons.'], ['___ voiture est rouge.', ['Le', 'La', 'Les'], 1, '“voiture” is feminine.'], ['« Librairie » means…', ['library', 'bookshop', 'freedom'], 1, 'A library is “une bibliothèque”.']]
  },
  Mandarin: {
    code: 'zh-CN', gloss: 'Français',
    words: {
      debutant: [
        ['你好', 'nǐ hǎo (3+3 → se dit ní hǎo)', 'ni HAO', 'Bonjour', '你好，我叫 Ama。'],
        ['谢谢', 'xièxie (4 + ton neutre)', 'sié-sié', 'Merci', '谢谢你！'],
        ['对不起', 'duìbuqǐ', 'douei-bou-tchi', 'Désolé', '对不起，我迟到了。'],
        ['多少钱？', 'duōshao qián?', 'douo-chao tchienne', 'Combien ça coûte ?', '这个多少钱？'],
        ['我不懂。', 'wǒ bù dǒng', 'wo pou dong', 'Je ne comprends pas.', '对不起，我不懂。'],
        ['再见', 'zàijiàn', 'dzaï-tchienne', 'Au revoir', '老师，再见！']
      ],
      intermediaire: [
        ['请再说一遍。', 'qǐng zài shuō yí biàn', '', 'Répétez, s’il vous plaît.', '请再说一遍，慢一点。'],
        ['我想预约。', 'wǒ xiǎng yùyuē', '', 'Je voudrais prendre rendez-vous.', '你好，我想预约。'],
        ['你做什么工作？', 'nǐ zuò shénme gōngzuò?', '', 'Quel est votre métier ?', '请问，你做什么工作？'],
        ['没问题。', 'méi wèntí', '', 'Pas de problème.', '明天见面吗？没问题。']
      ],
      avance: [
        ['据我了解', 'jù wǒ liǎojiě', '', 'D’après ce que je sais', '据我了解，申请还没结束。'],
        ['一方面……另一方面……', 'yì fāngmiàn… lìng yì fāngmiàn…', '', 'D’une part… d’autre part…', '一方面很方便，另一方面有点贵。'],
        ['入乡随俗', 'rù xiāng suí sú', '', 'À Rome, fais comme les Romains', '出国以后要入乡随俗。']
      ]
    },
    tones: [['妈', 'mā', 1], ['麻', 'má', 2], ['马', 'mǎ', 3], ['骂', 'mà', 4], ['八', 'bā', 1], ['拔', 'bá', 2], ['把', 'bǎ', 3], ['爸', 'bà', 4], ['汤', 'tāng', 1], ['糖', 'táng', 2], ['躺', 'tǎng', 3], ['烫', 'tàng', 4]],
    sounds: [
      ['Les quatre tons', '1er : haut et plat (mā). 2e : montant (má). 3e : bas, puis remonte légèrement (mǎ). 4e : descendant et net (mà). Il existe aussi un ton neutre, bref (ma).', ['妈', '麻', '马', '骂']],
      ['Changements de tons', 'Deux 3es tons qui se suivent : le premier se dit au 2e ton (nǐ hǎo → ní hǎo). 不 (bù) devient bú devant un 4e ton (bú shì).', ['你好', '很好', '不是', '不好']],
      ['zh, ch, sh / z, c, s', 'Avec zh, ch, sh la langue est recourbée vers le palais ; avec z, c, s elle reste près des dents.', ['知道', '自己', '是', '四']],
      ['j, q, x et la voyelle ü', 'j, q, x se disent le dos de la langue relevé, lèvres étirées. ü : dites « i » avec les lèvres arrondies (comme le « u » français).', ['鸡', '七', '西', '女']]
    ],
    pairs: [['四', '十', 'sì (4) / shí (10)'], ['买', '卖', 'mǎi (acheter, 3e) / mài (vendre, 4e)'], ['问', '吻', 'wèn (demander, 4e) / wěn (embrasser, 3e)'], ['汤', '糖', 'tāng (soupe, 1er) / táng (sucre, 2e)']],
    rhythm: [['你是学生吗？', 'La particule 吗 transforme la phrase en question ; les tons restent inchangés.'], ['我想喝水。', 'Deux 3es tons : 我想 se dit wó xiǎng.'], ['今天天气很好。', 'Gardez le 1er ton bien haut sur 今天天.']],
    themes: { 'Voyage': [['机场 jīchǎng', 'aéroport'], ['护照 hùzhào', 'passeport'], ['签证 qiānzhèng', 'visa'], ['行李 xíngli', 'bagages'], ['酒店 jiǔdiàn', 'hôtel'], ['地铁 dìtiě', 'métro']], 'Études et travail': [['大学 dàxué', 'université'], ['奖学金 jiǎngxuéjīn', 'bourse'], ['申请 shēnqǐng', 'candidature'], ['老师 lǎoshī', 'professeur'], ['公司 gōngsī', 'entreprise'], ['会议 huìyì', 'réunion']] },
    dialogues: [['Faire connaissance', [['你好！你叫什么名字？', 'Bonjour ! Comment t’appelles-tu ?'], ['我叫 Ama。你呢？', 'Je m’appelle Ama. Et toi ?'], ['我叫王明。你是哪国人？', 'Je m’appelle Wang Ming. De quel pays es-tu ?'], ['我是贝宁人。', 'Je suis béninoise.']]], ['Acheter une boisson', [['你要喝什么？', 'Que voulez-vous boire ?'], ['我要一杯茶。', 'Je voudrais une tasse de thé.'], ['好的，五块钱。', 'D’accord, cinq yuans.'], ['给你，谢谢。', 'Voici, merci.']]]],
    quiz: [['Quel mot signifie « cheval » ?', ['mā', 'mǎ', 'mà'], 1, '马 mǎ se prononce au 3e ton.'], ['Comment dit-on nǐ hǎo à l’oral ?', ['nǐ hǎo', 'ní hǎo', 'nì hào'], 1, 'Règle des deux 3es tons.'], ['« 我不是学生 » signifie…', ['Je suis étudiant.', 'Je ne suis pas étudiant.', 'Es-tu étudiant ?'], 1, '不是 = ne pas être.'], ['Quelle particule forme une question fermée ?', ['吗', '了', '的'], 0, '吗 (ma) se place en fin de phrase.']]
  },
  Allemand: {
    code: 'de-DE', gloss: 'Français',
    words: {
      debutant: [['Guten Tag!', '/ˌɡuːtn̩ ˈtaːk/', 'GOU-tenn tak', 'Bonjour !', 'Guten Tag, ich heiße Ama.'], ['Danke schön.', '/ˈdaŋkə ʃøːn/', 'DANK-e cheunn', 'Merci beaucoup.', 'Danke schön für Ihre Hilfe.'], ['Entschuldigung', '/ɛntˈʃʊldɪɡʊŋ/', 'ennt-CHOUL-di-goung', 'Excusez-moi', 'Entschuldigung, wo ist der Bahnhof?'], ['Ich verstehe nicht.', '/ɪç fɛɐ̯ˈʃteːə nɪçt/', 'iç fèr-CHTÉ-e niçt', 'Je ne comprends pas.', 'Tut mir leid, ich verstehe nicht.'], ['Wie viel kostet das?', '/viː ˈfiːl ˈkɔstət das/', 'vi FIL KOS-tet dass', 'Combien ça coûte ?', 'Wie viel kostet das Buch?']],
      intermediaire: [['Ich hätte gern einen Termin.', '/ɪç ˈhɛtə ɡɛʁn ˈaɪ̯nən tɛʁˈmiːn/', '', 'Je voudrais un rendez-vous.', 'Ich hätte gern einen Termin am Montag.'], ['Können Sie das wiederholen?', '/ˈkœnən ziː das viːdɐˈhoːlən/', '', 'Pouvez-vous répéter ?', 'Können Sie das bitte wiederholen?'], ['Ich freue mich darauf.', '/ɪç ˈfʁɔɪ̯ə mɪç daˈʁaʊ̯f/', '', 'J’ai hâte.', 'Bis Freitag, ich freue mich darauf.']],
      avance: [['meiner Meinung nach', '/ˈmaɪ̯nɐ ˈmaɪ̯nʊŋ naːx/', '', 'à mon avis', 'Meiner Meinung nach ist das richtig.'], ['einerseits … andererseits', '/ˈaɪ̯nɐzaɪ̯ts … ˈandəʁɐzaɪ̯ts/', '', 'd’une part… d’autre part', 'Einerseits ist es teuer, andererseits gut.']]
    },
    sounds: [['ich-Laut /ç/ et ach-Laut /x/', 'Après e, i : souffle doux à l’avant (ich). Après a, o, u : son plus guttural (Buch).', ['ich', 'nicht', 'Buch', 'Nacht']], ['Les Umlauts ä, ö, ü', 'ö : dites « é » lèvres arrondies ; ü : dites « i » lèvres arrondies.', ['schön', 'schon', 'über', 'Bruder']], ['Consonnes finales durcies', 'En fin de mot, b, d, g se prononcent p, t, k.', ['Tag', 'Hund', 'halb', 'Kind']]],
    pairs: [['schon', 'schön', 'o / ö'], ['Miete', 'Mitte', 'i long / i bref'], ['Kirche', 'Kirsche', 'ç / ʃ']],
    stress: [['Arbeit', ['Ar', 'beit'], 0], ['verstehen', ['ver', 'ste', 'hen'], 1], ['Universität', ['U', 'ni', 'ver', 'si', 'tät'], 4]],
    rhythm: [['Kommst du heute?', 'Question fermée : intonation montante.'], ['Wo wohnst du?', 'Question en W- : intonation descendante.']],
    themes: { 'Voyage': [['der Bahnhof', 'la gare'], ['die Fahrkarte', 'le billet'], ['das Gepäck', 'les bagages'], ['die Verspätung', 'le retard'], ['der Flughafen', 'l’aéroport'], ['der Reisepass', 'le passeport']], 'Études et travail': [['die Bewerbung', 'la candidature'], ['das Stipendium', 'la bourse'], ['die Ausbildung', 'la formation'], ['der Termin', 'le rendez-vous'], ['die Stelle', 'le poste'], ['das Gehalt', 'le salaire']] },
    dialogues: [['Au café', [['Guten Tag, was möchten Sie?', 'Bonjour, que désirez-vous ?'], ['Ich nehme einen Kaffee, bitte.', 'Je prends un café, s’il vous plaît.'], ['Mit Milch?', 'Avec du lait ?'], ['Nein, danke.', 'Non, merci.']]]],
    quiz: [['Heute ___ ich Deutsch.', ['lerne', 'lernen', 'lernt'], 0, 'Avec « ich », terminaison -e ; le verbe est en 2e position.'], ['___ Sprache', ['der', 'die', 'das'], 1, 'die Sprache est féminin.'], ['« bekommen » signifie…', ['devenir', 'recevoir', 'venir'], 1, 'Faux ami de l’anglais become.'], ['Ich komme ___ Benin.', ['aus', 'von', 'nach'], 0, 'L’origine s’exprime avec « aus ».']]
  },
  Espagnol: {
    code: 'es-ES', gloss: 'Français',
    words: {
      debutant: [['Buenos días', '/ˈbwenos ˈði.as/', 'BOUÉ-nos DI-ass', 'Bonjour', 'Buenos días, me llamo Ama.'], ['Muchas gracias', '/ˈmutʃas ˈɡɾaθjas/', 'MOU-tchass GRA-ssiass', 'Merci beaucoup', 'Muchas gracias por todo.'], ['Perdón', '/peɾˈðon/', 'pèr-DONE', 'Pardon', 'Perdón, ¿dónde está la estación?'], ['No entiendo.', '/no enˈtjendo/', 'no enn-TIÈNE-do', 'Je ne comprends pas.', 'Lo siento, no entiendo.'], ['¿Cuánto cuesta?', '/ˈkwanto ˈkwesta/', 'KOUANN-to KOUÈSS-ta', 'Combien ça coûte ?', '¿Cuánto cuesta este libro?']],
      intermediaire: [['Quisiera pedir una cita.', '/kiˈsjeɾa peˈðiɾ ˈuna ˈθita/', '', 'Je voudrais prendre rendez-vous.', 'Quisiera pedir una cita para el lunes.'], ['¿Puede repetir, por favor?', '/ˈpweðe repeˈtiɾ poɾ faˈβoɾ/', '', 'Pouvez-vous répéter ?', '¿Puede repetir más despacio, por favor?'], ['Tengo ganas de ir.', '/ˈteŋɡo ˈɡanas de iɾ/', '', 'J’ai envie d’y aller.', 'Es el viernes: tengo ganas de ir.']],
      avance: [['sin embargo', '/sin emˈbaɾɣo/', '', 'cependant', 'Es caro; sin embargo, vale la pena.'], ['por lo que respecta a', '/poɾ lo ke resˈpekta a/', '', 'en ce qui concerne', 'Por lo que respecta al precio, no hay cambios.']]
    },
    sounds: [['r simple et rr roulé', 'r = un seul battement de langue (pero) ; rr = plusieurs vibrations (perro).', ['pero', 'perro', 'caro', 'carro']], ['La jota /x/', 'Son raclé au fond de la gorge.', ['jamón', 'gente', 'trabajo', 'joven']], ['Cinq voyelles pures', 'a, e, i, o, u se prononcent toujours pareil, sans nasalisation : « en » = é-n.', ['en', 'un', 'pan', 'bien']]],
    pairs: [['pero', 'perro', 'r / rr'], ['caro', 'carro', 'r / rr'], ['año', 'ano', 'ñ / n']],
    stress: [['estación', ['es', 'ta', 'ción'], 2], ['teléfono', ['te', 'lé', 'fo', 'no'], 1], ['ciudad', ['ciu', 'dad'], 1]],
    rhythm: [['¿Vienes mañana?', 'Question fermée : la voix monte.'], ['¿Dónde vives?', 'Question avec mot interrogatif : la voix descend.']],
    themes: { 'Voyage': [['el billete', 'le billet'], ['la estación', 'la gare'], ['el equipaje', 'les bagages'], ['el retraso', 'le retard'], ['la aduana', 'la douane'], ['la reserva', 'la réservation']], 'Études et travail': [['la solicitud', 'la demande'], ['la beca', 'la bourse'], ['la entrevista', 'l’entretien'], ['el plazo', 'le délai'], ['la empresa', 'l’entreprise'], ['el sueldo', 'le salaire']] },
    dialogues: [['Au restaurant', [['Buenas tardes, ¿qué desea?', 'Bon après-midi, que désirez-vous ?'], ['Una sopa y agua, por favor.', 'Une soupe et de l’eau, s’il vous plaît.'], ['¿Algo más?', 'Autre chose ?'], ['No, gracias. La cuenta, por favor.', 'Non merci. L’addition, s’il vous plaît.']]]],
    quiz: [['Yo ___ de Benín.', ['soy', 'estoy', 'es'], 0, '« ser » pour l’origine.'], ['Ellos ___ en casa.', ['son', 'están', 'hay'], 1, '« estar » pour la localisation.'], ['« embarazada » signifie…', ['embarrassée', 'enceinte', 'occupée'], 1, 'Faux ami célèbre.'], ['Me ___ los libros.', ['gusta', 'gustan', 'gusto'], 1, 'Le verbe s’accorde avec « los libros ».']]
  },
  Portugais: {
    code: 'pt-BR', gloss: 'Français',
    words: {
      debutant: [['Bom dia', '/bõ ˈdʒiɐ/', 'bon DJI-a', 'Bonjour', 'Bom dia, meu nome é Ama.'], ['Muito obrigado / obrigada', '/ˈmũj̃tu obɾiˈɡadu/', 'MOUIN-tou o-bri-GA-dou', 'Merci beaucoup (homme / femme)', 'Muito obrigada pela ajuda.'], ['Com licença', '/kõ liˈsẽsɐ/', 'con li-SSEN-ssa', 'Excusez-moi', 'Com licença, onde fica o metrô?'], ['Não entendo.', '/nɐ̃w̃ ẽˈtẽdu/', 'naon enn-TEN-dou', 'Je ne comprends pas.', 'Desculpe, não entendo.'], ['Quanto custa?', '/ˈkwɐ̃tu ˈkustɐ/', 'KOUAN-tou KOUSS-ta', 'Combien ça coûte ?', 'Quanto custa este livro?']],
      intermediaire: [['Gostaria de marcar um horário.', '/ɡostaˈɾiɐ dʒi maʁˈkaʁ ũ oˈɾaɾju/', '', 'Je voudrais prendre rendez-vous.', 'Gostaria de marcar um horário na segunda.'], ['Pode repetir, por favor?', '/ˈpɔdʒi ʁepeˈtʃiʁ poʁ faˈvoʁ/', '', 'Pouvez-vous répéter ?', 'Pode repetir mais devagar?'], ['Estou com saudade.', '/isˈto kõ sawˈdadʒi/', '', 'Tu me manques / j’ai le mal du pays.', 'Estou com saudade de casa.']],
      avance: [['no entanto', '/nu ẽˈtɐ̃tu/', '', 'cependant', 'É caro; no entanto, vale a pena.'], ['no que diz respeito a', '/nu ki dʒiz ʁesˈpejtu a/', '', 'en ce qui concerne', 'No que diz respeito ao prazo, nada muda.']]
    },
    sounds: [['Les voyelles nasales ã, õ, -ão', 'L’air passe par le nez ; -ão est une diphtongue nasale.', ['pão', 'mão', 'bom', 'manhã']], ['lh et nh', 'lh ≈ « li » mouillé ; nh ≈ « gn » français.', ['filho', 'trabalho', 'vinho', 'amanhã']], ['d et t devant i (Brésil)', 'Au Brésil, « di » se dit souvent « dji » et « ti » « tchi ».', ['dia', 'tia', 'cidade', 'noite']]],
    pairs: [['avô', 'avó', 'o fermé / o ouvert'], ['pão', 'pau', 'nasal / oral'], ['caro', 'carro', 'r battu / r guttural']],
    stress: [['obrigado', ['o', 'bri', 'ga', 'do'], 2], ['café', ['ca', 'fé'], 1], ['música', ['mú', 'si', 'ca'], 0]],
    rhythm: [['Você vem amanhã?', 'Question fermée : montée puis légère descente.'], ['Onde você mora?', 'Question avec « onde » : intonation descendante.']],
    themes: { 'Voyage': [['a passagem', 'le billet'], ['a bagagem', 'les bagages'], ['o aeroporto', 'l’aéroport'], ['o atraso', 'le retard'], ['a alfândega', 'la douane'], ['a reserva', 'la réservation']], 'Études et travail': [['a inscrição', 'l’inscription'], ['a bolsa', 'la bourse'], ['a entrevista', 'l’entretien'], ['o prazo', 'le délai'], ['a empresa', 'l’entreprise'], ['o salário', 'le salaire']] },
    dialogues: [['Faire connaissance', [['Oi, tudo bem?', 'Salut, ça va ?'], ['Tudo bem, e você?', 'Ça va, et toi ?'], ['De onde você é?', 'D’où es-tu ?'], ['Sou do Benim.', 'Je viens du Bénin.']]]],
    quiz: [['Eu ___ estudante.', ['sou', 'estou', 'é'], 0, '« ser » pour l’identité.'], ['Une femme remercie en disant…', ['obrigado', 'obrigada', 'obrigados'], 1, 'L’accord se fait avec la personne qui parle.'], ['« puxe » sur une porte signifie…', ['poussez', 'tirez', 'sortie'], 1, 'puxe = tirez.'], ['Nós ___ português.', ['falamos', 'falam', 'fala'], 0, '-amos avec « nós ».']]
  },
  Italien: {
    code: 'it-IT', gloss: 'Français',
    words: {
      debutant: [['Buongiorno', '/bwonˈdʒorno/', 'bouonn-DJOR-no', 'Bonjour', 'Buongiorno, mi chiamo Ama.'], ['Grazie mille', '/ˈɡrattsje ˈmille/', 'GRAT-sié MIL-lé', 'Merci beaucoup', 'Grazie mille per l’aiuto.'], ['Mi scusi', '/mi ˈskuːzi/', 'mi SKOU-zi', 'Excusez-moi', 'Mi scusi, dov’è la stazione?'], ['Non capisco.', '/non kaˈpisko/', 'nonn ka-PISS-ko', 'Je ne comprends pas.', 'Mi dispiace, non capisco.'], ['Quanto costa?', '/ˈkwanto ˈkɔsta/', 'KOUANN-to KOSS-ta', 'Combien ça coûte ?', 'Quanto costa questo libro?']],
      intermediaire: [['Vorrei prendere un appuntamento.', '/vorˈrɛi ˈprɛndere un appuntaˈmento/', '', 'Je voudrais prendre rendez-vous.', 'Vorrei prendere un appuntamento per lunedì.'], ['Può ripetere, per favore?', '/pwɔ riˈpɛːtere per faˈvoːre/', '', 'Pouvez-vous répéter ?', 'Può ripetere più lentamente?'], ['Non vedo l’ora.', '/non ˈveːdo ˈloːra/', '', 'J’ai hâte.', 'Domani parto: non vedo l’ora.']],
      avance: [['tuttavia', '/tuttaˈviːa/', '', 'cependant', 'È caro; tuttavia, ne vale la pena.'], ['per quanto riguarda', '/per ˈkwanto riˈɡwarda/', '', 'en ce qui concerne', 'Per quanto riguarda il prezzo, nulla cambia.']]
    },
    sounds: [['Les consonnes doubles', 'On les tient plus longtemps : cela change le sens.', ['nonno', 'nono', 'palla', 'pala']], ['c et g devant e, i', '« ce, ci » = tch ; « ge, gi » = dj ; « che, chi » = ké, ki.', ['cena', 'chiave', 'gelato', 'spaghetti']], ['gli et gn', 'gli ≈ « li » mouillé ; gn = « gn » français.', ['famiglia', 'figlio', 'bagno', 'gnocchi']]],
    pairs: [['nono', 'nonno', 'neuvième / grand-père'], ['pala', 'palla', 'pelle / balle'], ['sete', 'sette', 'soif / sept']],
    stress: [['città', ['cit', 'tà'], 1], ['telefono', ['te', 'le', 'fo', 'no'], 1], ['parlare', ['par', 'la', 're'], 1]],
    rhythm: [['Vieni domani?', 'La voix monte : en italien, seule l’intonation marque la question.'], ['Dove abiti?', 'Accent sur « a » de abiti ; descente finale.']],
    themes: { 'Voyage': [['il biglietto', 'le billet'], ['il bagaglio', 'les bagages'], ['l’aeroporto', 'l’aéroport'], ['il ritardo', 'le retard'], ['la dogana', 'la douane'], ['la prenotazione', 'la réservation']], 'Études et travail': [['la domanda', 'la demande'], ['la borsa di studio', 'la bourse'], ['il colloquio', 'l’entretien'], ['la scadenza', 'l’échéance'], ['l’azienda', 'l’entreprise'], ['lo stipendio', 'le salaire']] },
    dialogues: [['Au bar', [['Buongiorno, cosa prende?', 'Bonjour, que prenez-vous ?'], ['Un caffè e un cornetto, grazie.', 'Un café et un croissant, merci.'], ['Qui o da portare via?', 'Sur place ou à emporter ?'], ['Qui, grazie.', 'Sur place, merci.']]]],
    quiz: [['Io ___ venti anni.', ['sono', 'ho', 'sto'], 1, 'L’âge s’exprime avec « avere ».'], ['___ studente', ['il', 'lo', 'la'], 1, '« lo » devant s + consonne.'], ['« la camera » signifie…', ['l’appareil photo', 'la chambre', 'la caméra'], 1, 'Faux ami.'], ['Noi ___ italiano.', ['parliamo', 'parlate', 'parlano'], 0, '-iamo avec « noi ».']]
  },
  Russe: {
    code: 'ru-RU', gloss: 'Français',
    words: {
      debutant: [['Здравствуйте', 'ZDRA-stvouï-tié (le premier « в » est muet)', '', 'Bonjour', 'Здравствуйте, меня зовут Ама.'], ['Спасибо', 'spa-SSI-ba', '', 'Merci', 'Спасибо за помощь.'], ['Извините', 'iz-vi-NI-tié', '', 'Excusez-moi', 'Извините, где метро?'], ['Я не понимаю.', 'ya nié pa-ni-MA-you', '', 'Je ne comprends pas.', 'Извините, я не понимаю.'], ['Сколько это стоит?', 'SKOL-ka È-ta STO-it', '', 'Combien ça coûte ?', 'Сколько стоит эта книга?']],
      intermediaire: [['Повторите, пожалуйста.', 'pav-ta-RI-tié, pa-JA-lou-sta', '', 'Répétez, s’il vous plaît.', 'Повторите медленнее, пожалуйста.'], ['Я хотел бы записаться.', 'ya kha-TIÈL by za-pi-SSAT-sa', '', 'Je voudrais prendre rendez-vous (homme ; femme : хотела).', 'Я хотела бы записаться на понедельник.'], ['Кем вы работаете?', 'kièm vy ra-BO-ta-yé-tié', '', 'Quel est votre métier ?', 'Скажите, кем вы работаете?']],
      avance: [['с одной стороны', 's ad-NOÏ sta-ra-NY', '', 'd’une part', 'С одной стороны, это дорого.'], ['тем не менее', 'tièm nié MIÈ-nié-yé', '', 'néanmoins', 'Тем не менее, это полезно.']]
    },
    sounds: [['La réduction du « о »', 'Hors accent, « о » se prononce proche de « a » : молоко → ma-la-KO.', ['молоко', 'хорошо', 'окно', 'Москва']], ['Consonnes dures et molles', 'Le signe ь ou les voyelles я, е, ё, ю, и « mouillent » la consonne : la langue se soulève vers le palais.', ['мат', 'мать', 'брат', 'брать']], ['Le son « ы »', 'Ni « i » ni « ou » : dites « i » en reculant la langue.', ['ты', 'мы', 'был', 'сын']]],
    pairs: [['мат', 'мать', 'т dur / т mou'], ['был', 'бил', 'ы / и'], ['брат', 'брать', 'т dur / т mou']],
    stress: [['молоко', ['мо', 'ло', 'ко'], 2], ['хорошо', ['хо', 'ро', 'шо'], 2], ['спасибо', ['спа', 'си', 'бо'], 1]],
    rhythm: [['Это ваш дом?', 'Question sans mot interrogatif : forte montée sur le mot questionné.'], ['Где вы живёте?', 'Avec « где » : intonation descendante.']],
    themes: { 'Voyage': [['билет', 'billet'], ['вокзал', 'gare'], ['багаж', 'bagages'], ['аэропорт', 'aéroport'], ['паспорт', 'passeport'], ['гостиница', 'hôtel']], 'Études et travail': [['университет', 'université'], ['стипендия', 'bourse'], ['заявка', 'candidature'], ['собеседование', 'entretien'], ['работа', 'travail'], ['зарплата', 'salaire']] },
    dialogues: [['Faire connaissance', [['Привет! Как тебя зовут?', 'Salut ! Comment t’appelles-tu ?'], ['Меня зовут Ама. А тебя?', 'Je m’appelle Ama. Et toi ?'], ['Иван. Откуда ты?', 'Ivan. D’où viens-tu ?'], ['Я из Бенина.', 'Je viens du Bénin.']]]],
    quiz: [['« Я ___ по-русски. »', ['говорю', 'говоришь', 'говорит'], 0, 'Avec « я », terminaison -ю / -у.'], ['Comment se prononce « окно » ?', ['OK-no', 'ak-NO', 'ok-NOU'], 1, 'Le o non accentué se réduit en « a ».'], ['« магазин » signifie…', ['magazine', 'magasin', 'musée'], 1, 'Le magazine se dit журнал.'], ['Quel est le féminin de « мой » ?', ['моя', 'моё', 'мои'], 0, 'моя книга.']]
  }
};
