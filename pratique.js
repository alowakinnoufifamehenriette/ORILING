/* OriLing — Pratique gratuite : prononciation, vocabulaire thématique, dialogues, quiz et passerelle vers les offres.
   Audio = voix de synthèse de l'appareil. Enregistrement = local (jamais envoyé). */
(() => {
  'use strict';
  const DATA = window.ORILING_PRACTICE || {};
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const track = (n, p) => window.OriLingAnalytics && window.OriLingAnalytics.track(n, p);
  const LEVELS = { debutant: 'Débutant', intermediaire: 'Intermédiaire', avance: 'Avancé' };
  let tab = 'mots', recorder = null;

  const status = (msg) => { const el = document.getElementById('voice-status'); if (el) el.textContent = msg; };
  const speak = (text, code, rate = 0.9) => {
    const s = window.speechSynthesis;
    if (!s || !window.SpeechSynthesisUtterance) return status('La lecture audio n’est pas disponible sur ce navigateur.');
    const base = code.split('-')[0], voices = s.getVoices();
    const voice = voices.find((v) => v.lang.replace('_', '-') === code) || voices.find((v) => v.lang.toLowerCase().startsWith(base));
    if (voices.length && !voice) return status(`Aucune voix pour cette langue (${code}) n’est installée sur votre appareil. Ajoutez-la dans les réglages de synthèse vocale, ou essayez un autre navigateur.`);
    const u = new SpeechSynthesisUtterance(text); u.lang = code; u.rate = rate; if (voice) u.voice = voice;
    u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') status('La lecture audio a échoué sur cet appareil.'); };
    status(''); s.cancel(); s.speak(u);
  };

  const stopRecording = () => { if (recorder && recorder.state === 'recording') recorder.stop(); };
  const toggleRecord = async (btn) => {
    if (recorder && recorder.state === 'recording') { const same = recorder.btn === btn; stopRecording(); if (same) return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) return status('L’enregistrement n’est pas disponible sur ce navigateur.');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [], rec = new MediaRecorder(stream);
      rec.btn = btn; recorder = rec;
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        btn.textContent = '● M’enregistrer';
        const box = btn.closest('.say-item'); if (!box) return;
        let a = box.querySelector('audio');
        if (!a) { a = document.createElement('audio'); a.controls = true; box.appendChild(a); }
        a.src = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }));
      };
      rec.start(); btn.textContent = '■ Arrêter'; status('Enregistrement en cours (reste sur votre appareil)…');
      setTimeout(() => { if (rec.state === 'recording') rec.stop(); }, 15000);
    } catch (e) { status('Micro non autorisé ou indisponible : vous pouvez tout de même écouter et répéter.'); }
  };

  const listenBtns = (text) => `<button type="button" class="btn btn-primary btn-sm say" data-say="${esc(text)}">▶ Écouter</button><button type="button" class="btn btn-outline btn-sm say" data-say="${esc(text)}" data-rate="0.55">🐢 Lentement</button>`;
  const choices = (list, cls, extra = '') => `<div class="pill-tabs">${list.map((o, i) => `<button type="button" class="tab-pill ${cls}" data-i="${i}" ${extra}>${esc(o)}</button>`).join('')}</div>`;
  const feedback = (el, good, msg) => { el.className = `feedback-box ${good ? 'ok' : 'err'}`; el.textContent = msg; };

  /* ---------- Prononciation ---------- */
  const pronunciation = (d, lang, level) => {
    const tabs = [['mots', 'Mots et expressions'], ['sons', 'Sons difficiles'], ['paires', 'Sons proches'], d.tones ? ['tons', 'Les 4 tons'] : ['accent', 'Accentuation'], ['rythme', 'Rythme et intonation']].filter((t) => t[0] !== 'accent' || d.stress);
    if (!tabs.some((t) => t[0] === tab)) tab = 'mots';
    let body = '';
    if (tab === 'mots') body = `<p class="small-muted">Écoutez, répétez à voix haute, puis enregistrez-vous pour comparer.</p><div class="say-grid">${d.words[level].map(([w, ipa, approx, tr, ex]) => `<div class="say-item soft-box"><strong class="say-word">${esc(w)}</strong><span class="say-ipa">${esc(ipa)}</span>${approx ? `<span class="small-muted">À lire comme : ${esc(approx)}</span>` : ''}<span class="small-muted">${esc(tr)}</span><div class="action-row">${listenBtns(w)}<button type="button" class="btn btn-accent btn-sm rec">● M’enregistrer</button></div><span class="say-ex">Exemple : ${esc(ex)} <button type="button" class="link-btn say" data-say="${esc(ex)}">écouter la phrase</button></span></div>`).join('')}</div>`;
    else if (tab === 'sons') body = `<div class="say-grid">${d.sounds.map(([t, e, words]) => `<div class="soft-box"><strong>${esc(t)}</strong><p>${esc(e)}</p><div class="action-row">${words.map((w) => `<button type="button" class="btn btn-outline btn-sm say" data-say="${esc(w)}">▶ ${esc(w)}</button>`).join('')}</div></div>`).join('')}</div>`;
    else if (tab === 'paires') body = `<p>Écoutez le mot mystère, puis choisissez celui que vous avez entendu.</p><div class="soft-box" id="pair-ex"></div><h4>Comparer librement</h4><ul class="clean-list">${d.pairs.map(([a, b, n]) => `<li><button type="button" class="btn btn-outline btn-sm say" data-say="${esc(a)}">▶ ${esc(a)}</button> <button type="button" class="btn btn-outline btn-sm say" data-say="${esc(b)}">▶ ${esc(b)}</button> <span class="small-muted">${esc(n)}</span></li>`).join('')}</ul>`;
    else if (tab === 'tons') body = `<p>Chaque ton change le sens. Écoutez la syllabe mystère et trouvez son ton (1 à 4).</p><div class="soft-box" id="tone-ex"></div><h4>Écouter par séries</h4><div class="action-row">${d.tones.map(([h, p]) => `<button type="button" class="btn btn-outline btn-sm say" data-say="${esc(h)}">▶ ${esc(h)} ${esc(p)}</button>`).join('')}</div>`;
    else if (tab === 'accent') body = `<p>Écoutez le mot et cliquez sur la syllabe accentuée.</p><div class="say-grid">${d.stress.map(([w, syl], i) => `<div class="soft-box stress-item" data-n="${i}"><div class="action-row"><button type="button" class="btn btn-primary btn-sm say" data-say="${esc(w)}">▶ ${esc(w)}</button></div>${choices(syl, 'stress-opt')}<div class="feedback-box hidden"></div></div>`).join('')}</div>`;
    else body = `<p>Répétez chaque phrase en imitant la mélodie.</p><div class="say-grid">${d.rhythm.map(([p, tip]) => `<div class="say-item soft-box"><strong class="say-word">${esc(p)}</strong><span class="small-muted">${esc(tip)}</span><div class="action-row">${listenBtns(p)}<button type="button" class="btn btn-accent btn-sm rec">● M’enregistrer</button></div></div>`).join('')}</div>`;
    return `<h3>Prononciation — ${esc(lang)} <span class="small-muted">(${LEVELS[level]})</span></h3><p class="small-muted">L’audio utilise la voix de synthèse de votre appareil : sa qualité varie. Les niveaux changent les « mots et expressions ».</p><div class="pill-tabs">${tabs.map(([k, l]) => `<button type="button" class="tab-pill pron-tab ${k === tab ? 'active' : ''}" data-tab="${k}">${l}</button>`).join('')}</div>${body}`;
  };

  /* Exercice « écoute et choisis » (sons proches, tons) */
  const guessGame = (box, rounds, code) => {
    if (!box) return;
    let score = 0, done = 0;
    const next = () => {
      const r = rounds();
      box.innerHTML = `<div class="action-row"><button type="button" class="btn btn-primary btn-sm g-play">▶ Écouter le mot mystère</button></div>${choices(r.options, 'g-opt')}<div class="feedback-box hidden"></div><p class="small-muted">Score : ${score} / ${done}</p>`;
      box.querySelector('.g-play').onclick = () => speak(r.say, code, 0.75);
      box.querySelectorAll('.g-opt').forEach((b) => { b.onclick = () => {
        box.querySelectorAll('.g-opt').forEach((x) => { x.disabled = true; });
        const good = Number(b.dataset.i) === r.answer; done += 1; if (good) score += 1;
        feedback(box.querySelector('.feedback-box'), good, good ? `Bravo ! C’était « ${r.reveal} ».` : `C’était « ${r.reveal} ». Réécoutez puis continuez.`);
        const n = document.createElement('button'); n.type = 'button'; n.className = 'btn btn-outline btn-sm'; n.textContent = 'Suivant →'; n.onclick = next; box.appendChild(n);
      }; });
    };
    next();
  };

  const themes = (d, lang) => `<h3>Vocabulaire thématique — ${esc(lang)}</h3>${Object.entries(d.themes).map(([t, list]) => `<h4>${esc(t)}</h4><div class="say-grid say-grid-small">${list.map(([w, tr]) => `<div class="soft-box"><button type="button" class="link-btn say" data-say="${esc(d.code === 'zh-CN' ? w.split(' ')[0] : w.split(' / ')[0])}">▶ ${esc(w)}</button><span class="small-muted">${esc(tr)}</span></div>`).join('')}</div>`).join('')}`;

  const dialogues = (d, lang) => `<h3>Dialogues et situations du quotidien — ${esc(lang)}</h3><p class="small-muted">Écoutez chaque réplique, essayez de la comprendre, puis affichez la traduction et répétez.</p>${d.dialogues.map(([title, lines]) => `<div class="soft-box dialogue"><strong>${esc(title)}</strong>${lines.map(([l, tr], i) => `<div class="dlg-line"><span class="badge badge-indigo">${i % 2 ? 'B' : 'A'}</span><div><div>${esc(l)}</div><div class="small-muted dlg-tr hidden">${esc(tr)}</div></div><button type="button" class="btn btn-outline btn-sm say" data-say="${esc(l)}">▶</button></div>`).join('')}<button type="button" class="btn btn-outline btn-sm tr-toggle">Afficher / masquer la traduction</button></div>`).join('')}`;

  const quiz = (d, lang) => `<h3>Quiz de connaissances — ${esc(lang)}</h3>${d.quiz.map(([q, opts], n) => `<div class="soft-box quiz-item" data-n="${n}"><p><strong>${n + 1}. ${esc(q)}</strong></p>${choices(opts, 'quiz-opt')}<div class="feedback-box hidden"></div></div>`).join('')}<p id="quiz-score" class="say-word" role="status"></p><button type="button" class="btn btn-outline btn-sm" id="quiz-reset">Recommencer le quiz</button>`;

  const bindSay = (ws, code) => ws.querySelectorAll('.say').forEach((b) => b.addEventListener('click', () => speak(b.dataset.say, code, Number(b.dataset.rate) || 0.9)));

  const render = (skill, lang, level, ws) => {
    const d = DATA[lang]; if (!d) return false;
    if (!['prononciation', 'themes', 'dialogues', 'quiz'].includes(skill)) return false;
    stopRecording();
    const body = skill === 'prononciation' ? pronunciation(d, lang, level) : skill === 'themes' ? themes(d, lang) : skill === 'dialogues' ? dialogues(d, lang) : quiz(d, lang);
    ws.innerHTML = `<div class="card-surface practice-card">${body}<div id="voice-status" class="feedback-status small-muted" role="status"></div></div>`;
    bindSay(ws, d.code);
    ws.querySelectorAll('.rec').forEach((b) => b.addEventListener('click', () => toggleRecord(b)));
    ws.querySelectorAll('.pron-tab').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab; render(skill, lang, level, ws); cta(skill, lang, ws); }));
    ws.querySelectorAll('.tr-toggle').forEach((b) => b.addEventListener('click', () => b.closest('.dialogue').querySelectorAll('.dlg-tr').forEach((x) => x.classList.toggle('hidden'))));
    ws.querySelectorAll('.stress-item').forEach((item) => { const [, syl, ans] = d.stress[item.dataset.n]; item.querySelectorAll('.stress-opt').forEach((b) => b.addEventListener('click', () => { const good = Number(b.dataset.i) === ans; feedback(item.querySelector('.feedback-box'), good, good ? 'Exact !' : `L’accent est sur « ${syl[ans]} ».`); })); });
    guessGame(ws.querySelector('#pair-ex'), () => { const p = d.pairs[Math.floor(Math.random() * d.pairs.length)], a = Math.round(Math.random()); return { say: p[a], options: [p[0], p[1]], answer: a, reveal: p[a] }; }, d.code);
    if (d.tones) guessGame(ws.querySelector('#tone-ex'), () => { const [h, p, t] = d.tones[Math.floor(Math.random() * d.tones.length)]; return { say: h, options: ['1er ton (plat)', '2e ton (montant)', '3e ton (bas)', '4e ton (descendant)'], answer: t - 1, reveal: `${h} ${p}` }; }, d.code);
    const answers = {};
    ws.querySelectorAll('.quiz-item').forEach((item) => { const n = item.dataset.n, [, , ans, why] = d.quiz[n]; item.querySelectorAll('.quiz-opt').forEach((b) => b.addEventListener('click', () => {
      if (n in answers) return;
      answers[n] = Number(b.dataset.i) === ans; feedback(item.querySelector('.feedback-box'), answers[n], `${answers[n] ? 'Correct.' : 'Pas tout à fait.'} ${why}`);
      if (Object.keys(answers).length === d.quiz.length) { const s = Object.values(answers).filter(Boolean).length; ws.querySelector('#quiz-score').textContent = `Votre score : ${s} / ${d.quiz.length}`; track('practice_quiz_completed', { language: lang, score: s }); }
    })); });
    ws.querySelector('#quiz-reset')?.addEventListener('click', () => { render(skill, lang, level, ws); cta(skill, lang, ws); });
    return true;
  };

  /* ---------- Passerelle discrète vers les offres réellement disponibles ---------- */
  const cta = (skill, lang, ws) => {
    ws.querySelector('.practice-cta')?.remove();
    if (skill === 'defis') return;
    const oral = skill === 'expression_orale' || skill === 'prononciation';
    const title = oral ? 'Vous souhaitez améliorer votre expression orale ?' : skill === 'grammaire' || skill === 'quiz' ? 'Besoin d’un apprentissage structuré ?' : 'Vous souhaitez aller plus loin ?';
    const kit = lang === 'Anglais' ? 'Découvrir le English Immersion Kit' : lang === 'Français' ? 'Découvrir le French Learning Guide' : '';
    const box = document.createElement('div');
    box.className = 'practice-cta card-surface decor-gradient';
    box.innerHTML = `<div><strong>${title}</strong><p class="small-muted">La pratique reste gratuite. Si vous voulez être accompagné(e), voici nos solutions.</p></div><div class="action-row">${kit ? `<button type="button" class="btn btn-accent btn-sm" data-go="coaching" data-anchor="practice-plus">${kit}</button>` : ''}<button type="button" class="btn btn-primary btn-sm" data-go="orientation">Trouver une formation adaptée</button><button type="button" class="btn btn-outline btn-sm" data-go="coaching">Voir les accompagnements</button></div>`;
    box.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { track('cta_click', { button: `practice_${b.dataset.go}`, section: 'practice', language: lang }); window.OriLingGo(b.dataset.go, b.dataset.anchor); }));
    ws.appendChild(box);
  };

  window.OriLingPractice = { render, cta, stop: () => { stopRecording(); window.speechSynthesis?.cancel(); } };
})();
