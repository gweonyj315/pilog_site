/* 휴대폰 체험판. 휴대폰 앱의 홈·시간표·캘린더·과제·성적 화면을 소개용으로 새로 쓴 예시예요.
   적은 내용은 메모리에만 있고 저장하거나 보내지 않아요. 날짜는 2026년 11월 10일(화) 9시 32분으로 고정이에요. */
(() => {
const root = document.getElementById('papp'); if (!root) return;
const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const calm = matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- 그림 ---------- */
const P = {
  home: 'M4 11l8-7 8 7M6 10v9h12v-9', week: 'M7 4h10a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3zM4 10h16M10 4v16',
  cal: 'M7 5h10a3 3 0 013 3v9a3 3 0 01-3 3H7a3 3 0 01-3-3V8a3 3 0 013-3zM4 10h16M9 3v4M15 3v4', task: 'M8 4h8a4 4 0 014 4v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8a4 4 0 014-4zM8.5 12.2l2.4 2.4 4.6-5',
  gpa: 'M5 19v-8M10 19V6M15 19v-5M20 19V9', plus: 'M12 5v14M5 12h14', x: 'M6 6l12 12M18 6L6 18', back: 'M15 6l-6 6 6 6', next: 'M9 6l6 6-6 6', down: 'M6 9l6 6 6-6', ok: 'M5 12.5l4.5 4.5L19 7.5',
  clock: 'M12 4a8 8 0 110 16 8 8 0 010-16zM12 8v4.5l3 1.8', pin: 'M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11zM12 7.6a2.4 2.4 0 110 4.8 2.4 2.4 0 010-4.8z', mic: 'M12 3.5a3 3 0 013 3v5a3 3 0 01-6 0v-5a3 3 0 013-3zM6 11a6 6 0 0012 0M12 17v3.5'
};
const ic = (k, c = '') => `<svg class="p-ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k]}"/></svg>`;

/* ---------- 날짜와 시각 ---------- */
const TODAY = '2026-11-10', NOW = 9 * 60 + 32, W1 = '2026-08-31', WEEKS = 15;
const DN = ['일', '월', '화', '수', '목', '금', '토'], WD = ['월', '화', '수', '목', '금'];
const two = n => String(n).padStart(2, '0');
const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const iso = d => d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
const plus = (s, n) => { const d = day(s); d.setDate(d.getDate() + n); return iso(d); };
const gap = (a, b) => Math.round((day(b) - day(a)) / 864e5);
const short = s => { const d = day(s); return `${d.getMonth() + 1}/${d.getDate()}(${DN[d.getDay()]})`; };
const long = s => { const d = day(s); return `${d.getMonth() + 1}월 ${d.getDate()}일 (${DN[d.getDay()]})`; };
const clock = m => two(Math.floor(m / 60)) + ':' + two(m % 60), clock1 = m => Math.floor(m / 60) + ':' + two(m % 60);
const mins = t => { const m = /^(\d+):(\d+)/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; };
const ap = t => { const m = mins(t), h = Math.floor(m / 60); return (h < 12 ? '오전 ' : '오후 ') + (h % 12 || 12) + ':' + two(m % 60); };
const wkOf = s => Math.floor(gap(W1, s) / 7) + 1;
const REST = { '2026-09-24': '추석 연휴', '2026-09-25': '추석', '2026-09-26': '추석 연휴', '2026-10-03': '개천절', '2026-10-05': '대체공휴일', '2026-10-09': '한글날', '2026-12-25': '성탄절', '2027-01-01': '새해 첫날' };

/* ---------- 색 ---------- */
let dark = false;
const mix = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * k + parseInt(b.slice(i, i + 2), 16) * (1 - k)).toString(16).padStart(2, '0')).join('');
const pale = c => dark ? mix(c, '#1f232a', .3) : mix(c, '#ffffff', .16), text = c => dark ? mix(c, '#e7e9ee', .5) : mix(c, '#1d1f24', .55);

/* ---------- 예시 학기 ---------- */
const course = (id, n, c, r, cr, k, t, files) => ({ id, n, c, r, cr, k, t, files, g: '', pg: {}, ex: [], rec: [] });
const NOWC = [
  course('os', '운영체제', '#43a99f', '공학관 201', 3, '전공', [[0 + 1, 540, 615], [3, 540, 615]], [['1장 운영체제 소개', 26], ['3장 프로세스', 30], ['4장 스레드', 18], ['5장 CPU 스케줄링', 24]]),
  course('pr', '확률과 통계', '#a77fd6', '자연관 105', 3, '전공', [[0, 630, 705], [2, 630, 705]], [['조건부 확률', 32], ['확률 변수', 40]]),
  course('et', '현대사회와 윤리', '#e06c6c', '인문관 102', 2, '교양', [[1, 780, 900]], [['윤리 이론', 44]]),
  course('di', '이산구조', '#5b93d6', '공학관 405', 3, '전공', [[0, 900, 975], [2, 900, 975]], [['그래프', 36]]),
  course('ds', '자료구조', '#ec9a4f', '공학관 301', 3, '전공', [[3, 780, 855], [4, 780, 855]], [['트리', 38], ['힙', 26]]),
  course('en', '영어 회화', '#7fb069', '인문관 304', 2, '교양', [[4, 630, 705]], [])
];
const TERMS = [{ id: 'b', n: '2026년 2학기', s: '9/1', cs: NOWC }, { id: 'a', n: '2026년 1학기', s: '3/2', cs: [Object.assign(course('o1', '미적분', '#5b93d6', '', 3, '전공', [], []), { g: 'A0' }), Object.assign(course('o2', '글쓰기', '#7fb069', '', 3, '교양', [], []), { g: 'B+' }), Object.assign(course('o3', '프로그래밍 기초', '#ec9a4f', '', 3, '전공', [], []), { g: 'A+' })] }];
let term = TERMS[0];
const C = id => TERMS.flatMap(t => t.cs).find(c => c.id === id);
const [os, pr, et, di, ds, en] = NOWC;
/* 수업 회차: 15주 × 시간표, 보강은 따로 더해요 */
function lessons(c) {
  const L = [];
  if (term.id === 'b') for (let w = 0; w < WEEKS; w++) for (const [d, s, e] of c.t) { const date = plus(W1, w * 7 + d), k = date + '@' + s; L.push({ k, date, s, e, w: w + 1, r: c.pg[k] || null }); }
  for (const x of c.ex) L.push({ k: x.k, date: x.date, s: x.s, e: x.e, w: wkOf(x.date), r: x, x });
  return L.sort((a, b) => a.date.localeCompare(b.date) || a.s - b.s);
}
const wrote = r => !!(r && !r.off && (r.done || r.memo || (r.m && r.m.length)));
/* 지난 수업에 예시 기록을 채워요 */
{
  const A = [[0, 1, 6], [0, 7, 18], [0, 19, 26], [0, 24, 26], [1, 1, 8], [1, 9, 15], [1, 16, 22], [1, 23, 30], [2, 1, 5], [2, 6, 9], [2, 10, 12], [2, 12, 13], 'off', [2, 13, 15], [1, 1, 30], '중간고사', [2, 14, 16], [3, 1, 4], [3, 5, 9], [3, 10, 14]];
  lessons(os).forEach((l, i) => { const a = A[i]; if (!a) return; os.pg[l.k] = a === 'off' ? { off: 1 } : typeof a === 'string' ? { memo: a } : { m: [{ f: os.files[a[0]][0], a: a[1], b: a[2] }] }; if (i === 13) os.pg[l.k].abs = 1; if (i === 19) os.pg[l.k].memo = '라운드 로빈 예제는 시험에 나온다고 하심'; });
  os.ex.push({ k: 'x1', date: '2026-10-30', s: 780, e: 855, kind: '보강', m: [{ f: os.files[3][0], a: 3, b: 4 }], memo: '' });
  os.rec = [['r1', '라운드 로빈', '2026-11-05', '09:02', '1:11:50'], ['r2', '스케줄링 기준', '2026-11-03', '09:01', '1:13:08'], ['r3', '동기화 예제', '2026-10-27', '09:01', '1:10:01']];
  const fill = (c, skip) => { const L = lessons(c).filter(l => l.date < TODAY); let f = 0, p = 1; L.slice(0, L.length - skip).forEach(l => { const [n, max] = c.files[f] || []; if (!n) { c.pg[l.k] = { done: 1 }; return; } const b = Math.min(max, p + 2); c.pg[l.k] = { m: [{ f: n, a: p, b }] }; p = b + 1; if (p > max) { f++; p = 1; } }); };
  fill(pr, 2); fill(et, 0); fill(di, 0); fill(ds, 1); fill(en, 0);
}
let uid = 0;
const job = (c, t, date, time, k, end = '', loc = '', done = false) => ({ id: 'j' + ++uid, c, t, date, time, k, end, loc, done, memo: '', rem: k === 'ev' ? [] : ['eve', 'morn'] });
let JOBS = [job('di', '과제 3 제출', '2026-11-11', '23:59', 'hw'), job('pr', '퀴즈 2', '2026-11-16', '10:30', 'exam', '11:00'), job('os', '프로젝트 보고서', '2026-11-20', '18:00', 'hw'), job('', '팀 회의', TODAY, '18:00', 'ev', '19:00', '학생회관'), job('ds', '실습 과제 5', '2026-11-13', '23:59', 'hw'), job('et', '토론 준비', '2026-11-17', '13:00', 'hw'), job('', '동아리 공연', '2026-11-27', '19:00', 'ev', '21:00', '대강당'), job('en', '발표', '2026-11-06', '10:30', 'exam', '11:00', '', true), job('ds', '실습 과제 4', '2026-11-04', '23:59', 'hw', '', '', true), job('', '스터디', '2026-11-18', '17:00', 'ev', '19:00', '도서관'), job('', '스터디', '2026-11-25', '17:00', 'ev', '19:00', '도서관'), job('os', '기말고사', '2026-12-15', '09:00', 'exam', '10:15', '공학관 201')];
const KIND = { hw: ['과제', '#3567d6'], exam: ['시험', '#e0464b'], todo: ['할 일', '#2e9e8f'], ev: ['일정', '#8a5cd6'] };
const jc = j => (C(j.c) || { c: KIND[j.k][1] }).c, jn = j => (C(j.c) || { n: KIND[j.k][0] }).n;
const byDue = (a, b) => (a.date + (a.time || '99')).localeCompare(b.date + (b.time || '99'));
const spans = j => j.to && j.to > j.date, on = (j, d) => j.date === d || (spans(j) && j.date < d && d <= j.to);
const jobsOn = d => JOBS.filter(j => on(j, d)).sort((a, b) => a.done - b.done || byDue(a, b));
const due = j => { if (j.done) return ['끝', '']; const n = gap(TODAY, j.date); return n < 0 ? ['지남', 'late'] : [n ? 'D-' + n : 'D-day', n < 2 ? 'hot' : '']; };
const when = j => spans(j) ? `${short(j.date)} – ${short(j.to)}` : short(j.date) + (j.time ? ' ' + (j.end ? j.time + '–' + j.end : j.time + (j.k === 'hw' ? '까지' : '')) : '');

