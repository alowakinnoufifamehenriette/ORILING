/* ==========================================================================
   OriLing — Mesure d'audience (Google Analytics 4) avec consentement
   --------------------------------------------------------------------------
   • Aucun traceur n'est chargé tant que :
       1) un identifiant GA4 valide (G-XXXXXXXXXX) est renseigné dans config.js ;
       2) le visiteur a cliqué sur « Accepter » dans le bandeau.
   • Si l'identifiant est vide, ce module ne fait rien (pas de bandeau).
   • Aucune donnée personnelle n'est envoyée : seuls des libellés techniques
     (nom de page, bouton, offre, structure, réseau) sont transmis. Jamais de
     nom, e-mail, téléphone ni contenu de formulaire.
   • Les statistiques sont consultées dans l'interface privée de Google
     Analytics (compte Google de la propriétaire) : il n'existe aucune page
     d'administration dans le site, donc rien à pirater ni à protéger ici.
   ========================================================================== */
(() => {
  'use strict';

  const CFG = window.ORILING_CONFIG || {};
  const ID = String(CFG.GA4_MEASUREMENT_ID || '').trim();
  const VALID_ID = /^G-[A-Z0-9]{6,}$/.test(ID);
  const KEY = 'oriling_consent_analytics'; // 'granted' | 'denied'

  let loaded = false;

  const readConsent = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const writeConsent = (v) => { try { localStorage.setItem(KEY, v); } catch (e) { /* stockage indisponible */ } };

  const snake = (s) => s.replace(/[A-Z]/g, (m) => `_${m.toLowerCase()}`);

  const loadGA = () => {
    if (loaded || !VALID_ID) return;
    loaded = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    // page_view envoyé manuellement (site à vues multiples sur une seule page)
    window.gtag('config', ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
    document.head.appendChild(s);
    if (pending) { pageView(pending.route, pending.title); pending = null; }
  };

  const deleteGaCookies = () => {
    const host = location.hostname;
    const domains = [host, '.' + host, host.split('.').slice(-2).join('.') ? '.' + host.split('.').slice(-2).join('.') : host];
    document.cookie.split(';').forEach((c) => {
      const name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0 || name === '_gid') {
        domains.forEach((d) => { document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`; });
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
      }
    });
  };

  let pending = null;

  const pageView = (route, title) => {
    if (!VALID_ID) return;
    if (!loaded || typeof window.gtag !== 'function') { pending = { route, title }; return; }
    window.gtag('event', 'page_view', {
      page_title: title,
      page_path: '/' + route,
      page_location: location.origin + location.pathname + location.search + '#' + route
    });
  };

  const track = (name, params) => {
    if (!VALID_ID || !loaded || typeof window.gtag !== 'function' || readConsent() !== 'granted') return;
    const clean = {};
    Object.keys(params || {}).forEach((k) => {
      const v = params[k];
      if (v !== undefined && v !== null && v !== '') clean[k] = typeof v === 'string' ? v.slice(0, 100) : v;
    });
    window.gtag('event', name, Object.assign(clean, { transport_type: 'beacon' }));
  };

  /* ---------- Bandeau de consentement ---------- */
  const banner = () => document.getElementById('consent-banner');
  const showBanner = () => { const b = banner(); if (b) b.classList.remove('hidden'); };
  const hideBanner = () => { const b = banner(); if (b) b.classList.add('hidden'); };

  const accept = () => {
    writeConsent('granted');
    hideBanner();
    loadGA();
  };
  const refuse = () => {
    writeConsent('denied');
    hideBanner();
    if (VALID_ID) window['ga-disable-' + ID] = true;
    deleteGaCookies();
  };

  /* ---------- Suivi des clics déclaratif (data-track) ----------
     Exemple : <a data-track="chariow_click" data-t-product="english_immersion_kit">
     → événement GA4 « chariow_click » avec le paramètre product. */
  document.addEventListener('click', (e) => {
    const el = e.target.closest && e.target.closest('[data-track]');
    if (!el) return;
    const params = {};
    Object.keys(el.dataset).forEach((k) => {
      if (k.length > 1 && k[0] === 't' && k[1] === k[1].toUpperCase()) params[snake(k[1].toLowerCase() + k.slice(2))] = el.dataset[k];
    });
    track(el.dataset.track, params);
  }, true);

  /* Lecture des vidéos (une seule fois par vidéo et par visite) */
  document.addEventListener('play', (e) => {
    const v = e.target;
    if (!v || v.tagName !== 'VIDEO' || v.dataset.played) return;
    v.dataset.played = '1';
    track('video_play', { video_name: v.dataset.video || 'video' });
  }, true);

  document.addEventListener('DOMContentLoaded', () => {
    const more = document.getElementById('consent-more');
    const settings = document.getElementById('open-cookie-settings');
    if (VALID_ID) {
      document.getElementById('consent-accept')?.addEventListener('click', accept);
      document.getElementById('consent-refuse')?.addEventListener('click', refuse);
      more?.addEventListener('click', () => document.getElementById('open-legal-modal')?.click());
      settings?.classList.remove('hidden');
      settings?.addEventListener('click', showBanner);
      const c = readConsent();
      if (c === 'granted') loadGA();
      else if (c === 'denied') window['ga-disable-' + ID] = true;
      else showBanner();
    }
  });

  window.OriLingAnalytics = {
    enabled: VALID_ID,
    pageView,
    track,
    hasConsent: () => readConsent() === 'granted'
  };
})();
