/* Thème, icônes et surcouches communs aux pages web Lumen. À charger dans <head>, sans defer. */
(() => {
  const KEY = 'lumen-theme', mq = matchMedia('(prefers-color-scheme: dark)');
  const get = () => { try { return localStorage.getItem(KEY) || 'system'; } catch (e) { return 'system'; } };
  let theme = get();
  function apply() {
    const dark = theme === 'dark' || (theme === 'system' && mq.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const m = document.querySelector('meta[name=theme-color]');
    if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue('--surface').trim();
    if (window.Lumen && window.Lumen.opt.onTheme) window.Lumen.opt.onTheme();
  }
  mq.addEventListener('change', apply);
  addEventListener('DOMContentLoaded', apply);
  apply();
  const P = '12.00,2.80 14.70,9.08 21.51,9.71 16.37,14.22 17.88,20.89 12.00,17.40 6.12,20.89 7.63,14.22 2.49,9.71 9.30,9.08';
  const I = {
    back: '<path d="M20 12H4"/><path d="M11 5L4 12L11 19"/>',
    close: '<path d="M6 6L18 18"/><path d="M18 6L6 18"/>',
    undo: '<path d="M8 4L4 8L8 12"/><path d="M4 8H14"/><path d="M14 8A5.5 5.5 0 0 1 14 19"/><path d="M14 19H8"/>',
    restart: '<path d="M18.58 8.40A7.5 7.5 0 1 1 13.40 4.63"/><path d="M19.5 3.5L18.6 8.6L13.5 8.2"/>',
    hint: '<path d="M8.23 14.17A6 6 0 1 1 15.75 14.19"/><path d="M8.3 14.2L9.5 17H14.5L15.7 14.2"/><path d="M10 21H14"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.5A2.6 2.6 0 1 1 12.8 11.97"/><path d="M12.8 12L12 14"/><circle class="lm-fill" cx="12" cy="17" r="1.2"/>',
    settings: '<path d="M4 7H20"/><path d="M4 17H20"/><circle class="lm-fill" cx="9" cy="7" r="3"/><circle class="lm-fill" cx="15" cy="17" r="3"/>',
    lock: '<path d="M8 9A4 4 0 0 1 16 9"/><path d="M8 9V11"/><path d="M16 9V11"/><rect class="lm-fill" x="6" y="11" width="12" height="9"/>',
    phone: '<rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M11 17.5H13"/>',
    car: '<path d="M4 16.5V12.5L6.2 7.5H17.8L20 12.5V16.5Z"/><path d="M4.5 12.5H19.5"/><path d="M7 17V19"/><path d="M17 17V19"/>',
    taxi: '<path d="M4 17V13L6.2 8.5H17.8L20 13V17Z"/><path d="M4.5 13H19.5"/><path d="M7 17.5V19.5"/><path d="M17 17.5V19.5"/><path d="M9.5 8.5V5H14.5V8.5"/>',
    boat: '<path d="M3.5 15H20.5L17.5 20H6.5Z"/><path d="M11.5 15V4L18 11.5H11.5"/>',
    bag: '<path d="M6 20.5V11A6 6 0 0 1 18 11V20.5Z"/><path d="M9.500 5.500V4A1.500 1.500 0 0 1 11 2.500H13A1.500 1.500 0 0 1 14.500 4V5.500"/><path d="M9 20V15H15V20"/><path d="M10 10H14"/>',
    shop: '<path d="M4.5 4.5H19.5L21 9.5H3Z"/><path d="M5 9.5V20H19V9.5"/><path d="M13.5 20V14H9.5V20"/>',
    plus: '<path d="M12 5V19"/><path d="M5 12H19"/>',
    minus: '<path d="M5 12H19"/>',
    target: '<circle cx="12" cy="12" r="6.5"/><circle class="lm-fill" cx="12" cy="12" r="2"/><path d="M12 2.5V5.5M12 18.5V21.5M2.5 12H5.5M18.5 12H21.5"/>',
    tool: '<path d="M14.5 9.5L5 19"/><path d="M19.8 7.2A4.6 4.6 0 1 1 16.8 4.2L14.5 6.8L17.2 9.5Z"/>',
    pizza: '<path d="M4 6.5Q12 2.5 20 6.5L12 21Z"/><path d="M5.8 9.7Q12 6.8 18.2 9.7"/><circle class="lm-fill" cx="12" cy="13" r="1.3"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20Q5 14.5 12 14.5T19.5 20"/>',
    home: '<path d="M4 11L12 4L20 11"/><path d="M6 10V20H18V10"/><path d="M10.5 20V15H13.5V20"/>',
    map: '<path d="M12 21Q5.5 14 5.5 9.5A6.5 6.5 0 0 1 18.5 9.5Q18.5 14 12 21Z"/><circle cx="12" cy="9.5" r="2.2"/>',
    radio: '<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M7 9L16 4"/><circle cx="9" cy="14.5" r="2.2"/><path d="M14.5 13H17"/><path d="M14.5 16H17"/>',
    pause: '<path d="M9 5.5V18.5"/><path d="M15 5.5V18.5"/>',
    check: '<path d="M5 12.5L10 17.5L19 7"/>',
    coin: '<circle cx="12" cy="12" r="9"/><polygon class="lm-fill" stroke="none" points="12.00,7.40 13.18,10.38 16.37,10.58 13.90,12.62 14.70,15.72 12.00,14.00 9.30,15.72 10.10,12.62 7.63,10.58 10.82,10.38"/>',
    plane: '<path d="M12 2.5L14 9.5L21.5 14V16.500L14 14.5L13.500 18.500L16 21H8L10.500 18.500L10 14.5L2.500 16.500V14L10 9.5Z"/>',
    speed: '<path d="M5 6L11 12L5 18"/><path d="M13 6L19 12L13 18"/>',
    turn: '<path d="M6 20V11A5.500 5.500 0 0 1 17 11V18"/><path d="M13 14.5L17 18.500L21 14.5"/>',
    flare: '<path d="M12.500 2.500C13 7 18.500 9.500 18.500 14.800A6.500 6.500 0 0 1 5.500 14.800C5.500 12 7 10.300 8.300 8.800C8.700 10.800 9.500 11.500 10.500 11.700C11.800 9 11.300 5.500 12.500 2.500Z"/>',
    magnet: '<path d="M5 4V12A7 7 0 0 0 19 12V4H15V12A3 3 0 0 1 9 12V4Z"/><path d="M5 8H9"/><path d="M15 8H19"/>',
    bolt: '<path d="M13.500 2.500L5.500 13.500H11L10 21.500L18.500 10H13Z"/>',
    ring: '<ellipse cx="12" cy="12" rx="5.5" ry="9"/><path d="M2.500 12H9"/><path d="M15 12H21.500"/><path d="M18.500 9L21.500 12L18.500 15"/>',
    shield: '<path d="M12 3L19.500 5.500V11.500Q19.500 17.500 12 21Q4.500 17.500 4.500 11.500V5.500Z"/>',
    airship: '<ellipse cx="11.500" cy="10" rx="9" ry="5.500"/><path d="M9 15.300V18.500H14V15.300"/><path d="M19 7L22 4.500V15.500L19 13"/>',
    missile: '<path d="M12 2.500Q15.500 5.500 15.500 9.500V17H8.500V9.500Q8.500 5.500 12 2.500Z"/><path d="M8.500 12.500L5 16.500V19L8.500 17"/><path d="M15.500 12.500L19 16.500V19L15.500 17"/><path d="M12 19V21.500"/>',
    star: `<polygon class="lm-star-on" points="${P}"/>`,
    starOutline: `<polygon class="lm-star-off" points="${P}"/>`
  };
  const icon = (n, s = 24) => `<svg class="lm-icon" style="width:${s}px;height:${s}px" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  const SIG = {
    red: '<circle cx="16" cy="16" r="16" fill="var(--light-red)"/><circle cx="16" cy="16" r="6" fill="var(--on-light)"/>',
    yellow: '<path d="M16 2L31 29H1Z" fill="var(--light-yellow)" stroke="var(--light-yellow)" stroke-width="2" stroke-linejoin="round"/><path d="M16 14L22 24H10Z" fill="var(--on-light-yellow)"/>',
    blue: '<rect width="32" height="32" rx="7" fill="var(--light-blue)"/><rect x="11" y="11" width="10" height="10" fill="var(--on-light)"/>'
  };
  const btn = (label, kind = '', attrs = '') => `<button class="lm-btn ${kind ? 'lm-btn--' + kind : ''}" ${attrs}>${label}</button>`;
  /* Options de la page : { home2, items: [[libellé, action]], onOpen, onClose, onTheme, help: règles en HTML } */
  const opt = { items: [] };
  let box = null, closed = null;
  function close() {
    if (!box) return;
    box.remove(); box = null;
    for (const e of document.body.children) e.inert = false;
    const f = closed; closed = null; if (f) f();
  }
  /* Dialogue : buttons = [[libellé, variante, action]]. L'action ferme d'abord le dialogue. */
  function dialog({ title, body = '', top = '', buttons = [], dismiss = true, sheet = false, onClose = null }) {
    closed = null; close(); closed = onClose;
    for (const e of document.body.children) e.inert = true;
    box = document.createElement('div');
    box.className = 'sh-scrim lm-scrim' + (sheet ? ' sh-scrim--sheet' : '');
    box.innerHTML = `<div class="lm-dialog" role="dialog" aria-modal="true" aria-label="${title}">${top}<h2>${title}</h2>${body}${buttons.map(([t, k], i) => btn(t, k, `data-b="${i}"`)).join('')}</div>`;
    const me = box;
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-b]');
      if (b) { const f = buttons[b.dataset.b][2]; close(); if (f) f(); }
      else if (dismiss && e.target === me) close();
    });
    box._dismiss = dismiss;
    document.body.append(box);
    box.querySelector('.lm-dialog button')?.focus({ preventScroll: true });
    return box;
  }
  function settings() {
    if (!box && opt.onOpen) opt.onOpen();
    const b = dialog({
      title: 'Réglages', sheet: true, onClose: () => opt.onClose && opt.onClose(),
      body: window.Lumen.themePicker() + opt.items.map(([t], i) => btn(typeof t === 'function' ? t() : t, 'tonal', `data-item="${i}"`)).join(''),
      buttons: [['Fermer', '']]
    });
    b.addEventListener('click', e => {
      const t = e.target.closest('[data-theme-pick]'), i = e.target.closest('[data-item]');
      if (t) window.Lumen.setTheme(t.dataset.themePick); else if (i) opt.items[i.dataset.item][1](); else return;
      e.stopPropagation(); const o = opt.onOpen; opt.onOpen = null; settings(); opt.onOpen = o;
    });
  }
  /* Règles du jeu (opt.help). Met la partie en pause comme les réglages. */
  function help() {
    if (!box && opt.onOpen) opt.onOpen();
    dialog({ title: 'Comment jouer', body: opt.help, onClose: () => opt.onClose && opt.onClose(), buttons: [['Compris', 'filled']] });
  }
  /* Retour au menu. Pour les petits (home2), il faut deux touches. */
  let armed = 0;
  function toast(text, ms = 2500) {
    document.querySelector('.sh-toast')?.remove();
    const d = document.createElement('div');
    d.className = 'lm-banner sh-toast'; d.setAttribute('role', 'status'); d.innerHTML = `<span>${text}</span>`;
    document.body.append(d); setTimeout(() => d.remove(), ms);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-lm]'); if (!b) return;
    const a = b.dataset.lm;
    if (a === 'settings') settings();
    else if (a === 'help') help();
    else if (a === 'home') location.href = './';
    else if (a === 'home2') {
      if (Date.now() - armed < 2500) location.href = './';
      else { armed = Date.now(); toast('Touche encore la flèche pour quitter.'); }
    }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && box && box._dismiss) close(); });
  const lmBtn = (n, label, a) => `<button class="lm-ibtn" data-lm="${a}" aria-label="${label}" title="${label}">${icon(n)}</button>`;
  window.Lumen = {
    opt, btn, dialog, settings, close, toast,
    get busy() { return !!box; },
    signal: (c, s = 24) => `<svg class="sig" style="width:${s}px;height:${s}px" viewBox="0 0 32 32" aria-hidden="true">${SIG[c]}</svg>`,
    color: n => getComputedStyle(document.documentElement).getPropertyValue('--' + n).trim(),
    /* Barre : left = 'home' (Tous les jeux), 'home2' (deux touches) ou du HTML ; right = HTML avant Réglages.
       Le bouton d'aide apparaît si opt.help est rempli avant l'appel, sauf en partie pour les petits (home2). */
    bar: (title, left = 'home', right = '') => `<header class="lm-topbar">${left.startsWith('home') ? lmBtn('back', left === 'home2' ? 'Tous les jeux, touche deux fois' : 'Tous les jeux', left) : left}<h1>${title}</h1>${right}${opt.help && left !== 'home2' ? lmBtn('help', 'Comment jouer', 'help') : ''}${lmBtn('settings', 'Réglages', 'settings')}</header>`,
    home: ({ art, name, text, buttons, extra = '' }) => `<div class="sh-screen">${window.Lumen.bar('')}<main class="sh-home"><div class="sh-logo">${art}</div><h2 class="display">${name}</h2><p class="body-large sh-soft">${text}</p><div class="sh-stack">${buttons}${btn('Tous les jeux', '48', 'data-lm="home"')}</div>${extra}</main></div>`,
    reduced: matchMedia('(prefers-reduced-motion:reduce)').matches,
    icon,
    stars: (n, s) => `<span class="lm-stars" role="img" aria-label="${n} étoile${n > 1 ? 's' : ''} sur 3">${[1, 2, 3].map(i => icon(i <= n ? 'star' : 'starOutline', s)).join('')}</span>`,
    iconButton: (n, label, act, cls = '') => `<button class="lm-ibtn ${cls}" data-act="${act}" aria-label="${label}" title="${label}">${icon(n)}</button>`,
    get theme() { return theme; },
    setTheme(t) { theme = t; try { localStorage.setItem(KEY, t); } catch (e) {} apply(); },
    themePicker: () => `<div class="body-small sh-soft">Thème</div><div class="sh-seg">${[['system', 'Système'], ['light', 'Clair'], ['dark', 'Sombre']].map(([k, n]) => `<button class="lm-btn lm-btn--48 lm-btn--${theme === k ? 'filled' : 'outlined'}" data-theme-pick="${k}" aria-pressed="${theme === k}">${n}</button>`).join('')}</div>`
  };
})();