/* ---------- 틀 ---------- */
let tab = 'home', way = 0, wkView = 'grid', jobView = 0, gpaView = 'all', ddId = '', pet = 'cat';
const cal = { y: 2026, m: 10, sel: TODAY, p: 0, view: 'month' };
const TABS = [['home', 'home', '홈'], ['week', 'week', '시간표'], ['cal', 'cal', '캘린더'], ['task', 'task', '과제'], ['gpa', 'gpa', '성적']];
root.innerHTML = `<div class="p-main"></div><button type="button" class="p-wk" aria-expanded="false" aria-label="11주차 11월 10일 화요일"><b>11주차</b><span class="p-wd"><span>11월 10일</span></span><i>(화)</i></button>
<nav class="p-tabs" aria-label="휴대폰 앱 메뉴"><span class="p-tb" aria-hidden="true"></span>${TABS.map(([k, i, n]) => `<button type="button" data-a="tab" data-v="${k}">${ic(i)}${n}</button>`).join('')}</nav>
<button type="button" class="p-pet" data-a="pet" aria-label="고양이: 메뉴 추천"></button><div class="p-l1"></div><div class="p-l2"></div><div class="p-l3"></div><div class="p-out" aria-hidden="true"></div><p class="p-toast" role="status"></p>`;
const main = $('.p-main'), L1 = $('.p-l1'), L2 = $('.p-l2'), L3 = $('.p-l3');
const did = k => document.querySelectorAll('[data-pdo="' + k + '"]').forEach(a => { a.classList.add('ok'); a.querySelector('.st').textContent = ', 해 봤어요'; });
const toast = t => { const e = $('.p-toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2400); };
const sig = e => e && root.contains(e) && e.dataset && e.dataset.a ? Object.entries(e.dataset).filter(([k]) => k !== 'arm').map(([k, v]) => `[data-${k}="${CSS.escape(v)}"]`).join('') : null;
const hold = fn => { const s = sig(document.activeElement); fn(); if (s && !root.contains(document.activeElement)) { const e = $(s); if (e) e.focus({ preventScroll: true }); } };
const avatar = (s = '') => `<button type="button" class="p-av ${s}" data-a="me" aria-label="계정">하</button>`;
const add = n => `<button type="button" class="p-fab" data-a="new" aria-label="${n}">${ic('plus')}</button>`;
const seg = (act, L, cur, name, cls = '') => `<div class="p-seg ${cls}" role="group" aria-label="${name}" style="--n:${L.length};--i:${Math.max(0, L.findIndex(x => x[0] === cur))}">${L.map(([v, n]) => `<button type="button" data-a="${act}" data-v="${v}" aria-pressed="${v === cur}">${n}</button>`).join('')}</div>`;
const pick = (act, attr, label, ph, name) => `<button type="button" class="p-in p-sel${label ? '' : ' np'}" data-a="${act}" ${attr} aria-label="${esc(name + ': ' + (label || ph))}"><span>${esc(label || ph)}</span>${ic('down')}</button>`;

function draw() {
  const s = $('.p-scr'), top = s && draw.was === tab ? s.scrollTop : 0;
  hold(() => { main.innerHTML = { home, week, cal: calendar, task, gpa }[tab](); });
  if (way) { main.classList.remove('r', 'l'); void main.offsetWidth; main.classList.add(way > 0 ? 'r' : 'l'); way = 0; }
  draw.was = tab; if ($('.p-scr')) $('.p-scr').scrollTop = top;
  const i = TABS.findIndex(t => t[0] === tab);
  $('.p-tabs').style.setProperty('--i', i);
  $$('.p-tabs button').forEach((b, k) => k === i ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if (tab === 'home') { const f = $('.p-flow.sc'), n = f && f.querySelector('.n0'); if (n) f.scrollTop = n.offsetTop; }
  if (tab === 'cal') calUp();
}
function open(v) { const a = TABS.findIndex(t => t[0] === tab), b = TABS.findIndex(t => t[0] === v); way = Math.sign(b - a); tab = v; for (const l of [L3, L2, L1]) shut(l, true); draw(); $('.p-scr') && ($('.p-scr').scrollTop = 0); }

/* 아래에서 올라오는 창(sheet)과 옆에서 들어오는 화면(page) */
const back = new Map();
const under = () => { const top = [L3, L2, L1].find(l => l.firstChild); [main, $('.p-tabs'), $('.p-wk'), $('.p-pet'), L1, L2, L3].forEach(e => { e.inert = !!top && e !== top; }); };
function put(l, html, name, cls = '') {
  const old = l.querySelector('.p-sheet,.p-page'), top = old && !cls.includes('page') ? old.scrollTop : 0, s = sig(document.activeElement);
  if (!old) back.set(l, s);
  l.innerHTML = cls === 'page' ? `<div class="p-page" role="dialog" aria-modal="true" aria-label="${esc(name)}" tabindex="-1">${html}</div>`
    : `<div class="p-dim" data-a="shut"></div><div class="p-sheet" role="dialog" aria-modal="true" aria-label="${esc(name)}" tabindex="-1"><div class="p-grip" aria-hidden="true"></div><div class="p-bh"><h3>${esc(name)}</h3><button type="button" class="p-x" data-a="shut" aria-label="닫기">${ic('x')}</button></div>${html}</div>`;
  const w = l.lastElementChild; if (old) { l.classList.add('still'); w.scrollTop = top; } else l.classList.remove('still');
  under(); const f = old && s && l.querySelector(s); (f || w).focus({ preventScroll: true }); return w;
}
function shut(l, quick) {
  if (!l.firstChild) return; const kids = [...l.children]; l.classList.remove('still');
  if (quick || calm.matches) l.replaceChildren(); else { const o = $('.p-out'); kids.forEach(k => { k.removeAttribute('role'); k.classList.add('go'); o.append(k); }); setTimeout(() => kids.forEach(k => k.remove()), 300); l.replaceChildren(); }
  under(); const s = back.get(l), e = s && $(s); if (e && !quick) e.focus({ preventScroll: true });
}
const closeAll = () => { for (const l of [L3, L2, L1]) shut(l); draw(); };
/* 목록에서 고르기 */
let picked = null;
function choose(name, L, cur, fn, grid) {
  picked = fn;
  put(L3, `<div class="${grid ? 'p-nums' : 'p-list'}">${L.map(o => `<button type="button" data-a="got" data-v="${esc(o.v)}" aria-pressed="${String(o.v) === String(cur)}">${o.c ? `<i style="background:${o.c}"></i>` : ''}<span><b>${esc(o.n)}</b>${o.s ? `<small>${esc(o.s)}</small>` : ''}</span>${grid ? '' : String(o.v) === String(cur) ? ic('ok') : ''}</button>`).join('')}</div>`, name);
  const c = L3.querySelector('[aria-pressed=true]'), w = L3.querySelector('.p-sheet'); if (c) w.scrollTop = c.offsetTop - w.clientHeight / 2;
}

/* ---------- 홈 ---------- */
const classesOn = d => { const wd = (day(d).getDay() + 6) % 7; return NOWC.flatMap(c => c.t.filter(t => t[0] === wd).map(t => ({ c, col: c.c, n: c.n, at: c.r, s: t[1], e: t[2] }))); };
/* 이번 수업을 어디부터 하면 되는지: 지난번에 적은 마지막 쪽 다음 */
function from(c, before) {
  const L = lessons(c).filter(l => l.date + clock(l.s) < before && l.r && !l.r.off && wrote(l.r)), r = L.length && L[L.length - 1].r;
  if (!r) return ''; const m = r.m && r.m[r.m.length - 1];
  return m ? m.f + ' p.' + ((m.b || m.a) + 1) + '부터' : r.memo ? '지난 시간 · ' + r.memo.slice(0, 40) : '';
}
function home() {
  const L = [...classesOn(TODAY), ...jobsOn(TODAY).filter(j => j.k === 'ev' || j.k === 'exam').map(j => ({ j, col: jc(j), n: j.t || '(제목 없음)', at: j.loc || jn(j), s: j.time ? mins(j.time) : -1, e: j.time ? mins(j.end) || mins(j.time) + 60 : 1440 }))].sort((a, b) => a.s - b.s);
  const nowC = L.find(x => x.c && x.s <= NOW && NOW < x.e), nx = L.find(x => x.s > NOW), f = from(nowC.c, TODAY + clock(nowC.s));
  const soon = JOBS.filter(j => !j.done && j.date > TODAY).sort(byDue), dd = soon.find(j => j.id === ddId) || soon[0];
  const at = m => Math.max(0, Math.min(100, (m - 480) / 7.2)).toFixed(1) + '%', past = L.filter(x => x.e <= NOW).length;
  const todo = JOBS.filter(j => j.k !== 'ev' && (!j.done || kept.has(j.id)) && j.date >= plus(TODAY, -14)).sort(byDue).slice(0, 6);
  return `<div class="p-scr"><header class="p-hd"><h3>홈</h3>${avatar()}</header>
<div class="p-tiles"><button type="button" class="p-now" data-a="course" data-id="${nowC.c.id}" style="--b:${pale(nowC.col)};--f:${text(nowC.col)};--c:${nowC.col}"><span class="p-r"><small>수업 중</small><small>${nowC.e - NOW}분 남음</small></span><b>${nowC.n}</b><small class="p-at">${nowC.at} · ${clock(nowC.s)}–${clock(nowC.e)}</small>${f ? `<small class="p-fr">진도 · ${esc(f)}</small>` : ''}<span class="p-sp"></span><span class="p-pb"><i style="width:${Math.round((NOW - nowC.s) / (nowC.e - nowC.s) * 100)}%"></i></span><small class="p-nx">${nx ? '다음 · ' + clock(nx.s) + ' ' + esc(nx.n) : '오늘은 이게 마지막이에요'}</small></button>
<div class="p-dd"><small>기말고사 주간까지</small><b>D-27</b><small>12/7(월) · 15주차</small></div>
${dd ? `<button type="button" class="p-dd ev" data-a="dd" aria-label="${esc('D-day 일정: ' + dd.t + ', 다른 일정 고르기')}"><strong style="color:${text(jc(dd))}">${esc(dd.t)}</strong><b>D-${gap(TODAY, dd.date)}</b><small>${when(dd)}</small></button>` : '<div class="p-dd"><span>다가오는 일정이 없어요</span></div>'}</div>
<section class="p-sec"><div class="p-sh"><h4>오늘 일정</h4>${past ? `<button type="button" data-a="past">지난 일정 ${past}개 ↑</button>` : ''}</div><div class="p-card p-day"><div class="p-tl" aria-hidden="true">${L.filter(x => x.s >= 0).map(x => `<span style="left:${at(x.s)};width:calc(${at(x.e)} - ${at(x.s)});background:${x.col}"></span>`).join('')}<i style="left:${at(NOW)}"></i></div><div class="p-hr" aria-hidden="true"><span>8시</span><span>12시</span><span>16시</span><span>20시</span></div>
<div class="p-flow${past ? ' sc' : ''}">${L.map(x => { const o = x.s >= 0 && x.s <= NOW && NOW < x.e; return `<button type="button" class="${x.e <= NOW ? 'old' : ''}${x === L.find(y => y.e > NOW) ? ' n0' : ''}" ${x.c ? `data-a="course" data-id="${x.c.id}"` : `data-a="job" data-id="${x.j.id}"`} style="--c:${x.col}"><b>${x.s < 0 ? '종일' : clock(x.s)}</b><i class="${o ? 'on' : ''}"></i><span><b>${esc(x.n)}</b><small>${esc(x.at)}${x.s < 0 ? '' : ' · ' + clock(x.e) + '까지'}</small></span>${o ? '<em>지금</em>' : ''}</button>`; }).join('')}</div></div></section>
<section class="p-sec"><div class="p-sh"><h4>TO-DO</h4><button type="button" data-a="tab" data-v="task">전체 보기</button></div><div class="p-card">${todo.map(rowOf).join('') || '<p class="p-none">남은 과제가 없어요.</p>'}</div></section></div>`;
}
const kept = new Set();
const rowOf = j => { const [t, c] = due(j), col = jc(j); return `<div class="p-row${j.done ? ' done' : ''}"><button type="button" class="p-ck" role="checkbox" aria-checked="${j.done}" aria-label="${esc(jn(j) + ' ' + j.t)} 끝냄 표시" data-a="done" data-id="${j.id}" style="--c:${col}"><i>${ic('ok')}</i></button><button type="button" class="p-tx" data-a="job" data-id="${j.id}"><small style="color:${text(col)}">${esc(jn(j))}</small><b>${esc(j.t || '(제목 없음)')}</b><small>${esc(when(j))}${j.loc ? ' · ' + esc(j.loc) : ''}</small></button><span class="p-pill ${c}">${t}</span></div>`; };
function ddSheet() {
  const L = JOBS.filter(j => !j.done && j.date > TODAY).sort(byDue);
  const row = (id, onn, n, s, r = '', top = '') => `<button type="button" data-a="ddset" data-id="${id}" aria-pressed="${onn}"><i class="p-rd"></i><span>${top}<b>${esc(n)}</b><small>${esc(s)}</small></span>${r}</button>`;
  put(L1, `<p class="p-hint">고르지 않으면 가장 가까운 일정이 보여요. 오늘 일정은 빠져요.</p><div class="p-list rd">${row('', !L.some(j => j.id === ddId), '가장 가까운 일정', L[0] ? '지금은 ' + L[0].t + ' · D-' + gap(TODAY, L[0].date) : '다가오는 일정이 없어요')}${L.map(j => row(j.id, j.id === ddId, j.t, when(j), `<span class="p-pill ${due(j)[1]}">D-${gap(TODAY, j.date)}</span>`, `<small style="color:${text(jc(j))};font-weight:700">${esc(jn(j))}</small>`)).join('')}</div>`, 'D-day로 볼 일정');
}

/* ---------- 시간표와 진도 ---------- */
function stat(c) {
  const L = lessons(c).filter(l => !(l.r && l.r.off)), upto = L.filter(l => l.date <= TODAY), last = upto.reduce((a, l, i) => wrote(l.r) ? i : a, -1);
  const late = last < 0 ? [] : upto.slice(last + 1).filter(l => l.date < TODAY);
  return { all: L.length, upto: upto.length, done: L.filter(l => wrote(l.r)).length, on: last >= 0, late, next: L.find(l => l.date >= TODAY && !wrote(l.r)) };
}
function week() {
  return `<div class="p-scr"><header class="p-hd"><h3><button type="button" class="p-term" data-a="term" aria-label="${term.n}, 다른 시간표 고르기">${term.n}${ic('down')}</button></h3>${avatar()}</header>
<div class="p-pad">${seg('wv', [['grid', '시간표'], ['pg', '진도']], wkView, '보기', 'sl')}</div><div class="p-sw">${term.id === 'a' ? '<p class="p-none">1학기 과목은 성적만 남겨 둔 예시예요. 위에서 2학기를 골라 보세요.</p>' : wkView === 'pg' ? overview() : grid()}</div></div>`;
}
function grid() {
  const H = 46, h0 = 9, h1 = 18, y = m => (m - h0 * 60) / 60 * H;
  return `<section class="p-card p-tt" aria-label="이번 주 시간표"><div class="p-th"><span></span>${WD.map((d, i) => `<div class="${i === 1 ? 'on' : ''}">${d}<b>${9 + i}</b></div>`).join('')}</div>
<div class="p-ttg"><div class="p-hs">${[...Array(h1 - h0)].map((_, i) => `<span>${(h0 + i - 1) % 12 + 1}</span>`).join('')}</div>${WD.map((d, i) => `<div class="p-tc${i === 1 ? ' on' : ''}">${NOWC.flatMap(c => c.t.filter(t => t[0] === i).map(t => `<button type="button" class="${i === 1 && t[1] <= NOW && NOW < t[2] ? 'now' : ''}" data-a="course" data-id="${c.id}" data-d="${i}" style="top:${y(t[1]) + 1}px;height:${(t[2] - t[1]) / 60 * H - 3}px;background:${pale(c.c)};color:${text(c.c)}" aria-label="${c.n}, ${d}요일 ${clock1(t[1])}–${clock1(t[2])}, ${c.r}"><b>${c.n}</b><small>${c.r}</small></button>`)).join('')}${i === 1 ? `<i class="p-line" style="top:${y(NOW)}px"></i>` : ''}</div>`).join('')}</div></section>
<button type="button" class="p-nxt" data-a="course" data-id="os" data-d="n"><i style="background:${os.c}"></i><span><b>지금 수업 · 운영체제</b><small>9:00 · 공학관 201</small></span>${ic('next')}</button>`;
}
function overview() {
  return `<section class="p-sec"><div class="p-sh"><h4>과목별 진도</h4><span class="p-lg"><i></i>오늘까지 수업</span></div>${NOWC.map(c => { const S = stat(c), l = S.late[0] || S.next; return `<button type="button" class="p-card p-pc" data-a="log" data-id="${c.id}"><span class="p-pt"><i style="background:${c.c}"></i><b>${c.n}</b><em class="p-pill ${S.late.length ? 'hot' : 'ok'}">${S.late.length ? S.late.length + '회 밀림' : '계획대로'}</em></span><span class="p-bar"><i style="width:${S.done / S.all * 100}%;background:${c.c}"></i><u style="left:${S.upto / S.all * 100}%"></u></span><span class="p-pm"><span><b style="color:${text(c.c)}">${S.late.length ? '밀린 진도' : '다음'}</b> ${l ? l.w + '주차 · ' + short(l.date) : '남은 수업 없음'}</span><span>${S.done}/${S.all}회</span></span></button>`; }).join('')}</section><div class="p-pad"><button type="button" class="p-btn" data-a="log">이번 학기 진도 입력</button></div>`;
}
function courseSheet(id) {
  const c = C(id), S = stat(c); did('course');
  put(L1, `<dl class="p-info">${[['수업', c.t.map(t => WD[t[0]] + ' ' + clock1(t[1]) + '–' + clock1(t[2])).join(' · ')], ['강의실', c.r], ['학점', c.cr + '학점 · ' + c.k], ['진도', S.done + ' / ' + S.all + '회' + (S.late.length ? ' · ' + S.late.length + '회 밀림' : '')]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><button type="button" class="p-btn" data-a="log" data-id="${id}">이 과목 진도 입력</button><button type="button" class="p-btn q" data-a="new" data-c="${id}">이 과목 과제 추가</button>`, c.n);
  L1.querySelector('h3').insertAdjacentHTML('afterbegin', `<i style="background:${c.c}"></i>`);
}
function termSheet() { put(L1, `<p class="p-hint">고른 시간표가 이번 학기가 돼요. 태블릿 필로그에도 똑같이 바뀌어요.</p><div class="p-list rd e">${TERMS.map(t => `<button type="button" data-a="setterm" data-id="${t.id}" aria-pressed="${t === term}"><span><b>${t.n}</b><small>${t.cs.length}과목 · 개강 ${t.s}</small></span><i class="p-rd"></i></button>`).join('')}</div>`, '시간표 고르기'); }

/* 이번 학기 진도 입력 */
let logId = 'os';
const mName = m => m.f + (m.a ? ' p.' + m.a + (m.b && m.b !== m.a ? '–' + m.b : '') : '');
function log(id, stay) {
  logId = id || logId; const c = C(logId), S = stat(c), oldL = L1.querySelector('.p-ls'), keep = stay && oldL ? oldL.scrollTop : null;
  if (!L1.querySelector('.p-page')) L1.replaceChildren();
  let w = -1, body = '';
  for (const l of lessons(c)) {
    if (l.w !== w) { if (w > -1) body += '</div>'; w = l.w; body += `<p class="p-w">${w}주차${w === 11 ? ' · 이번 주' : ''}</p><div class="p-card">`; }
    const r = l.r || {}, T = [], L = r.off ? ['휴강' + (r.memo ? ' · ' + r.memo : '')] : r.m && r.m.length ? r.m.map(mName) : r.memo ? [r.memo] : [];
    if (r.off) T.push(['off', '휴강']); else if (r.abs) T.push(['abs', '결석']);
    if (l.x) T.push(['ex', l.x.kind]); if (l.date === TODAY) T.push(['td', '오늘']);
    if (!r.off && (r.rec ? r.rec.length : c.rec.some(q => q[2] === l.date))) T.push(['rec', ic('mic')]);
    body += `<div class="p-le${l.date === TODAY ? ' now' : ''}${r.off ? ' off' : ''}" data-d="${l.date}">${r.off ? '<span class="p-ck"></span>' : `<button type="button" class="p-ck" role="checkbox" aria-checked="${wrote(r)}" aria-label="${short(l.date)} 수업 끝냄" data-a="tick" data-k="${l.k}" style="--c:${c.c}"><i>${ic('ok')}</i></button>`}<button type="button" class="p-tx" data-a="write" data-k="${l.k}"><b class="${L.length ? '' : 'no'}">${esc(L[0] || (l.date === TODAY ? '오늘 수업' : l.date < TODAY ? '기록 없음' : '예정'))}</b>${L[1] ? `<b>${esc(L[1])}</b>` : ''}<small>${short(l.date)} ${clock1(l.s)}</small></button>${T.map(([k, n]) => `<em class="${k}">${n}</em>`).join('')}${ic('next', 'nx')}</div>`;
  }
  put(L1, `<header class="p-fh"><button type="button" data-a="shut" aria-label="돌아가기">${ic('back')}</button><h3>이번 학기 진도 입력</h3></header><div class="p-chips" role="group" aria-label="과목">${NOWC.map(x => `<button type="button" data-a="logc" data-id="${x.id}" aria-pressed="${x === c}" style="--c:${x.c};--b:${pale(x.c)};--f:${text(x.c)}"><i></i>${x.n}</button>`).join('')}</div>
<section class="p-card p-sum"><b>${S.all}회 중 ${S.done}회 적음</b><small class="${S.late.length ? 'hot' : ''}">${S.late.length ? S.late.length + '회 밀림 · 지난 수업에 배운 내용을 적어요' : '계획대로예요'}</small><span class="p-bar"><i style="width:${S.done / S.all * 100}%;background:${c.c}"></i></span></section><div class="p-ls">${body}</div></div><div class="p-ft"><button type="button" class="p-btn q" data-a="extra">+ 보강·추가 수업 더하기</button></div>`, '이번 학기 진도 입력', 'page');
  const ls = L1.querySelector('.p-ls');
  if (keep != null) ls.scrollTop = keep; else { const n = ls.querySelector('.now') || [...ls.querySelectorAll('.p-le')].find(e => e.dataset.d >= TODAY); if (n) ls.scrollTop = n.offsetTop - 120; }
  const chip = L1.querySelector('.p-chips [aria-pressed=true]'); chip.parentNode.scrollLeft = chip.offsetLeft - 60;
}
/* 진도 적기 창 */
let W = null;
function write(k) {
  const c = C(logId), l = k ? lessons(c).find(q => q.k === k) : { k: 'x' + ++uid, date: TODAY, s: c.t[0][1], e: c.t[0][2], w: 11, x: { kind: '보강' }, r: null };
  const r = l.r || {}; W = { c, l, neu: !k, date: l.date, s: l.s, e: l.e, kind: l.x && l.x.kind, off: !!r.off, abs: !!r.abs, memo: r.memo || '', rec: new Set(r.rec || c.rec.filter(q => q[2] === l.date).map(q => q[0])), m: (r.m || []).map(m => ({ ...m })) };
  if (!W.m.length && c.files.length) W.m.push(guess());
  writeUp();
}
function guess() {
  const L = lessons(W.c).filter(q => q.date + clock(q.s) < W.date + clock(W.s) && q.r && !q.r.off && q.r.m && q.r.m.length), p = L.length && L[L.length - 1].r.m.slice(-1)[0];
  if (!p) return { f: W.c.files[0][0], a: 1, b: '', g: 1 };
  const i = W.c.files.findIndex(f => f[0] === p.f), next = p.b + 1; return next > W.c.files[i][1] && W.c.files[i + 1] ? { f: W.c.files[i + 1][0], a: 1, b: '', g: 1 } : { f: p.f, a: Math.min(next, W.c.files[i][1]), b: '', g: 1 };
}
function writeUp() {
  const { c, l } = W;
  put(L2, (l.x ? seg('wkind', [['보강', '보강'], ['추가 수업', '추가 수업']], W.kind, '종류') + `<div class="p-when"><input class="p-in" type="date" data-f="date" value="${W.date}" aria-label="날짜"><input class="p-in" type="time" data-f="s" value="${clock(W.s)}" aria-label="시작 시각"><span>~</span><input class="p-in" type="time" data-f="e" value="${clock(W.e)}" aria-label="끝나는 시각"></div>`
    : `<p class="p-wh">${l.w}주차 · ${short(l.date)} ${clock1(l.s)}–${clock1(l.e)}</p>` + seg('wst', [['', '수업함'], ['abs', '결석'], ['off', '휴강']], W.off ? 'off' : W.abs ? 'abs' : '', '출결')) +
  (W.off ? '' : `<div class="p-fl"><span>나간 강의자료</span>${c.files.length ? W.m.map((m, i) => `<div class="p-mat"><div>${pick('mfile', `data-i="${i}"`, m.f, '강의자료 고르기', '강의자료')}<button type="button" class="p-x" data-a="mdel" data-i="${i}" aria-label="이 자료 빼기">${ic('x')}</button></div><div><span>p.</span>${pick('mpage', `data-i="${i}" data-w="a"`, m.a, '시작', '시작 쪽')}<span>→ p.</span>${pick('mpage', `data-i="${i}" data-w="b"`, m.b, '끝', '끝 쪽')}</div></div>`).join('') + '<button type="button" class="p-more" data-a="madd">+ 자료 더하기</button>' : '<p class="p-box">아직 이 과목의 강의자료 목록이 없어요. 태블릿 필로그에서 과목 폴더를 한 번 열면 그 안의 PDF가 여기에 보여요.</p>'}</div>
<div class="p-fl"><span>녹음 <small>고른 녹음을 이 수업 기록에서 들어요</small></span>${c.rec.length ? `<div class="p-recs">${c.rec.map(q => `<label><input type="checkbox" data-r="${q[0]}"${W.rec.has(q[0]) ? ' checked' : ''}><span><b>${q[1]}</b><small>${short(q[2])} ${q[3]} · ${q[4]}</small></span></label>`).join('')}</div>` : '<p class="p-box">이 과목에 녹음이 없어요. 태블릿 필로그의 강의자료 노트에서 녹음하면 여기서 고를 수 있어요.</p>'}</div>`) +
  `<label class="p-fl"><span>${W.off ? '휴강 메모' : '메모'} <small>선택</small></span><textarea class="p-in" data-f="memo" rows="3" placeholder="예: 다음 시간 힙부터, 과제 공지">${esc(W.memo)}</textarea></label><p class="p-err" role="alert"></p>
<div class="p-bt">${l.x && !W.neu ? '<button type="button" class="p-btn no" data-a="wdel">삭제</button>' : ''}<button type="button" class="p-btn" data-a="wsave">저장</button></div>`, l.x ? (W.neu ? '보강·추가 수업 더하기' : W.kind + ' 수업') : '진도 적기');
}
function saveW() {
  const m = W.off ? [] : W.m.filter(x => x.f && !x.g).map(x => ({ f: x.f, a: +x.a || 0, b: Math.max(+x.b || 0, +x.a || 0) })), o = {};
  if (W.off) o.off = 1; else if (W.abs) o.abs = 1; if (m.length) o.m = m; if (W.memo.trim()) o.memo = W.memo.trim(); if (!W.off) o.rec = [...W.rec];
  if (W.l.x) {
    if (!W.date || !(W.e > W.s)) { L2.querySelector('.p-err').textContent = W.date ? '끝나는 시각이 시작보다 늦어야 해요.' : '날짜를 골라 주세요.'; return; }
    W.c.ex = W.c.ex.filter(x => x.k !== W.l.k); W.c.ex.push({ k: W.l.k, date: W.date, s: W.s, e: W.e, kind: W.kind, memo: '', ...o });
  } else if (o.off || o.abs || o.m || o.memo || (W.l.r && W.l.r.done)) W.c.pg[W.l.k] = { ...o, ...(W.l.r && W.l.r.done && !W.off ? { done: 1 } : {}) }; else delete W.c.pg[W.l.k];
  did('log'); shut(L2); log(null, true); toast(W.neu ? '수업을 더했어요.' : '진도를 적었어요.');
}

/* ---------- 캘린더 ---------- */
const rowsOf = (y, m) => { const a = new Date(y, m, 1); a.setDate(1 - a.getDay()); const n = Math.ceil((new Date(y, m, 1).getDay() + new Date(y, m + 1, 0).getDate()) / 7), s = iso(a); return [...Array(n)].map((_, r) => [...Array(7)].map((_, i) => plus(s, r * 7 + i))); };
const dCls = (d, i) => d === TODAY ? 'td' : i === 0 || REST[d] ? 'su' : i === 6 ? 'sa' : '';
function month(y, m, pos) {
  return `<div class="p-mo" style="left:calc(${pos * 100}% + ${pos * 16}px)"${pos ? ' aria-hidden="true" inert' : ''}>${rowsOf(y, m).map(R => {
    const B = JOBS.filter(j => spans(j) && j.date <= R[6] && j.to >= R[0]).sort(byDue).slice(0, 2);
    return `<div class="p-wr">${R.map((d, i) => { const out = day(d).getMonth() !== ((m % 12) + 12) % 12, L = jobsOn(d), S = L.filter(j => !spans(j)), room = 3 - B.length - (REST[d] ? 1 : 0), c = REST[d] ? '#d93c41' : L[0] && jc(L[0]); return `<button type="button" class="${out ? 'out' : ''}${!pos && d === cal.sel ? ' sel' : ''}"${c && !out ? ` style="--c:${c}"` : ''} data-a="day" data-d="${d}" aria-label="${long(d)}${REST[d] ? ', ' + REST[d] : ''}, 일정 ${L.length}개"><b class="${dCls(d, i)}">${day(d).getDate()}</b><span class="p-ch">${REST[d] ? `<em>${REST[d]}</em>` : ''}${'<i></i>'.repeat(B.length)}${S.slice(0, room).map(j => `<span class="${j.done ? 'done' : ''}" style="background:${pale(jc(j))};color:${text(jc(j))}">${esc(j.t)}</span>`).join('')}${S.length > room ? `<small>+${S.length - room}</small>` : ''}</span><span class="p-dots">${L.slice(0, 3).map(j => `<i style="background:${jc(j)}"></i>`).join('')}</span></button>`; }).join('')}${B.map((j, k) => { const a = Math.max(0, R.indexOf(j.date)), b = j.to > R[6] ? 6 : R.indexOf(j.to); return `<span class="p-sb" aria-hidden="true" style="left:calc(${a / 7 * 100}% + 2px);width:calc(${(b - a + 1) / 7 * 100}% - 5px);top:${29 + k * 16}px;background:${pale(jc(j))};color:${text(jc(j))}">${esc(j.t)}</span>`; }).join('')}</div>`; }).join('')}</div>`;
}
const sun = d => plus(d, -day(d).getDay());
function weekOf(s, pos) {
  const D = [...Array(7)].map((_, i) => plus(s, i)), h0 = 7, h1 = 23, H = cal.H || 36, timed = j => !spans(j) && j.time && (j.k === 'ev' || j.k === 'exam');
  return `<div class="p-wv" style="left:calc(${pos * 100}% + ${pos * 16}px)"${pos ? ' aria-hidden="true" inert' : ''}><div class="p-wg h"><span></span>${D.map((d, i) => `<button type="button" class="${d === cal.sel ? 'sel' : ''}" data-a="day" data-d="${d}" aria-label="${long(d)}, 일정 ${jobsOn(d).length}개"><small class="${i ? i === 6 ? 'sa' : '' : 'su'}">${DN[i]}</small><b class="${dCls(d, i)}">${day(d).getDate()}</b></button>`).join('')}</div>
<div class="p-wg a"><span>종일</span>${D.map(d => `<div>${REST[d] ? `<em>${REST[d]}</em>` : ''}${jobsOn(d).filter(j => !timed(j)).slice(0, 3).map(j => `<button type="button" class="${j.done ? 'done' : ''}" data-a="job" data-id="${j.id}" style="background:${pale(jc(j))};color:${text(jc(j))}">${esc(j.t)}</button>`).join('')}</div>`).join('')}</div>
<div class="p-wb"><div class="p-wg b" style="--h:${H}px"><div class="p-hs">${[...Array(h1 - h0)].map((_, i) => `<span style="height:${H}px">${(h0 + i - 1) % 12 + 1}</span>`).join('')}</div>${D.map(d => `<div class="p-tc${d === TODAY ? ' on' : ''}" style="height:${(h1 - h0) * H}px">${jobsOn(d).filter(timed).map(j => { const a = mins(j.time), b = Math.max(a + 30, mins(j.end) || a + 60); return `<button type="button" class="${j.done ? 'done' : ''}" data-a="job" data-id="${j.id}" style="top:${(a / 60 - h0) * H + 1}px;height:${(b - a) / 60 * H - 2}px;background:${pale(jc(j))};color:${text(jc(j))};border-left:3px solid ${jc(j)}"><b>${esc(j.t)}</b><small>${j.time}</small></button>`; }).join('')}${d === TODAY ? `<i class="p-line" style="top:${(NOW / 60 - h0) * H}px"></i>` : ''}</div>`).join('')}</div></div></div>`;
}
function calendar() {
  const w = cal.view === 'week', s = sun(cal.sel), sd = day(cal.sel), e = plus(s, 6), L = jobsOn(cal.sel);
  const hd = `<header class="p-chd"><h3 aria-live="polite"><button type="button" data-a="ym" aria-label="${w ? sd.getFullYear() : cal.y}년 ${(w ? sd.getMonth() : cal.m) + 1}월, 연도와 달 고르기">${(w ? sd.getMonth() : cal.m) + 1}월<span>${w ? (day(s).getMonth() === day(e).getMonth() ? day(s).getDate() + '–' + day(e).getDate() + '일' : short(s).slice(0, -3) + '–' + short(e).slice(0, -3)) : cal.y}</span></button></h3><button type="button" class="p-tdb" data-a="today" aria-label="오늘로 가기"><b>10</b></button>${avatar('s')}</header>`;
  if (w) return hd + `<div class="p-cv w"><div class="p-tr">${[-1, 0, 1].map(k => weekOf(plus(s, k * 7), k)).join('')}</div></div>` + add('이날 일정 추가');
  return hd + `<div class="p-dow" aria-hidden="true">${DN.map(x => `<span>${x}</span>`).join('')}</div><div class="p-cv"><div class="p-tr">${[-1, 0, 1].map(k => month(new Date(cal.y, cal.m + k, 1).getFullYear(), new Date(cal.y, cal.m + k, 1).getMonth(), k)).join('')}</div>
<section class="p-ds" aria-label="고른 날의 일정"><div class="p-gb"><button type="button" data-a="lift" aria-label="그날 일정 펼치기"><i></i></button><div><h4>${sd.getDate()}. ${DN[sd.getDay()]}</h4><span>${sd.getMonth() + 1}월 ${sd.getDate()}일 · 일정 ${L.length}개</span></div></div><div class="p-dl">${REST[cal.sel] ? `<p class="p-hol"><span>하루 종일</span><b>${REST[cal.sel]}</b></p>` : ''}${L.map(j => { const [t, c] = due(j); return `<button type="button" class="${j.done ? 'done' : ''}" data-a="job" data-id="${j.id}" style="--c:${jc(j)}"><small>${j.time ? j.time + (j.k === 'hw' ? '까지' : '') : '하루 종일'}</small><i></i><span><em style="color:${text(jc(j))}">${KIND[j.k][0]}</em><b>${esc(j.t || '(제목 없음)')}</b><small>${esc([C(j.c) && C(j.c).n, j.loc, j.memo].filter(Boolean).join(' · '))}</small></span>${j.k === 'ev' ? '' : `<u class="p-pill ${c}">${t}</u>`}</button>`; }).join('') || (REST[cal.sel] ? '' : '<p class="p-none">이날은 일정이 없어요.</p>')}</div></section></div>` + add('이날 일정 추가');
}
/* 달력 줄 높이와 일정 칸 자리: p 0 접힘, 1 반쯤, 2 끝까지 */
function geo() { const n = rowsOf(cal.y, cal.m).length, v = $('.p-cv').clientHeight, big = Math.max(46, (v - 170 - 3 * (n - 1)) / n); return { n, big, t0: big * n + 3 * (n - 1) + 10, t1: 46 * n + 3 * (n - 1) + 10 }; }
function calUp(move) {
  const v = $('.p-cv'); if (!v) return; bindCal(v);
  if (cal.view === 'week') { const h = Math.max(18, Math.floor((v.clientHeight - 100) / 16)); if (h !== cal.H) { cal.H = h; draw(); } return; }
  const G = geo(), p = cal.p, q = Math.min(1, p), h = G.big - (G.big - 46) * q; v.classList.toggle('mv', !!move);
  $('.p-tr').style.height = h * G.n + 3 * (G.n - 1) + 'px'; $('.p-ds').style.top = (p <= 1 ? G.t0 - (G.t0 - G.t1) * p : G.t1 * (2 - p)) + 'px';
  v.style.setProperty('--o', Math.max(0, 1 - q * 1.8)); v.style.setProperty('--d', Math.max(0, q * 1.8 - .8)); $('.p-ds').classList.toggle('full', p > 1.5);
  const b = $('.p-gb button'); b.setAttribute('aria-expanded', p > .5); b.setAttribute('aria-label', p > 1.5 ? '그날 일정 접기' : p > .5 ? '그날 일정 끝까지 펼치기' : '그날 일정 펼치기');
}
/* 옆으로 넘기기 */
function turn(k) {
  const t = $('.p-tr'), done = () => { if (k) { if (cal.view === 'week') cal.sel = plus(cal.sel, k * 7); else { const d = new Date(cal.y, cal.m + k, 1); cal.y = d.getFullYear(); cal.m = d.getMonth(); cal.sel = cal.y === 2026 && cal.m === 10 ? TODAY : iso(d); } draw(); } };
  if (!t) return; if (calm.matches) { t.style.transform = ''; done(); return; }
  t.style.transition = 'transform .28s cubic-bezier(.22,.7,.2,1)'; t.style.transform = `translateX(calc(${-k * 100}% - ${k * 16}px))`; setTimeout(() => { t.style.transition = ''; if (!k) t.style.transform = ''; done(); }, 285);
}
const view = v => { if (cal.view === v) return; cal.view = v; if (v === 'month') { const d = day(cal.sel); cal.y = d.getFullYear(); cal.m = d.getMonth(); } draw(); const c = $('.p-cv'); c.classList.add(v === 'week' ? 'in' : 'out'); did('cal'); };
let moved = false;
function bindCal(v) {
  if (v.dataset.b) return; v.dataset.b = 1; const pts = new Map(); let s = null, wide = 0;
  const far = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  v.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button) return; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { wide = far(); s = null; return; } moved = false; const l = $('.p-dl'); s = { x: e.clientX, y: e.clientY, t: e.timeStamp, p: cal.p, ax: '', list: l && l.contains(e.target) && cal.p > 1.5, id: e.pointerId }; });
  v.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2 && wide) { const k = far() / wide; if (k > 1.25 || k < .8) { wide = 0; moved = true; view(k > 1 ? 'week' : 'month'); } return; }
    if (!s) return; const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (!s.ax) { if (Math.hypot(dx, dy) < 8) return; s.ax = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'; if (s.ax === 'y' && (cal.view === 'week' || (s.list && !(dy > 0 && $('.p-dl').scrollTop <= 0)))) { s = null; return; } moved = true; try { v.setPointerCapture(e.pointerId); } catch (x) {} }
    if (s.ax === 'x') { if ($('.p-ds') && cal.p > 1.5) return; $('.p-tr').style.transform = `translateX(${dx}px)`; } else { const G = geo(); cal.p = Math.max(0, Math.min(2, s.p - dy / (s.p >= 1 && dy < 0 ? G.t1 : G.t0 - G.t1))); calUp(); }
  });
  const up = e => { pts.delete(e.pointerId); if (!s || s.id !== e.pointerId) return; const q = s; s = null; if (!q.ax) return; const dx = e.clientX - q.x, dy = e.clientY - q.y, v2 = 1 / Math.max(1, e.timeStamp - q.t);
    if (q.ax === 'x') { if (cal.p <= 1.5 || cal.view === 'week') turn(Math.abs(dx) > v.clientWidth / 4 || Math.abs(dx * v2) > .4 ? -Math.sign(dx) : 0); } else { const f = dy * v2; cal.p = Math.abs(f) > .4 ? Math.max(0, Math.min(2, f < 0 ? Math.floor(q.p) + 1 : Math.ceil(q.p) - 1)) : Math.round(cal.p); calUp(true); } setTimeout(() => { moved = false; }, 30); };
  v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up);
  v.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); view(e.deltaY < 0 ? 'week' : 'month'); }, { passive: false });
}

