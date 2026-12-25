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
  }
  mq.addEventListener('change', apply);
  addEventListener('DOMContentLoaded', apply);
  apply();
  const P = '12.00,2.80 14.70,9.08 21.51,9.71 16.37,14.22 17.88,20.89 12.00,17.40 6.12,20.89 7.63,14.22 2.49,9.71 9.30,9.08';
  const I = {
    back: '<path d="M20 12H4"/><path d="M11 5L4 12L11 19"/>',
    undo: '<path d="M8 4L4 8L8 12"/><path d="M4 8H14"/><path d="M14 8A5.5 5.5 0 0 1 14 19"/><path d="M14 19H8"/>',
    restart: '<path d="M18.58 8.40A7.5 7.5 0 1 1 13.40 4.63"/><path d="M19.5 3.5L18.6 8.6L13.5 8.2"/>',
    hint: '<path d="M8.23 14.17A6 6 0 1 1 15.75 14.19"/><path d="M8.3 14.2L9.5 17H14.5L15.7 14.2"/><path d="M10 21H14"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.5A2.6 2.6 0 1 1 12.8 11.97"/><path d="M12.8 12L12 14"/><circle class="lm-fill" cx="12" cy="17" r="1.2"/>',
    settings: '<path d="M4 7H20"/><path d="M4 17H20"/><circle class="lm-fill" cx="9" cy="7" r="3"/><circle class="lm-fill" cx="15" cy="17" r="3"/>',
    lock: '<path d="M8 9A4 4 0 0 1 16 9"/><path d="M8 9V11"/><path d="M16 9V11"/><rect class="lm-fill" x="6" y="11" width="12" height="9"/>',
    star: `<polygon class="lm-star-on" points="${P}"/>`,
    starOutline: `<polygon class="lm-star-off" points="${P}"/>`
  };
  const icon = (n, s = 24) => `<svg class="lm-icon" style="width:${s}px;height:${s}px" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  window.Lumen = {
    icon,
    stars: (n, s) => `<span class="lm-stars" role="img" aria-label="${n} étoile${n > 1 ? 's' : ''} sur 3">${[1, 2, 3].map(i => icon(i <= n ? 'star' : 'starOutline', s)).join('')}</span>`,
    iconButton: (n, label, act, cls = '') => `<button class="lm-ibtn ${cls}" data-act="${act}" aria-label="${label}" title="${label}">${icon(n)}</button>`,
    get theme() { return theme; },
    setTheme(t) { theme = t; try { localStorage.setItem(KEY, t); } catch (e) {} apply(); },
    themePicker: () => `<div class="body-small sh-soft">Thème</div><div class="sh-seg">${[['system', 'Système'], ['light', 'Clair'], ['dark', 'Sombre']].map(([k, n]) => `<button class="lm-btn lm-btn--48 lm-btn--${theme === k ? 'filled' : 'outlined'}" data-theme-pick="${k}" aria-pressed="${theme === k}">${n}</button>`).join('')}</div>`
  };
})();
