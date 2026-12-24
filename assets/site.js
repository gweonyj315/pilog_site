/* 태블릿/핸드폰 고르기와 기능 탭. 고른 기기만 이 브라우저에 적어 두고 어디에도 보내지 않아요. */
(() => {
  const H = document.documentElement, KEY = 'pilog-site-device';
  const ask = new URLSearchParams(location.search).get('d');
  let dev = 'tablet'; try { dev = localStorage.getItem(KEY) || dev; } catch (e) {}
  if (ask === 'phone' || ask === 'tablet') dev = ask;
  if (dev !== 'phone') dev = 'tablet';
  H.dataset.dev = dev;
  const $$ = s => [...document.querySelectorAll(s)];
  let names;
  function paint() {
    H.dataset.dev = dev;
    $$('.devs button').forEach(b => b.setAttribute('aria-pressed', b.value === dev));
    document.title = dev === 'phone' && H.dataset.pt ? H.dataset.pt : names;
  }
  function set(v, save) {
    if (v === dev) return; dev = v; if (save) try { localStorage.setItem(KEY, v); } catch (e) {}
    const go = () => { paint(); if (save && document.querySelector('main .v-p')) { scrollTo({ top: 0, behavior: 'instant' }); if (location.hash) history.replaceState(null, '', location.pathname); } dispatchEvent(new CustomEvent('device', { detail: v })); };
    if (save && document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches) document.startViewTransition(go); else go();
  }
  /* 주소의 #이름이 탭 안이나 다른 기기 쪽에 있으면 그쪽을 열어요 */
  function reach() {
    const id = decodeURIComponent(location.hash.slice(1)), e = id && !id.includes('/') && document.getElementById(id); if (!e) return;
    const v = e.closest('.v-t,.v-p'); if (v) set(v.classList.contains('v-p') ? 'phone' : 'tablet');
    const p = e.closest('[role=tabpanel]'); if (p) show(document.getElementById(p.getAttribute('aria-labelledby')));
    if (v || p) e.scrollIntoView();
  }
  function show(t, focus) {
    const L = t.closest('[role=tablist]');
    [...L.querySelectorAll('[role=tab]')].forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
    L.scrollTo({ left: t.offsetLeft - (L.clientWidth - t.offsetWidth) / 2, behavior: focus === undefined ? 'instant' : 'smooth' }); if (focus) t.focus({ preventScroll: true });
  }
  document.addEventListener('DOMContentLoaded', () => {
    names = document.title; paint();
    $$('.devs button').forEach(b => { b.onclick = () => set(b.value, true); });
    $$('[role=tablist]').forEach(L => {
      const T = [...L.querySelectorAll('[role=tab]')]; show(T[0]);
      T.forEach((t, i) => { t.onclick = () => show(t, false); t.onkeydown = e => { const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: T.length - 1 }[e.key]; if (k === undefined) return; e.preventDefault(); show(T[(k + T.length) % T.length], true); }; });
    });
    reach(); addEventListener('hashchange', reach);
    const n = document.querySelector('.nav'), s = () => n.classList.toggle('stuck', scrollY > 8); addEventListener('scroll', s, { passive: true }); s();
  });
})();