/* ---------- 과제 ---------- */
function task() {
  const A = JOBS.filter(j => j.k !== 'ev'), O = A.filter(j => !j.done).sort(byDue), D = A.filter(j => j.done).sort((a, b) => byDue(b, a)), e = plus(TODAY, 5), g = [['지난 과제', j => j.date < TODAY], ['이번 주', j => j.date >= TODAY && j.date <= e], ['다음 주', j => j.date > e && j.date <= plus(e, 7)], ['나중에', j => j.date > plus(e, 7)]];
  return `<div class="p-scr"><header class="p-hd"><h3>과제</h3>${avatar()}</header><div class="p-pad">${seg('jv', [[0, '남은 과제 ' + O.length], [1, '끝낸 과제 ' + D.length]], jobView, '보기', 'sl')}</div><div class="p-sw">${jobView ? D.length ? `<section class="p-sec"><div class="p-card">${D.map(rowOf).join('')}</div></section>` : '<p class="p-none">끝낸 과제가 없어요.</p>' : g.map(([n, f]) => { const L = O.filter(f); return L.length ? `<section class="p-sec"><div class="p-sh"><h4>${n}</h4><span>${L.length}개</span></div><div class="p-card">${L.map(rowOf).join('')}</div></section>` : ''; }).join('') || '<p class="p-none">남은 과제가 없어요.</p>'}</div></div>${add('과제 추가')}`;
}
/* 과제·시험·할 일·일정 적기 */
let J = null;
function jobSheet(id, o = {}) {
  const j = JOBS.find(x => x.id === id), k = o.k || 'hw';
  J = j ? { ...j, rem: [...j.rem] } : { ...job(o.c || '', '', o.date || plus(TODAY, 7), k === 'ev' ? '10:00' : '23:59', k), end: k === 'ev' ? '11:00' : '', rem: ['eve', 'morn'], neu: 1 };
  jobUp();
}
function jobUp() {
  const ev = J.k === 'ev' || J.k === 'exam', c = C(J.c), to = J.to && J.to > J.date ? J.to : J.date;
  const col = (d, t, fd, ft, n) => `<div><label><b>${long(d)}</b><input type="date" data-f="${fd}" value="${d}" aria-label="${n} 날짜"></label>${J.time ? `<label><span>${ap(t)}</span><input type="time" data-f="${ft}" value="${t}" aria-label="${n} 시각"></label>` : ''}</div>`;
  put(L1, seg('jk', Object.entries(KIND).map(([k, v]) => [k, v[0]]), J.k, '종류') + `<label class="p-fl"><span>제목</span><input class="p-in" data-f="t" value="${esc(J.t)}" placeholder="${{ hw: '과제 4 제출', exam: '중간고사', ev: '팀 회의', todo: '도서관 책 반납' }[J.k]}" autocomplete="off"></label>
<div class="p-dt"><button type="button" class="p-tg" role="switch" aria-checked="${!J.time}" data-a="allday">${ic('clock')}<span>${ev ? '하루 종일' : '시간 없이 그날까지'}</span><i></i></button><div class="p-dc${ev ? '' : ' one1'}">${col(J.date, J.time, 'date', 'time', ev ? '시작' : '마감')}${ev ? ic('next') + col(to, J.end || J.time, 'to', 'end', '끝') : ''}</div>${ev ? `<label class="p-lo">${ic('pin')}<input data-f="loc" value="${esc(J.loc)}" placeholder="장소" autocomplete="off" aria-label="장소"></label>` : ''}</div>
${J.k === 'hw' || J.k === 'exam' ? `<div class="p-fl"><span>과목</span>${pick('jc', '', c && c.n, '과목 없음', '과목')}</div>` : ''}<label class="p-fl"><span>메모</span><input class="p-in" data-f="memo" value="${esc(J.memo)}" placeholder="장소, 제출 방법 등" autocomplete="off"></label>
${J.k === 'ev' ? '' : `<div class="p-fl"><span>알림</span>${[['eve', '하루 전 밤 9시', plus(J.date, -1), '21:00'], ['morn', '당일 아침 8시', J.date, '08:00']].map(([k, n, d, t]) => `<button type="button" class="p-tg" role="switch" aria-checked="${J.rem.includes(k)}" data-a="rem" data-v="${k}"><span><b>${n}</b><small>${long(d)} ${t}</small></span><i></i></button>`).join('')}</div>`}
<button type="button" class="p-btn" data-a="jsave">저장</button>${J.neu ? '<p class="p-hint c">저장하면 태블릿 필로그의 캘린더에도 바로 보여요.</p>' : '<button type="button" class="p-btn no" data-a="jdel">삭제</button>'}`, KIND[J.k][0] + (J.neu ? ' 추가' : ' 고치기'));
}
function saveJ() {
  if (!J.t.trim()) { toast('제목을 적어 주세요.'); L1.querySelector('[data-f=t]').focus(); return; }
  const ev = J.k === 'ev' || J.k === 'exam', neu = J.neu; J.t = J.t.trim(); delete J.neu;
  if (!ev) { J.end = ''; J.to = ''; J.loc = ''; } else { if (!(J.to > J.date)) J.to = ''; if (J.time && !(J.end > J.time) && !J.to) J.end = clock(Math.min(1439, mins(J.time) + 60)); }
  if (J.k === 'todo' || J.k === 'ev') J.c = ''; if (J.k === 'ev') J.rem = [];
  const i = JOBS.findIndex(x => x.id === J.id); if (i < 0) JOBS.push(J); else JOBS[i] = J;
  if (tab === 'cal') { cal.sel = J.date; const d = day(J.date); cal.y = d.getFullYear(); cal.m = d.getMonth(); }
  did('add'); closeAll(); toast(neu ? '추가했어요.' : '고쳤어요.');
}

/* ---------- 성적 ---------- */
const PT = { 'A+': 4.5, A0: 4, 'B+': 3.5, B0: 3, 'C+': 2.5, C0: 2, 'D+': 1.5, D0: 1, F: 0 };
const avg = L => { const G = L.filter(c => c.g in PT), n = G.reduce((a, c) => a + c.cr, 0); return n ? G.reduce((a, c) => a + PT[c.g] * c.cr, 0) / n : null; };
const f2 = v => v == null ? '—' : (Math.round(v * 100) / 100).toFixed(2);
function gpa() {
  const mine = L => gpaView === 'maj' ? L.filter(c => c.k === '전공') : L, all = TERMS.flatMap(t => t.cs), V = [...TERMS].reverse().map(t => [t.id === 'a' ? '26-1' : '26-2', avg(mine(t.cs))]).filter(x => x[1] != null);
  const got = all.filter(c => c.g && c.g !== 'F' && c.g !== 'NP').reduce((a, c) => a + c.cr, 0), lo = Math.max(0, Math.floor(Math.min(...V.map(v => v[1]), 4) * 2) / 2 - .5), Y = v => 16 + (4.5 - v) / (4.5 - lo) * 80, X = i => V.length < 2 ? 159 : 60 + i * 210;
  let g = ''; for (let v = lo; v <= 4.5; v += .5) g += `<line x1="30" x2="310" y1="${Y(v)}" y2="${Y(v)}"/><text x="24" y="${Y(v) + 4}" text-anchor="end" class="s">${v.toFixed(1)}</text>`;
  return `<div class="p-scr"><header class="p-hd"><h3>성적</h3>${avatar()}</header><section class="p-card p-gp"><div><p><small>${gpaView === 'maj' ? '전공' : '누적'} 평점</small><b>${f2(avg(mine(all)))}</b><span> / 4.5</span></p>${seg('gv', [['all', '전체'], ['maj', '전공']], gpaView, '범위')}</div>
<svg viewBox="0 0 318 120" role="img" aria-label="학기별 평점: ${V.map(v => v[0] + ' ' + f2(v[1])).join(', ')}">${g}<polyline points="${V.map((v, i) => X(i) + ',' + Y(v[1])).join(' ')}"/>${V.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v[1])}" r="4"/><text x="${X(i)}" y="${Y(v[1]) - 9}" text-anchor="middle" class="v">${f2(v[1])}</text><text x="${X(i)}" y="114" text-anchor="middle" class="n">${v[0]}</text>`).join('')}</svg></section>
<section class="p-sec"><div class="p-sh"><h4>${term.n} 과목</h4><span>${term.cs.reduce((a, c) => a + c.cr, 0)}학점</span></div><div class="p-card">${term.cs.map(c => `<button type="button" class="p-gr" data-a="grade" data-id="${c.id}"><i style="background:${c.c}"></i><span><b>${c.n}</b><small>${c.cr}학점 · ${c.k}</small></span><em class="${c.g ? 'g' : ''}">${c.g || '적기'}</em></button>`).join('')}</div></section>
<section class="p-sec"><div class="p-sh"><h4>졸업 요건</h4></div><div class="p-card p-rq"><p><b>총 이수 학점</b><span>${got} / 130학점</span></p><span class="p-bar"><i style="width:${got / 1.3}%"></i></span></div></section></div>`;
}
function gradeSheet(id) { const c = C(id); put(L1, `<p class="p-hint">${c.cr}학점 · ${c.k}</p><div class="p-gs" role="group" aria-label="성적">${[...Object.keys(PT), 'P', 'NP'].map(g => `<button type="button" data-a="setg" data-id="${id}" data-v="${g}" aria-pressed="${c.g === g}">${g}</button>`).join('')}</div>${c.g ? `<button type="button" class="p-btn no" data-a="setg" data-id="${id}" data-v="">성적 지우기</button>` : ''}`, c.n + ' 성적'); }

/* ---------- 계정 ---------- */
const me = () => put(L1, `<p class="p-box b">체험판은 태블릿과 맞추지 않아요.</p><section class="p-ac"><h4>화면</h4><div class="p-fl"><span>화면 모드</span>${seg('mode', [['', '라이트 모드'], ['1', '다크 모드']], dark ? '1' : '', '화면 모드')}</div></section><section class="p-ac"><h4>펫</h4><div class="p-fl"><span>아래 탭 막대 위에서 돌아다니는 펫</span>${seg('petk', [['off', '사용 안 함'], ['cat', '고양이'], ['robot', '로봇']], pet, '펫')}</div></section>`, '하늘');

/* ---------- 펫 ---------- */
const PETS = {
  cat: '<svg viewBox="0 0 44 30" aria-hidden="true"><path class="t" d="M9 17C4 16 3 12 4 8" fill="none" stroke="#dfa05a" stroke-width="3.2" stroke-linecap="round"/><g fill="#e2a65e"><rect class="a" x="11" y="19" width="3.4" height="9" rx="1.7"/><rect class="b" x="16" y="19" width="3.4" height="9" rx="1.7"/><rect class="a" x="25" y="19" width="3.4" height="9" rx="1.7"/><rect class="b" x="30" y="19" width="3.4" height="9" rx="1.7"/></g><rect x="7" y="9.5" width="28" height="14.5" rx="7.2" fill="#f2bb76"/><path d="M15 10.4v6M20 10v7M25 10.4v6" stroke="#d99a52" stroke-width="1.7" stroke-linecap="round"/><path d="M29.6 7.6l1.2-6 4.2 3.6h2.4l4-3.8.8 6.2z" fill="#f2bb76"/><circle cx="36" cy="11" r="7" fill="#f2bb76"/><ellipse cx="37.6" cy="13.8" rx="3.6" ry="2.4" fill="#fbe3c2"/><g class="e" fill="#2b2622"><circle cx="34" cy="10.4" r="1.2"/><circle cx="39.4" cy="10.4" r="1.2"/></g><path d="M36.8 12.6h1.6l-.8.9z" fill="#e08383"/></svg>',
  robot: '<svg viewBox="0 0 44 30" aria-hidden="true"><path d="M22 2v-4" stroke="#8c97a8" stroke-width="1.4"/><circle class="t" cx="22" cy="-3" r="1.7" fill="#ff6b6b"/><g fill="#93a0b2"><rect class="a" x="16" y="20" width="4.4" height="8.4" rx="1.4"/><rect class="b" x="23.6" y="20" width="4.4" height="8.4" rx="1.4"/></g><rect x="13" y="12" width="18" height="11" rx="3" fill="#d3dbe6"/><rect x="12.5" y="1" width="19" height="12" rx="3.4" fill="#e2e8f0"/><rect x="15" y="3.4" width="14" height="7" rx="2" fill="#263445"/><g class="e" fill="#5ce1ff"><circle cx="19" cy="6.9" r="1.4"/><circle cx="25" cy="6.9" r="1.4"/></g></svg>'
};
const MENU = ['김치찌개', '제육볶음', '비빔밥', '칼국수', '돈가스', '우동', '짜장면', '마라탕', '김밥', '샌드위치', '파스타', '쌀국수'];
const Pt = { x: 150, dir: 1, st: 'walk', until: 0, last: 0 }, petEl = $('.p-pet');
const petUp = () => { petEl.innerHTML = PETS[pet] || ''; petEl.hidden = pet === 'off'; petEl.setAttribute('aria-label', (pet === 'robot' ? '로봇' : '고양이') + ': 메뉴 추천'); }; petUp();
function petTalk() {
  const old = $('.p-bub'); if (old) old.remove(); did('pet');
  const b = document.createElement('div'); b.className = 'p-bub'; b.setAttribute('role', 'status'); b.innerHTML = `<small>메뉴 추천</small>오늘은 <b>${MENU[Math.floor(Math.random() * MENU.length)]}</b> 어때${pet === 'robot' ? '요? 삐빅' : '냥?'}`;
  root.append(b); const w = root.clientWidth, x = Math.max(10, Math.min(w - b.offsetWidth - 10, Pt.x + 22 - b.offsetWidth / 2)); b.style.left = x + 'px'; b.style.setProperty('--x', Pt.x + 22 - x + 'px');
  Pt.st = 'sit'; Pt.until = performance.now() + 4500; clearTimeout(petTalk.t); petTalk.t = setTimeout(() => b.remove(), 4500);
}
let live = false; new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live) { Pt.last = 0; requestAnimationFrame(step); } }).observe(root);
function step(t) {
  if (!live) return; requestAnimationFrame(step); const dt = Pt.last ? Math.min(.1, (t - Pt.last) / 1000) : 0; Pt.last = t; if (pet === 'off') return;
  if (t > Pt.until) { Pt.st = calm.matches || Math.random() > .62 ? 'sit' : 'walk'; Pt.until = t + 2500 + Math.random() * 4500; if (Pt.st === 'walk' && Math.random() < .4) Pt.dir *= -1; }
  if (Pt.st === 'walk') { Pt.x += Pt.dir * 26 * dt; const hi = root.clientWidth - 76; if (Pt.x < 32) { Pt.x = 32; Pt.dir = 1; } if (Pt.x > hi) { Pt.x = hi; Pt.dir = -1; } }
  petEl.className = 'p-pet ' + Pt.st; petEl.style.transform = `translateX(${Pt.x.toFixed(1)}px) scaleX(${Pt.dir})`;
}

/* ---------- 누르기 ---------- */
const sure = (b, t) => { if (b.dataset.arm) return true; b.dataset.arm = 1; b.textContent = t; return false; };
const slide = k => { const s = $('.p-sw'); if (s) { s.classList.add(k > 0 ? 'r' : 'l'); } };
const DO = {
  tab: (b, d) => open(d.v), shut: b => { const l = b.closest('.p-l1,.p-l2,.p-l3'); shut(l); if (l === L1) draw(); }, me, course: (b, d) => courseSheet(d.id), past: () => $('.p-flow').scrollTo({ top: 0, behavior: 'smooth' }),
  done: (b, d) => { const j = JOBS.find(x => x.id === d.id); j.done = !j.done; if (tab === 'home') kept.add(j.id); did('done'); draw(); if (tab !== 'home') toast(j.done ? '끝낸 과제로 옮겼어요.' : '남은 과제로 되돌렸어요.'); },
  job: (b, d) => jobSheet(d.id), new: (b, d) => jobSheet(null, { c: d.c, k: tab === 'cal' && !d.c ? 'ev' : 'hw', date: tab === 'cal' && !d.c ? cal.sel : '' }), dd: ddSheet, ddset: (b, d) => { ddId = d.id; closeAll(); },
  wv: (b, d) => { if (wkView === d.v) return; wkView = d.v; draw(); slide(d.v === 'pg' ? 1 : -1); }, jv: (b, d) => { if (jobView === +d.v) return; jobView = +d.v; draw(); slide(jobView ? 1 : -1); }, gv: (b, d) => { gpaView = d.v; draw(); },
  term: termSheet, setterm: (b, d) => { const t = TERMS.find(x => x.id === d.id), n = t !== term; term = t; closeAll(); if (n) toast(t.n + '를 이번 학기로 정했어요.'); },
  log: (b, d) => log(d.id), logc: (b, d) => log(d.id), write: (b, d) => write(d.k), extra: () => write(null),
  tick: (b, d) => { const c = C(logId), l = lessons(c).find(x => x.k === d.k), r = l.r || {}; if (r.memo || (r.m && r.m.length)) { write(d.k); return; } if (l.x) l.x.done = !l.x.done; else if (r.done) delete c.pg[d.k]; else c.pg[d.k] = { ...r, done: 1 }; did('log'); log(null, true); },
  wst: (b, d) => { W.off = d.v === 'off'; W.abs = d.v === 'abs'; writeUp(); }, wkind: (b, d) => { W.kind = d.v; writeUp(); }, wsave: saveW, wdel: b => { if (sure(b, '한 번 더 누르면 지워요')) { W.c.ex = W.c.ex.filter(x => x.k !== W.l.k); shut(L2); log(null, true); toast('지웠어요.'); } },
  madd: () => { const p = W.m[W.m.length - 1]; W.m.push(p ? { f: p.f, a: Math.min((+p.b || +p.a || 0) + 1, W.c.files.find(f => f[0] === p.f)[1]), b: '' } : guess()); writeUp(); }, mdel: (b, d) => { W.m.splice(+d.i, 1); writeUp(); },
  mfile: (b, d) => { const m = W.m[+d.i]; choose('강의자료', W.c.files.map(f => ({ v: f[0], n: f[0], s: f[1] + '쪽' })), m.f, v => { if (v !== m.f) Object.assign(m, { f: v, a: 1, b: '' }); m.g = 0; writeUp(); }); },
  mpage: (b, d) => { const m = W.m[+d.i], n = W.c.files.find(f => f[0] === m.f)[1], a = d.w === 'b' ? +m.a || 1 : 1; choose(d.w === 'a' ? '시작 쪽' : '끝 쪽', [...Array(n - a + 1)].map((_, i) => ({ v: a + i, n: a + i })), m[d.w], v => { m[d.w] = +v; m.g = 0; if (m.b && m.b < m.a) m.b = m.a; writeUp(); }, true); },
  day: (b, d) => { const t = day(d.d); if (cal.view === 'month' && t.getMonth() !== cal.m) { const k = d.d < iso(new Date(cal.y, cal.m, 1)) ? -1 : 1; turn(k); return; } did('cal'); if (cal.sel === d.d) { jobSheet(null, { k: 'ev', date: d.d }); return; } cal.sel = d.d; draw(); },
  lift: () => { cal.p = cal.p > 1.5 ? 0 : cal.p > .5 ? 2 : 1; calUp(true); }, today: () => { cal.sel = TODAY; cal.y = 2026; cal.m = 10; draw(); },
  ym: () => { const c = cal.view === 'week' ? day(cal.sel) : new Date(cal.y, cal.m, 1); choose('달 고르기', [...Array(12)].map((_, i) => { const d = new Date(2026, 5 + i, 1); return { v: iso(d), n: d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월' }; }), iso(new Date(c.getFullYear(), c.getMonth(), 1)), v => { const d = day(v); cal.y = d.getFullYear(); cal.m = d.getMonth(); cal.sel = v === '2026-11-01' ? TODAY : v; draw(); }); },
  jk: (b, d) => { const was = J.k; J.k = d.v; if (d.v === 'ev' || d.v === 'exam') { if (J.time && !(J.end > J.time)) { if (was === 'hw' && J.neu) { J.time = '10:00'; } J.end = clock(Math.min(1439, mins(J.time) + 60)); } } else if (J.neu && J.time) J.time = '23:59'; if (d.v !== 'ev' && !J.rem.length && J.neu) J.rem = ['eve', 'morn']; jobUp(); },
  allday: () => { if (J.time) { J.was = [J.time, J.end]; J.time = J.end = ''; } else [J.time, J.end] = J.was || ['09:00', '10:00']; jobUp(); }, rem: (b, d) => { J.rem = J.rem.includes(d.v) ? J.rem.filter(x => x !== d.v) : [...J.rem, d.v]; jobUp(); },
  jc: () => choose('과목', [{ v: '', n: '없음' }, ...NOWC.map(c => ({ v: c.id, n: c.n, c: c.c }))], J.c, v => { J.c = v; jobUp(); }), jsave: saveJ, jdel: b => { if (sure(b, '한 번 더 누르면 지워요')) { JOBS = JOBS.filter(x => x.id !== J.id); closeAll(); toast('지웠어요.'); } },
  grade: (b, d) => gradeSheet(d.id), setg: (b, d) => { const c = C(d.id); c.g = d.v; if (d.v) did('gpa'); closeAll(); toast(d.v ? c.n + ' ' + d.v + '로 적었어요.' : '성적을 지웠어요.'); },
  got: (b, d) => { const f = picked; shut(L3); f(d.v); }, mode: (b, d) => { dark = !!d.v; root.classList.toggle('dark', dark); draw(); me(); }, petk: (b, d) => { pet = d.v; petUp(); me(); }, pet: petTalk
};
root.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || (moved && b.closest('.p-cv'))) return; const f = DO[b.dataset.a]; if (f) f(b, b.dataset); });
root.addEventListener('input', e => { const f = e.target.dataset.f, t = L2.contains(e.target) ? W : J, v = e.target.value; if (e.target.dataset.r) { e.target.checked ? W.rec.add(e.target.dataset.r) : W.rec.delete(e.target.dataset.r); return; } if (!f || !t) return; if (t === W && (f === 's' || f === 'e')) W[f] = mins(v) || 0; else if (e.target.type === 'text' || e.target.type === 'textarea' || v) t[f] = v; });
root.addEventListener('change', e => { const f = e.target.dataset.f; if (L1.contains(e.target) && /^(date|to|time|end)$/.test(f)) { if (f === 'time' && J.end && !(J.end > J.time)) J.end = clock(Math.min(1439, mins(J.time) + 60)); jobUp(); } });
root.addEventListener('click', e => { if (e.target.matches('.p-dc input') && e.target.showPicker) try { e.target.showPicker(); } catch (x) {} });
root.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const l = [L3, L2, L1].find(x => x.firstChild); if (l) { e.stopPropagation(); shut(l); if (l === L1) draw(); } });
$('.p-wk').onclick = e => { const b = e.currentTarget, o = b.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.classList.remove('blob'); void b.offsetWidth; b.classList.add('blob'); };
/* 과제·시간표 화면은 옆으로 밀어서도 넘겨요 */
let sw = null;
main.addEventListener('pointerdown', e => { sw = tab === 'task' || tab === 'week' ? [e.clientX, e.clientY] : null; });
main.addEventListener('pointerup', e => { if (!sw) return; const dx = e.clientX - sw[0], dy = e.clientY - sw[1]; sw = null; if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.6) return; const n = dx < 0; if (tab === 'task') DO.jv(null, { v: n ? 1 : 0 }); else DO.wv(null, { v: n ? 'pg' : 'grid' }); });

/* ---------- 바깥의 '해 보기' 목록과 크게 보기 ---------- */
const GO = { course: () => { open('week'); }, log: () => { open('week'); log('os'); }, add: () => { open('task'); jobSheet(null, {}); }, cal: () => { cal.p = 1; open('cal'); }, gpa: () => open('gpa'), pet: () => { if (pet === 'off') { pet = 'cat'; petUp(); } open('home'); petTalk(); } };
const box = document.getElementById('pbox'), fb = document.getElementById('pfull');
const full = o => { box.classList.toggle('max', o); document.documentElement.classList.toggle('lock', o); fb.setAttribute('aria-pressed', o); fb.textContent = o ? '작게 보기' : '크게 보기'; if (tab === 'cal') calUp(); };
fb.onclick = () => full(!box.classList.contains('max'));
document.querySelectorAll('[data-pdo]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); if (innerWidth < 721) full(true); else box.scrollIntoView({ block: 'nearest' }); GO[b.dataset.pdo](); }));
addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('max') && !e.defaultPrevented) full(false); });
new ResizeObserver(() => { if (tab === 'cal' && root.clientHeight) { cal.H = 0; calUp(); } }).observe(root);
draw();
})();
