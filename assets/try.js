/* 필로그 체험판: 소개용으로 새로 만든 작은 예시예요. 적은 내용은 메모리에만 있고 어디에도 저장하거나 보내지 않아요. */
(() => {
'use strict';
const root = document.getElementById('app');
const h = (tag, at, ...kids) => {
  const e = document.createElement(tag);
  for (const k in at || {}) {
    const v = at[k];
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style') e.style.cssText = v;
    else if (k in e && k !== 'list') e[k] = v;
    else e.setAttribute(k, v);
  }
  for (const c of kids.flat(9)) if (c != null && c !== false) e.append(c);
  return e;
};
const I = {
  back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', plus: 'M12 5v14M5 12h14', x: 'M6 6l12 12M18 6L6 18', check: 'M5 12.5l4.5 4.5L19 7.5',
  pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', hl: 'M4 21h9M6 16l8-10 5 4-8 9H7z', tape: 'M3 9h18v6H3zM8 9v6M16 9v6', er: 'M9 19h11M5 14l8-9 6 5-7 9H8z',
  undo: 'M8 5L4 9l4 4M4 9h10a5 5 0 010 10h-3', full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', table: 'M4 5h16v14H4zM4 10h16M4 14.5h16M12 5v14', list: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  note: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3', doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7'
};
const ico = n => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'ic'); p.setAttribute('d', I[n]); s.append(p); return s;
};
const uid = () => Math.random().toString(36).slice(2, 9);

/* ---------- 날짜: 2026년 11월 10일 화요일 아침으로 맞춘 예시 학기 ---------- */
const BASE = new Date(2026, 10, 10, 9, 32).getTime(), T0 = performance.now();
const now = () => BASE + performance.now() - T0;
const START = new Date(2026, 7, 31), END = new Date(2026, 11, 21), DAY = 864e5, DN = ['월', '화', '수', '목', '금'];
const TODAY = '11/10';
const dayOf = (w, d) => new Date(2026, 7, 31 + (w - 1) * 7 + d);
const md = d => (d.getMonth() + 1) + '/' + d.getDate();
const WEEK = Math.floor((new Date(2026, 10, 10) - START) / DAY / 7) + 1;

/* ---------- 예시 자료 ---------- */
const deck = (n, pages) => ({ id: uid(), k: 'note', n, pages: pages.map(([t, ...b]) => ({ t, b })), ink: {} });
const cpu = deck('5장 CPU 스케줄링', [
  ['5장. CPU 스케줄링', 'CPU 스케줄링이 필요한 까닭', '스케줄링 기준: 처리량, 대기 시간, 응답 시간', 'FCFS, SJF, 우선순위, 라운드 로빈'],
  ['라운드 로빈 (Round Robin)', '프로세스마다 같은 시간 할당량을 준다', '할당량이 끝나면 준비 큐의 맨 뒤로 돌아간다', '할당량이 아주 크면 FCFS와 같아진다', '할당량이 너무 작으면 문맥 교환이 잦아진다'],
  ['FCFS', '먼저 온 프로세스를 먼저 처리한다', '비선점 방식이라 구현이 간단하다', '긴 작업 뒤에서 짧은 작업이 오래 기다린다'],
  ['SJF', '실행 시간이 가장 짧은 작업을 먼저 고른다', '평균 대기 시간이 가장 짧다', '실행 시간을 미리 알기 어렵다'],
  ['우선순위 스케줄링', '우선순위가 높은 프로세스부터 실행한다', '낮은 순위는 계속 밀릴 수 있다 (기아)', '기다린 만큼 순위를 올려 준다 (에이징)'],
  ['정리', '선점: 라운드 로빈, SRTF', '비선점: FCFS, SJF', '다음 시간: 동기화']
]);
const C = (id, n, c, k, cr, room, slots, topics, files) => ({ id, n, c, k, cr, room, slots, topics, files, rec: {}, ex: [], fin: '',
  gr: [{ n: '중간고사', w: 35, max: 100, got: '' }, { n: '기말고사', w: 35, max: 100, got: '' }, { n: '과제', w: 20, max: 100, got: '' }, { n: '출석', w: 10, att: 1 }] });
const report = { id: uid(), k: 'doc', n: '스케줄링 비교 보고서', html: '<h1>라운드 로빈과 FCFS 비교</h1><p>두 방식은 준비 큐에 들어온 순서대로 CPU를 준다는 점이 같다. 다른 점은 <b>시간 할당량</b>이 있는지다.</p><h2>1. 차이점</h2><table><tbody><tr><th>기준</th><th>FCFS</th><th>라운드 로빈</th></tr><tr><td>선점</td><td>비선점</td><td>선점</td></tr><tr><td>응답 시간</td><td>긴 작업 뒤에서 길어짐</td><td>비교적 고름</td></tr></tbody></table><h2>2. 정리</h2><p>여기에 이어서 써 보세요.</p>' };
const courses = [
  C('en', '영어 회화', '#6f9f5a', '교양', 2, '인문관 304', [[4, '10:30']], ['자기소개', '취미 말하기', '길 묻기', '주문하기', '약속 잡기', '전화 영어', '복습', '중간 발표', '의견 말하기', '토론 표현'], [deck('10과 토론 표현', [['Unit 10. Discussion', 'I see your point, but …', 'Could you say more about that?', 'Let’s look at the other side.'], ['Practice', '짝과 찬성, 반대로 나누어 말하기', '이유를 두 가지 이상 들기']])]),
  C('os', '운영체제', '#43a99f', '전공', 3, '공학관 201', [[1, '9:00'], [3, '9:00']], [], [
    deck('3장 프로세스', [['3장. 프로세스', '실행 중인 프로그램', '코드, 데이터, 힙, 스택'], ['프로세스 상태', '생성, 준비, 실행, 대기, 종료', '입출력을 기다리면 대기로 간다'], ['PCB', '프로세스마다 하나씩 있다', '문맥 교환 때 레지스터 값을 저장한다'], ['프로세스 통신', '공유 메모리', '메시지 전달']]),
    deck('4장 스레드', [['4장. 스레드', '프로세스 안의 실행 흐름', '코드, 데이터, 힙은 함께 쓰고 스택은 따로 쓴다'], ['장점', '응답성', '자원 공유', '프로세스보다 만드는 비용이 작다'], ['다중 스레드 모델', '다대일', '일대일', '다대다'], ['주의할 점', '공유 자료를 함께 고치면 경쟁 상태가 생긴다', '동기화가 필요하다']]), cpu, report]),
  C('di', '이산구조', '#5b93d6', '전공', 3, '공학관 405', [[0, '15:00'], [2, '15:00']], ['명제', '술어와 한정사', '집합', '함수', '수열', '귀납법', '재귀', '중간고사', '관계', '동치 관계'], [deck('그래프 기초', [['그래프', '정점과 간선으로 이루어진다', '차수: 정점에 닿은 간선의 수'], ['악수 정리', '모든 정점의 차수를 더하면 간선 수의 두 배다', '차수가 홀수인 정점은 짝수 개다']])]),
  C('ds', '자료구조', '#e08a3c', '전공', 3, '공학관 301', [[3, '13:00'], [4, '13:00']], ['배열', '연결 리스트', '스택', '큐', '재귀', '정렬', '복습', '중간고사', '트리', '이진 탐색 트리'], [deck('이진 탐색 트리', [['이진 탐색 트리', '왼쪽은 작은 값, 오른쪽은 큰 값', '중위 순회하면 오름차순으로 나온다'], ['탐색 시간', '균형이 맞으면 O(log n)', '한쪽으로 치우치면 O(n)']])]),
  C('et', '현대사회와 윤리', '#e06c6c', '교양', 2, '인문관 102', [[1, '13:00']], ['윤리란 무엇인가', '공리주의', '의무론', '덕 윤리', '정의', '자유', '복습', '중간고사', '환경 윤리', '정보 윤리'], [deck('공리주의와 의무론', [['두 이론 비교', '공리주의: 결과가 주는 행복을 본다', '의무론: 지켜야 할 의무를 본다'], ['생각해 보기', '거짓말로 사람을 구할 수 있다면?', '두 이론으로 각각 설명하기']])]),
  C('pr', '확률과 통계', '#a77fd6', '전공', 3, '자연관 105', [[0, '10:30'], [2, '10:30']], ['표본공간', '확률의 성질', '조건부 확률', '독립', '확률변수', '기댓값', '분산', '중간고사', '이항분포', '정규분포'], [deck('정규분포', [['정규분포', '평균을 중심으로 좌우 대칭', '평균 ± 표준편차 안에 약 68%', '평균 ± 표준편차 2배 안에 약 95%'], ['표준화', 'Z = (X − 평균) ÷ 표준편차', '표준정규분포표로 확률을 구한다']])])
];
const byId = id => courses.find(c => c.id === id), os = byId('os');
const slot = (w, d) => w + '-' + d;
{
  const [p3, p4] = os.files, t = ['오리엔테이션', '운영체제의 역할', '컴퓨터 구조 복습', '시스템 호출', '커널 구조', '1~2장 정리'];
  t.forEach((m, i) => { os.rec[slot(1 + (i >> 1), i % 2 ? 3 : 1)] = { memo: m }; });
  const R = (w, d, f, a, b, o) => { os.rec[slot(w, d)] = Object.assign({ f: f && f.id, a, b, memo: '' }, o); };
  R(4, 1, p3, 1, 1); R(4, 3, p3, 2, 2); R(5, 1, p3, 3, 3); R(5, 3, p3, 4, 4); R(6, 1, p4, 1, 1); R(6, 3, p4, 2, 2); R(7, 1, null, 0, 0, { off: 1 }); R(7, 3, p4, 3, 3, { abs: 1 });
  R(8, 1, null, 0, 0, { memo: '중간고사 범위 복습' }); R(8, 3, null, 0, 0, { memo: '중간고사' }); R(9, 1, p4, 4, 4, { memo: '동기화 예제까지' }); R(9, 3, cpu, 1, 1); R(10, 1, cpu, 2, 2, { memo: '라운드 로빈 예제는 시험에 나온다고 하심' }); R(10, 3, cpu, 3, 4);
  os.gr[0].got = 86; os.gr[2].got = 92;
  for (const c of courses) if (c !== os) { c.topics.forEach((m, i) => c.slots.forEach(s => { c.rec[slot(i + 1, s[0])] = { memo: m }; })); c.gr[0].got = { en: 91, di: 78, ds: 88, et: 84, pr: 73 }[c.id]; }
  /* 처음부터 있는 필기: 형광펜, 밑줄, 가림 스티커 */
  cpu.ink[1] = [{ t: 'hl', c: '#ffd83d', w: .034, p: [.093, .311, .548, .311] }, { t: 'tape', c: '#8fd8cc', x: .293, y: .364, w: .074, h: .038 }, { t: 'pen', c: '#e0393e', w: .0035, p: [.319, .472, .34, .4735, .365, .471, .39, .4735, .417, .472] }];
}
const todos = [{ t: '운영체제 5장 복습', d: 0 }, { t: '확률과 통계 연습문제', d: 0 }, { t: '교재 반납', d: 1 }];
let memo = '전공 평점 4.0 넘기기\n장학금 신청 11월 27일까지';

/* 예시 강의계획서: 목표, 평가 비율, 15주 계획. 시험은 8주차와 16주차 수업 날이에요 */
const SYL = {
  os: ['프로세스와 스레드, 스케줄링, 동기화, 메모리 관리의 원리를 이해한다.', [['중간고사', 35], ['기말고사', 35], ['과제', 20], ['출석', 10]], '운영체제 소개, 컴퓨터 구조 복습, 커널과 시스템 호출, 프로세스, 프로세스 통신, 스레드, 스레드 활용, 중간고사, CPU 스케줄링, 라운드 로빈, 동기화, 교착 상태, 메모리 관리, 가상 메모리, 정리'],
  en: ['일상과 토론에서 자기 생각을 영어로 말한다.', [['중간 발표', 30], ['기말 발표', 30], ['과제', 20], ['출석', 20]], '자기소개, 취미 말하기, 길 묻기, 주문하기, 약속 잡기, 전화 영어, 복습, 중간 발표, 의견 말하기, 토론 표현, 찬반 토론, 뉴스 요약, 발표 구성, 발표 연습, 정리'],
  di: ['컴퓨터 과학에 쓰는 논리, 집합, 관계, 그래프를 배운다.', [['중간고사', 40], ['기말고사', 40], ['과제', 10], ['출석', 10]], '명제, 술어와 한정사, 집합, 함수, 수열, 귀납법, 재귀, 중간고사, 관계, 동치 관계, 그래프 기초, 경로와 연결, 트리, 그래프 색칠, 정리'],
  ds: ['자료구조의 원리를 배우고 직접 구현한다.', [['중간고사', 30], ['기말고사', 30], ['실습 과제', 30], ['출석', 10]], '배열, 연결 리스트, 스택, 큐, 재귀, 정렬, 복습, 중간고사, 트리, 이진 탐색 트리, 균형 트리, 힙, 해시, 그래프, 정리'],
  et: ['주요 윤리 이론을 배우고 현대 사회의 문제에 적용한다.', [['중간고사', 30], ['기말고사', 30], ['토론', 20], ['출석', 20]], '윤리란 무엇인가, 공리주의, 의무론, 덕 윤리, 정의, 자유, 복습, 중간고사, 환경 윤리, 정보 윤리, 생명 윤리, 직업 윤리, 인공지능과 윤리, 토론 발표, 정리'],
  pr: ['확률의 개념과 통계적 추론의 기초를 익힌다.', [['중간고사', 40], ['기말고사', 40], ['과제', 10], ['출석', 10]], '표본공간, 확률의 성질, 조건부 확률, 독립, 확률변수, 기댓값, 분산, 중간고사, 이항분포, 정규분포, 표본분포, 추정, 가설검정, 회귀, 정리']
};
const examsOf = c => { const [, g] = SYL[c.id], a = c.slots[c.slots.length - 1][0], b = c.slots[0][0]; return [[g[0][0], dayOf(8, a)], [g[1][0], dayOf(16, b)]]; };
const mdw = d => md(d) + '(' + DN[(d.getDay() + 6) % 7] + ')';

/* ---------- 계산 ---------- */
const sessions = c => {
  const out = [];
  for (let w = 1; w <= 15; w++) for (const [d, tm] of c.slots) out.push({ w, d, tm, key: slot(w, d), date: dayOf(w, d) });
  for (const x of c.ex) out.push(x);
  return out.sort((a, b) => a.date - b.date);
};
const pagesOf = f => f.pages.length;
const far = (c, f) => Math.max(0, ...Object.values(c.rec).filter(r => r.f === f.id && !r.off).map(r => r.b || 0));
const absN = c => Object.values(c.rec).filter(r => r.abs && !r.off).length;
const GP = [['A+', 4.5, 95], ['A0', 4, 90], ['B+', 3.5, 85], ['B0', 3, 80], ['C+', 2.5, 75], ['C0', 2, 70], ['D+', 1.5, 65], ['D0', 1, 60], ['F', 0, 0]];
const fmt = v => String(Math.round(v * 10) / 10);
function score(c) {
  let got = 0, ref = 0, left = 0;
  for (const g of c.gr) {
    const r = g.att ? Math.max(0, g.w - absN(c)) / g.w : g.got === '' ? null : Math.min(1, g.got / g.max);
    if (r == null) left += g.w; else { got += g.w * r; ref += g.w; }
  }
  return { got, ref, left, proj: ref ? got / ref * 100 : 0 };
}
const gpa = () => { let s = 0, n = 0; for (const c of courses) { const g = GP.find(x => x[0] === c.fin); if (g) { s += g[1] * c.cr; n += c.cr; } } return n ? (Math.floor(s / n * 100) / 100).toFixed(2) : '—'; };

/* ---------- 해 보기 목록 ---------- */
const done = new Set();
function did(k) {
  if (done.has(k)) return; done.add(k);
  const b = document.querySelector('[data-do="' + k + '"]'); if (!b) return;
  b.classList.add('ok'); b.querySelector('.st').textContent = ' (해 봤어요)';
}

/* ---------- 화면 ---------- */
let openSyl = false, timer = 0, clean = null;
const go = p => { location.hash = '#/' + p; };
const crumbs = (...L) => h('nav', { className: 'crumb', 'aria-label': '폴더 위치' }, L.map(([t, p], i) => [i ? h('span', { 'aria-hidden': 'true' }, '›') : null, p == null ? h('span', { 'aria-current': 'page' }, t) : h('a', { href: '#/' + p }, t)]));

function side(cur) {
  return h('nav', { className: 'sb', 'aria-label': '체험판 폴더' },
    h('div', { className: 'me' }, h('i', {}, '하'), h('b', {}, '하늘')),
    h('a', { href: '#/', className: 'sf' + (cur === '' ? ' on' : ''), 'aria-current': cur === '' ? 'page' : null }, '2026년 2학기'),
    courses.map(c => h('a', { href: '#/' + c.id, className: cur === c.id ? 'on' : '', 'aria-current': cur === c.id ? 'page' : null }, h('i', { style: '--c:' + c.c }), c.n)));
}

function semester() {
  const clock = h('span', { className: 'hms' });
  const tick = () => { const s = Math.floor((END - now()) / 1000); clock.textContent = Math.floor(s / 3600) + '시간 ' + Math.floor(s % 3600 / 60) + '분 ' + s % 60 + '초'; };
  tick(); timer = setInterval(tick, 1000);
  const pos = (new Date(2026, 10, 10) - START) / DAY / 112 * 100;
  const today = courses.flatMap(c => c.slots.filter(s => s[0] === 1).map(s => [s[1], c])).sort((a, b) => parseInt(a[0]) - parseInt(b[0]));
  const ul = h('ul', { className: 'todo' });
  const draw = () => {
    ul.textContent = '';
    for (const t of todos.slice().sort((a, b) => a.d - b.d)) ul.append(h('li', { className: t.d ? 'done' : '' },
      h('button', { type: 'button', className: 'ck', role: 'checkbox', 'aria-checked': String(!!t.d), 'aria-label': t.t, onclick: () => { t.d = t.d ? 0 : 1; draw(); did('todo'); } }, ico('check')),
      h('span', {}, t.t), h('button', { type: 'button', className: 'del', 'aria-label': t.t + ' 삭제', onclick: () => { todos.splice(todos.indexOf(t), 1); draw(); } }, ico('x'))));
    if (!todos.length) ul.append(h('li', { className: 'none' }, '아직 할 일이 없어요.'));
  };
  draw();
  const inp = h('input', { type: 'text', placeholder: '+ 할 일을 적고 엔터', maxLength: 60, 'aria-label': '새 할 일' });
  const g = gpa();
  return [side(''), h('div', { className: 'vw' },
    h('section', { className: 'hero1' },
      h('div', { className: 'l' }, crumbs(['2026년 2학기']), h('h2', { tabIndex: -1 }, '2026년 2학기'), h('p', { className: 'dd' }, '종강 ', h('b', {}, 'D-40'), ' ', clock)),
      h('div', { className: 'gpa' }, h('span', {}, h('b', {}, g), h('small', {}, '/ 4.5')), h('span', {}, h('b', {}, String(courses.reduce((a, c) => a + c.cr, 0))), h('small', {}, '학점')), h('span', {}, h('b', {}, String(courses.length)), h('small', {}, '과목'))),
      h('div', { className: 'bar', role: 'img', 'aria-label': '16주 중 ' + WEEK + '주차' }, h('i', { style: 'width:' + pos + '%' }), h('em', { style: 'left:' + pos + '%' }, h('span', {}, WEEK + '주차')), h('u', { style: 'left:47%' }, '중간'), h('u', { style: 'left:97%' }, '기말')),
      h('p', { className: 'tdy' }, h('span', {}, '오늘 수업'), today.map(([t, c]) => h('a', { href: '#/' + c.id, style: '--c:' + c.c }, t + ' ' + c.n)))),
    h('div', { className: 'g2' },
      h('div', { className: 'col' },
        h('section', { className: 'pn' }, h('h3', {}, 'To-Do List'), ul, h('form', { onsubmit: e => { e.preventDefault(); const v = inp.value.trim(); if (!v) return; todos.unshift({ t: v, d: 0 }); inp.value = ''; draw(); did('todo'); } }, inp, h('button', { type: 'submit', className: 'b pri' }, '추가'))),
        h('section', { className: 'pn' }, h('h3', {}, 'Memo'), h('textarea', { value: memo, rows: 4, 'aria-label': '학기 메모', oninput: e => { memo = e.target.value; } }))),
      h('div', { className: 'books' }, courses.map(c => h('a', { href: '#/' + c.id, className: 'book', style: '--c:' + c.c }, h('small', {}, c.k), h('b', {}, c.n), h('span', {}, c.cr + '학점'))))))];
}

const mode = {};
let scrollKeep = null;
function course(c) {
  const files = h('section', { className: 'pn fl' }), left = h('section', { className: 'pn pg' });
  const drawFiles = () => {
    files.textContent = ''; files.append(h('h3', {}, '강의자료'));
    for (const f of c.files) {
      const r = f.k === 'note' && !f.blank ? far(c, f) : 0, n = f.k === 'note' ? pagesOf(f) : 0;
      files.append(h('a', { className: 'fi k-' + f.k, href: '#/' + c.id + '/' + f.id }, ico(f.k), h('b', {}, f.n),
        f.k === 'doc' ? h('span', { className: 'up' }, '문서') : f.blank ? h('span', { className: 'up' }, '필기') : [h('span', { className: 'br' + (r >= n ? ' full' : '') }, h('i', { style: 'width:' + r / n * 100 + '%' })), h('span', { className: 'up' }, r >= n ? '다 나감' : r ? 'p.' + r + '까지 · ' + n + '쪽' : '아직 · ' + n + '쪽')]));
    }
    const mkf = k => { const m = c.files.filter(f => f.blank && f.k === k).length + 1, f = k === 'note' ? { id: uid(), k, n: '새 필기 ' + m, blank: 1, pages: [{}, {}, {}], ink: {} } : { id: uid(), k, n: '새 문서 ' + m, blank: 1, html: '<h1>제목</h1><p><br></p>' }; c.files.push(f); go(c.id + '/' + f.id); };
    files.append(h('div', { className: 'mkn' }, h('button', { type: 'button', className: 'b', onclick: () => mkf('note') }, ico('plus'), '새 필기'), h('button', { type: 'button', className: 'b', onclick: () => mkf('doc') }, ico('plus'), '새 문서')));
  };
  const list = h('div', { className: 'ses' }), box = h('div', { className: 'gb' });
  const drawList = () => {
    const keep = list.scrollTop, had = list.childElementCount; list.textContent = ''; let wk = 0;
    for (const s of sessions(c)) {
      const r = c.rec[s.key] || {}, f = r.f && c.files.find(x => x.id === r.f), t = s.date.getTime(), T = new Date(2026, 10, 10).getTime(), isT = t === T;
      const txt = r.off ? '휴강' : f ? f.n + ' p.' + r.a + (r.b > r.a ? '–' + r.b : '') : r.memo || (isT ? '오늘 수업' : t < T ? '기록 없음' : '예정');
      list.append(h('div', { className: 'sr' + (isT ? ' now' : '') + (t > T ? ' fu' : '') }, h('span', { className: 'wk' }, s.w !== wk ? [h('b', {}, String(s.w)), '주차'] : null),
        h('button', { type: 'button', className: r.off ? 'off' : r.abs ? 'abs' : (f || r.memo) ? 'dn' : '', 'data-k': s.key, onclick: () => edit(c, s, () => { drawList(); drawFiles(); }) }, h('span', { className: 'tx' }, h('b', {}, txt), h('small', {}, md(s.date) + '(' + DN[(s.date.getDay() + 6) % 7] + ') ' + s.tm)),
          r.off ? h('em', { className: 'o' }, '휴강') : r.abs ? h('em', { className: 'a' }, '결석') : null, s.ex ? h('em', { className: 'x' }, '보강') : null, isT ? h('em', { className: 't' }, '오늘') : null)));
      wk = s.w;
    }
    if (had) list.scrollTop = keep; else requestAnimationFrame(() => { const n = list.querySelector('.now') || list.querySelector('.fu'); if (n) list.scrollTop = Math.max(0, n.offsetTop - 70); });
  };
  const drawGrade = () => {
    box.textContent = '';
    const big = h('b'), sub = h('small'), need = h('div', { className: 'need' }), rows = h('div', { className: 'gt' });
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 200 108'); svg.setAttribute('aria-hidden', 'true');
    const arc = cl => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', 'M16 100 A84 84 0 0 1 184 100'); p.setAttribute('pathLength', 100); p.setAttribute('class', cl); svg.append(p); return p; };
    arc('bg'); const lost = arc('lost'), fg = arc('fg');
    const cells = [];
    const calc = () => {
      const S = score(c); big.textContent = fmt(S.got); const g = GP.find(x => S.proj >= x[2]);
      sub.textContent = S.left ? '이 흐름이면 ' + fmt(S.proj) + '점, 예상 ' + g[0] : '100점 중, 예상 ' + g[0];
      fg.setAttribute('stroke-dasharray', S.got + ' 200'); lost.setAttribute('stroke-dasharray', S.ref + ' 200');
      cells.forEach(([e, g2]) => { e.textContent = g2.att ? fmt(Math.max(0, g2.w - absN(c))) : g2.got === '' ? '—' : fmt(g2.w * Math.min(1, g2.got / g2.max)); });
      need.textContent = '';
      if (S.left) {
        need.append(h('h4', {}, '남은 시험에서 필요한 점수'), h('div', {}, [70, 80, 90].map(t => { const n = (t - S.got) / S.left * 100; return h('p', {}, h('small', {}, '총점 ' + t), h('b', { className: n > 100 || n <= 0 ? 's' : '' }, n <= 0 ? '이미 넘었어요' : n > 100 ? '어려워요' : Math.ceil(n) + '점'), h('span', {}, h('i', { className: n <= 60 ? 'ok' : n <= 85 ? 'mid' : 'hard', style: 'width:' + Math.max(0, Math.min(100, n)) + '%' }))); })));
      }
    };
    for (const g of c.gr) {
      const pt = h('b'); cells.push([pt, g]);
      rows.append(h('div', {}, h('span', {}, g.n, h('small', {}, g.w + '%')), g.att ? h('span', { className: 'ab' }, '결석 ' + absN(c) + '회') : h('label', {}, h('input', { type: 'number', min: 0, max: 100, inputMode: 'decimal', value: g.got, placeholder: '점수', 'aria-label': g.n + ' 점수, 100점 만점', oninput: e => { const v = e.target.value; g.got = v === '' ? '' : Math.max(0, Math.min(100, +v || 0)); calc(); did('grade'); } }), '/ 100'), pt));
    }
    const sel = h('select', { 'aria-label': '최종 성적', onchange: e => { c.fin = e.target.value; } }, h('option', { value: '' }, '아직 없음'), GP.map(x => h('option', { value: x[0] }, x[0]))); sel.value = c.fin;
    box.append(h('div', { className: 'gz', 'aria-live': 'polite' }, svg, big, sub), rows, need, h('label', { className: 'fin' }, '최종 성적', sel)); calc();
  };
  const tabs = h('div', { className: 'seg', role: 'group', 'aria-label': '진도와 성적' }), addB = h('button', { type: 'button', className: 'ad', onclick: () => { const i = c.ex.length, s = { ex: 1, w: WEEK, d: 4, tm: '13:00', key: 'x' + uid(), date: new Date(2026, 10, 13 + i * 7) }; s.w += i; c.ex.push(s); edit(c, s, ok => { if (!ok) c.ex.splice(c.ex.indexOf(s), 1); drawList(); drawFiles(); }); } }, '+ 보강·추가 수업');
  const setM = m => { mode[c.id] = m; tabs.querySelectorAll('button').forEach(b => { const on = b.dataset.m === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }); list.hidden = addB.hidden = m !== 'p'; box.hidden = m !== 'g'; if (m === 'g') drawGrade(); };
  for (const [m, t] of [['p', '진도'], ['g', '성적']]) tabs.append(h('button', { type: 'button', 'data-m': m, onclick: () => setM(m) }, t));
  left.append(tabs, addB, list, box); drawList(); drawFiles(); setM(mode[c.id] || 'p');
  return [side(c.id), h('div', { className: 'vw' },
    h('section', { className: 'hero2', style: '--c:' + c.c }, crumbs(['2026년 2학기', ''], [c.n]), h('h2', { tabIndex: -1 }, c.n), h('p', {}, c.cr + '학점 ' + c.k + ' · ' + c.slots.map(s => DN[s[0]] + ' ' + s[1]).join(' · ') + ' · ' + c.room),
      c.exam ? h('p', { className: 'exs' }, c.exam.map(([n, d]) => { const k = Math.round((d - new Date(2026, 10, 10)) / DAY); return h('span', {}, n + ' ' + mdw(d) + (k > 0 ? ' D-' + k : '')); })) : null,
      h('button', { type: 'button', className: 'syb', 'aria-haspopup': 'dialog', onclick: () => syllabus(c) }, h('i', { 'aria-hidden': 'true' }, h('b'), h('b'), h('b'), h('b')), h('span', {}, h('small', {}, '강의계획서'), '눌러서 열기'))),
    h('div', { className: 'g2 c' }, left, files))];
}

/* 강의계획서 */
function dialog(cls, label, ...kids) {
  const D = h('dialog', { className: 'dlg ' + cls, 'aria-label': label }, kids);
  D.addEventListener('close', () => D.remove()); D.addEventListener('click', e => { if (e.target === D) D.close(); });
  root.append(D); D.showModal(); return D;
}
function syllabus(c) {
  did('syl');
  const [goal, gr, plan] = SYL[c.id], ex = examsOf(c), row = (t, L) => h('tr', {}, L.map(x => h(t, {}, x)));
  const D = dialog('syl', c.n + ' 강의계획서',
    h('header', {}, h('h3', {}, c.n + ' 강의계획서'), h('button', { type: 'button', className: 'b pri', onclick: () => { D.close(); readSyl(c); } }, '성적·시험 읽기'), h('button', { type: 'button', className: 'tl', 'aria-label': '닫기', onclick: () => D.close() }, ico('x'))),
    h('div', { className: 'desk', tabIndex: 0, role: 'region', 'aria-label': '강의계획서 내용' }, h('div', { className: 'paper' },
      h('h1', {}, '2026학년도 2학기 강의계획서'),
      h('table', {}, h('tbody', {}, h('tr', {}, h('th', {}, '과목명'), h('td', {}, c.n), h('th', {}, '학점'), h('td', {}, c.cr + '학점 (' + c.k + ')')), h('tr', {}, h('th', {}, '강의 시간'), h('td', {}, c.slots.map(s => DN[s[0]] + ' ' + s[1]).join(', ')), h('th', {}, '강의실'), h('td', {}, c.room)))),
      h('h2', {}, '1. 수업 목표'), h('p', {}, goal),
      h('h2', {}, '2. 성적 평가'), h('table', {}, h('tbody', {}, row('th', gr.map(g => g[0]).concat('합계')), row('td', gr.map(g => g[1] + '%').concat('100%')))),
      h('h2', {}, '3. 시험 일정'), ex.map(([n, d]) => h('p', {}, n + ' ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일')),
      h('h2', {}, '4. 주차별 계획'), h('table', { className: 'plan' }, h('tbody', {}, row('th', ['주차', '내용']), plan.split(', ').map((t, i) => row('td', [String(i + 1), t])), row('td', ['16', ex[1][0]]))))));
}
function readSyl(c) {
  const items = SYL[c.id][1].map(([n, w]) => ({ n, w })), ex = examsOf(c), sum = h('span', { className: 'sm', 'aria-live': 'polite' });
  const upd = () => { const t = items.reduce((a, x) => a + x.w, 0); sum.textContent = '합계 ' + fmt(t) + '%'; sum.classList.toggle('bad', t !== 100); okB.disabled = t !== 100 && cg.checked; };
  const cg = h('input', { type: 'checkbox', checked: true, onchange: () => upd() }), ce = h('input', { type: 'checkbox', checked: true });
  const okB = h('button', { type: 'submit', className: 'b pri' }, '넣기');
  const D = dialog('', '강의계획서에서 찾은 내용', h('form', { method: 'dialog', onsubmit: e => {
    e.preventDefault();
    if (cg.checked) { const old = c.gr; c.gr = items.filter(x => x.w > 0).map((x, i) => { const o = old.find(q => q.n === x.n) || (i < 2 ? old[i] : null); return x.n === '출석' ? { n: x.n, w: x.w, att: 1 } : { n: x.n, w: x.w, max: 100, got: o && !o.att ? o.got : '' }; }); mode[c.id] = 'g'; }
    if (ce.checked) c.exam = ex;
    D.close(); render(true);
  } }, h('h3', {}, '강의계획서에서 찾은 내용'), h('p', { className: 'wh' }, '고친 뒤 넣을 것만 골라 주세요.'),
    h('div', { className: 'rd' }, h('label', {}, cg, h('b', {}, '성적 반영 비율'), sum), items.map(x => h('div', {}, h('span', {}, x.n), h('input', { type: 'number', min: 0, max: 100, inputMode: 'numeric', value: x.w, 'aria-label': x.n + ' 비율', oninput: e => { x.w = Math.max(0, Math.min(100, +e.target.value || 0)); upd(); } }), '%'))),
    h('div', { className: 'rd' }, h('label', {}, ce, h('b', {}, '시험 날짜')), ex.map(([n, d]) => h('div', {}, h('span', {}, n), h('b', {}, mdw(d))))),
    h('div', { className: 'rw' }, h('button', { type: 'button', className: 'b', onclick: () => D.close() }, '취소'), okB)));
  upd();
}

/* 진도 적기 */
function edit(c, s, after) {
  const r = Object.assign({ f: '', a: 0, b: 0, memo: '' }, c.rec[s.key]), notes = c.files.filter(f => f.k === 'note');
  if (!c.rec[s.key]) {
    const prev = sessions(c).filter(x => x.date < s.date && c.rec[x.key] && c.rec[x.key].f && !c.rec[x.key].off).pop();
    if (prev) { const q = c.rec[prev.key], f = notes.find(x => x.id === q.f); if (f && q.b < pagesOf(f)) { r.f = q.f; r.a = r.b = q.b + 1; } }
  }
  let st = r.off ? 'off' : r.abs ? 'abs' : '', ok = false;
  const sF = h('select', { 'aria-label': '강의자료' }, h('option', { value: '' }, '자료 없음'), notes.map(f => h('option', { value: f.id }, f.n))); sF.value = r.f || '';
  const sA = h('select', { 'aria-label': '시작 쪽' }), sB = h('select', { 'aria-label': '끝 쪽' });
  const fill = () => { const f = notes.find(x => x.id === sF.value), n = f ? pagesOf(f) : 0; for (const [e, v] of [[sA, r.a], [sB, r.b]]) { e.textContent = ''; for (let i = 1; i <= n; i++) e.append(h('option', { value: i }, String(i))); e.disabled = !n; if (n) e.value = v && v <= n ? v : 1; } };
  fill(); sF.onchange = () => { r.a = r.b = 1; fill(); }; sA.onchange = () => { if (+sB.value < +sA.value) sB.value = sA.value; }; sB.onchange = () => { if (+sB.value < +sA.value) sA.value = sB.value; };
  const m = h('textarea', { rows: 3, value: r.memo || '', placeholder: '예: 다음 시간 퀴즈', maxLength: 200, 'aria-label': '메모' });
  const seg = h('div', { className: 'seg', role: 'group', 'aria-label': '출결' }), mat = h('div', { className: 'mt' }, h('span', { className: 'lb' }, '나간 강의자료'), sF, h('div', { className: 'pp' }, 'p.', sA, '→ p.', sB));
  const setS = v => { st = v; mat.hidden = v === 'off'; seg.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b.dataset.v === v); b.setAttribute('aria-pressed', String(b.dataset.v === v)); }); };
  for (const [v, t] of [['', '수업함'], ['abs', '결석'], ['off', '휴강']]) seg.append(h('button', { type: 'button', 'data-v': v, onclick: () => setS(v) }, t));
  setS(st);
  const f0 = r.f && c.rec[s.key] && notes.find(x => x.id === r.f);
  const D = h('dialog', { className: 'dlg', 'aria-labelledby': 'dlgT' }, h('form', { method: 'dialog', onsubmit: e => {
    e.preventDefault(); ok = true;
    const o = { memo: m.value.trim() }; if (st === 'off') o.off = 1; else { if (st) o.abs = 1; if (sF.value) { o.f = sF.value; o.a = +sA.value; o.b = +sB.value; } }
    if (!o.memo && !o.off && !o.abs && !o.f) delete c.rec[s.key]; else c.rec[s.key] = o;
    did('prog'); D.close();
  } }, h('h3', { id: 'dlgT' }, s.ex ? '보강 수업' : '진도 적기'), h('p', { className: 'wh' }, s.w + '주차 · ' + md(s.date) + '(' + DN[(s.date.getDay() + 6) % 7] + ') ' + s.tm), seg, mat, h('div', { className: 'mt' }, h('span', { className: 'lb' }, '메모'), m),
    f0 && !r.off ? h('button', { type: 'button', className: 'b op', onclick: () => { D.close(); go(c.id + '/' + f0.id + '/' + r.a); } }, '이 쪽에서 자료 열기') : null,
    h('div', { className: 'rw' }, h('button', { type: 'button', className: 'b', onclick: () => D.close() }, '취소'), h('button', { type: 'submit', className: 'b pri' }, '저장'))));
  D.addEventListener('close', () => { D.remove(); after(ok); const b = root.querySelector('[data-k="' + s.key + '"]'); if (b) b.focus({ preventScroll: true }); });
  D.addEventListener('click', e => { if (e.target === D) D.close(); });
  root.append(D); D.showModal();
}

/* ---------- 필기 ---------- */
const PENS = ['#22262e', '#2f5bd3', '#e0393e', '#2c8a4b'], HLS = ['#ffd83d', '#7ddc8a', '#ff9ec4', '#8ecbff'], TPS = ['#8fd8cc', '#ffd95a', '#f6a9c6', '#c7b8f5'];
const TN = { pen: '펜', hl: '형광펜', tape: '가림 스티커', er: '지우개' }, CN = { '#22262e': '검정', '#2f5bd3': '파랑', '#e0393e': '빨강', '#2c8a4b': '초록', '#ffd83d': '노랑', '#7ddc8a': '연두', '#ff9ec4': '분홍', '#8ecbff': '하늘', '#8fd8cc': '민트', '#ffd95a': '노랑', '#f6a9c6': '분홍', '#c7b8f5': '보라' };
const tool = { t: 'pen', pen: PENS[2], hl: HLS[0], tape: TPS[0], w: 1 };
function note(c, f, pg) {
  let p = Math.max(0, Math.min(f.pages.length - 1, (pg || 1) - 1)), cur = null; const hist = [];
  const ink = () => f.ink[p] || (f.ink[p] = []);
  const c1 = h('canvas', { className: 'mul' }), c2 = h('canvas'), tp = h('div', { className: 'tps' }), body = h('div', { className: 'sl' }), page = h('div', { className: 'page' }, body, c1, c2, tp), stage = h('div', { className: 'stg' }, page);
  const cnt = h('span', { className: 'cnt', 'aria-live': 'polite' }), bar = h('div', { className: 'tb', role: 'toolbar', 'aria-label': '필기 도구' });
  const save = () => { hist.push([p, JSON.stringify(ink())]); if (hist.length > 60) hist.shift(); };
  const line = (x, s, W) => {
    const P = s.p; x.strokeStyle = s.c; x.lineWidth = s.w * W; x.lineCap = s.t === 'hl' ? 'butt' : 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(P[0] * W, P[1] * W);
    if (P.length < 4) x.lineTo(P[0] * W + .1, P[1] * W);
    else { for (let i = 2; i < P.length - 2; i += 2) x.quadraticCurveTo(P[i] * W, P[i + 1] * W, (P[i] + P[i + 2]) / 2 * W, (P[i + 1] + P[i + 3]) / 2 * W); x.lineTo(P[P.length - 2] * W, P[P.length - 1] * W); }
    x.stroke();
  };
  const tape = (s, live) => h(live ? 'div' : 'button', { className: 'tape', type: live ? null : 'button', style: `left:${s.x * 100}%;top:${s.y * 100 / .729}%;width:${s.w * 100}%;height:${s.h * 100 / .729}%;--c:${s.c}`, 'aria-label': live ? null : '가림 스티커, 눌러서 떼거나 붙이기', 'aria-expanded': live ? null : String(!!s.o), onclick: live ? null : e => { if (tool.t === 'er') { save(); f.ink[p] = ink().filter(q => q !== s); paint(); } else { s.o = s.o ? 0 : 1; e.currentTarget.setAttribute('aria-expanded', String(!!s.o)); } } });
  const paint = () => {
    const W = c2.width, a = c1.getContext('2d'), b = c2.getContext('2d'); a.clearRect(0, 0, W, c1.height); b.clearRect(0, 0, W, c2.height); tp.textContent = '';
    for (const s of cur ? ink().concat([cur]) : ink()) { if (s.t === 'tape') tp.append(tape(s, s === cur)); else line(s.t === 'hl' ? a : b, s, W); }
  };
  const fit = () => {
    const r = stage.getBoundingClientRect(), w = Math.max(200, Math.min(r.width - 24, (r.height - 24) / .729)); page.style.width = w + 'px'; page.style.height = w * .729 + 'px';
    const d = Math.min(3, devicePixelRatio || 1); for (const x of [c1, c2]) { x.width = Math.round(w * d); x.height = Math.round(w * .729 * d); } paint();
  };
  const show = () => {
    const g = f.pages[p]; body.textContent = ''; page.classList.toggle('grid', !g.t);
    if (g.t) body.append(h('h3', {}, g.t), h('ul', {}, g.b.map(b => h('li', {}, b))), h('span', { className: 'no' }, String(p + 1)));
    cnt.textContent = (p + 1) + ' / ' + f.pages.length; pv.disabled = p === 0; nx.disabled = p === f.pages.length - 1; paint();
  };
  const at = e => { const r = page.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.width]; };
  const erase = (x, y) => {
    const near = s => { if (s.t === 'tape') return x > s.x && x < s.x + s.w && y > s.y && y < s.y + s.h; const R = .012 + s.w / 2, P = s.p; for (let i = 0; i < P.length - 1; i += 2) { const j = Math.min(i + 2, P.length - 2), dx = P[j] - P[i], dy = P[j + 1] - P[i + 1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - P[i]) * dx + (y - P[i + 1]) * dy) / L)) : 0; if (Math.hypot(x - P[i] - dx * t, y - P[i + 1] - dy * t) < R) return true; } return false; };
    const a = ink(), b = a.filter(s => !near(s)); if (b.length !== a.length) { f.ink[p] = b; paint(); }
  };
  let pid = null, before = '';
  c2.addEventListener('pointerdown', e => {
    if (pid != null || e.button > 0) return; e.preventDefault(); pid = e.pointerId; c2.setPointerCapture(pid); const [x, y] = at(e); before = JSON.stringify(ink());
    if (tool.t === 'er') { erase(x, y); cur = null; }
    else if (tool.t === 'tape') { cur = { t: 'tape', c: tool.tape, x, y, w: 0, h: 0, x0: x, y0: y }; }
    else cur = { t: tool.t, c: tool[tool.t], w: tool.t === 'hl' ? .034 : .0035 * tool.w, p: [x, y] };
    paint();
  });
  c2.addEventListener('pointermove', e => {
    if (e.pointerId !== pid) return;
    for (const q of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) {
      const [x, y] = at(q); if (tool.t === 'er') { erase(x, y); continue; } if (!cur) continue;
      if (cur.t === 'tape') { cur.x = Math.min(x, cur.x0); cur.y = Math.min(y, cur.y0); cur.w = Math.abs(x - cur.x0); cur.h = Math.abs(y - cur.y0); }
      else if (cur.t === 'hl' && Math.abs(y - cur.p[1]) < .03) cur.p = [cur.p[0], cur.p[1], x, cur.p[1]];
      else cur.p.push(x, y);
    }
    if (cur) paint();
  });
  const up = e => {
    if (e.pointerId !== pid) return; pid = null; const s = cur; cur = null;
    if (s && e.type !== 'pointercancel') { if (s.t === 'tape') { delete s.x0; delete s.y0; if (s.w > .012 && s.h < .012) { s.y -= .02; s.h = .04; } if (s.w > .012) ink().push(s); } else ink().push(s); }
    if (JSON.stringify(ink()) !== before) { hist.push([p, before]); did('ink'); } paint();
  };
  c2.addEventListener('pointerup', up); c2.addEventListener('pointercancel', up);
  const undo = () => { const q = hist.pop(); if (!q) return; f.ink[q[0]] = JSON.parse(q[1]); if (q[0] !== p) { p = q[0]; show(); } else paint(); };
  const drawBar = focus => {
    bar.textContent = '';
    for (const t of ['pen', 'hl', 'tape', 'er']) bar.append(h('button', { type: 'button', className: 'tl' + (tool.t === t ? ' on' : ''), 'data-t': t, 'aria-pressed': String(tool.t === t), title: TN[t], 'aria-label': TN[t], onclick: () => { tool.t = t; drawBar('[data-t=' + t + ']'); } }, ico(t), h('span', {}, TN[t])));
    if (tool.t !== 'er') bar.append(h('span', { className: 'cs', role: 'group', 'aria-label': TN[tool.t] + ' 색' }, { pen: PENS, hl: HLS, tape: TPS }[tool.t].map(k => h('button', { type: 'button', className: 'cl' + (tool[tool.t] === k ? ' on' : ''), style: '--c:' + k, 'data-c': k, 'aria-label': CN[k], 'aria-pressed': String(tool[tool.t] === k), onclick: () => { tool[tool.t] = k; drawBar('[data-c="' + k + '"]'); } }))));
    if (tool.t === 'pen') bar.append(h('button', { type: 'button', className: 'tl wd', 'data-w': '1', 'aria-label': '펜 굵기 바꾸기, 지금 ' + ['가늘게', '보통', '굵게'][tool.w - 1], onclick: () => { tool.w = tool.w % 3 + 1; drawBar('[data-w]'); } }, h('i', { style: 'width:' + (tool.w * 4 + 2) + 'px;height:' + (tool.w * 4 + 2) + 'px' })));
    if (focus) { const b = bar.querySelector(focus); if (b) b.focus(); }
  };
  const mv = d => { p += d; show(); }, pv = h('button', { type: 'button', className: 'tl', 'aria-label': '앞 쪽', onclick: () => mv(-1) }, ico('back')), nx = h('button', { type: 'button', className: 'tl', 'aria-label': '다음 쪽', onclick: () => mv(1) }, ico('next'));
  const key = e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) { e.preventDefault(); undo(); } };
  addEventListener('keydown', key); const ro = new ResizeObserver(fit); ro.observe(stage); clean = () => { ro.disconnect(); removeEventListener('keydown', key); };
  drawBar(); show();
  return [h('div', { className: 'fv' }, h('header', { className: 'ft' }, h('a', { className: 'tl', href: '#/' + c.id, 'aria-label': c.n + ' 폴더로' }, ico('back')), h('h2', { tabIndex: -1 }, f.n), h('button', { type: 'button', className: 'tl', title: '되돌리기', 'aria-label': '되돌리기', onclick: undo }, ico('undo')), h('div', { className: 'pn2' }, pv, cnt, nx)), bar, stage)];
}

/* ---------- 문서 ---------- */
function doc(c, f) {
  const ed = h('div', { className: 'paper', contentEditable: 'true', role: 'textbox', 'aria-multiline': 'true', 'aria-label': f.n + ' 내용' }); ed.setAttribute('spellcheck', 'false'); ed.innerHTML = f.html;
  const cnt = h('span', { className: 'cnt' }), count = () => { cnt.textContent = ed.textContent.replace(/\s/g, '').length + '자'; };
  const sync = () => { f.html = ed.innerHTML; count(); };
  const cmd = (n, v) => { ed.focus(); document.execCommand(n, false, v); sync(); did('doc'); state(); };
  ed.addEventListener('input', () => { sync(); did('doc'); });
  ed.addEventListener('paste', e => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); });
  ed.addEventListener('drop', e => e.preventDefault());
  const B = (lab, on, cls, q) => { const b = h('button', { type: 'button', className: 'tl ' + (cls || ''), 'data-q': q, onmousedown: e => e.preventDefault(), onclick: on }, lab); return b; };
  const blk = t => () => cmd('formatBlock', document.queryCommandValue('formatBlock').toLowerCase() === t ? 'p' : t);
  const bar = h('div', { className: 'tb', role: 'toolbar', 'aria-label': '문서 도구' }, B('제목', blk('h1'), 't', 'h1'), B('소제목', blk('h2'), 't', 'h2'), B(h('b', {}, '가'), () => cmd('bold'), 't', 'bold'), B(h('u', {}, '가'), () => cmd('underline'), 't', 'underline'),
    B([ico('list'), h('span', {}, '목록')], () => cmd('insertUnorderedList'), '', 'insertUnorderedList'), B([ico('table'), h('span', {}, '표')], () => cmd('insertHTML', '<table><tbody>' + ('<tr>' + '<td><br></td>'.repeat(3) + '</tr>').repeat(3) + '</tbody></table><p><br></p>'), ''), B(ico('undo'), () => cmd('undo'), 'un'));
  bar.querySelector('[data-q=bold]').setAttribute('aria-label', '굵게'); bar.querySelector('[data-q=underline]').setAttribute('aria-label', '밑줄'); bar.lastChild.setAttribute('aria-label', '되돌리기'); bar.querySelector('[data-q=insertUnorderedList]').setAttribute('aria-label', '목록'); bar.lastChild.previousSibling.setAttribute('aria-label', '표 넣기');
  const state = () => { if (!ed.contains(document.getSelection().anchorNode)) return; const v = document.queryCommandValue('formatBlock').toLowerCase(); bar.querySelectorAll('[data-q]').forEach(b => { const q = b.dataset.q, on = q[0] === 'h' ? v === q : document.queryCommandState(q); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }); };
  document.addEventListener('selectionchange', state); clean = () => document.removeEventListener('selectionchange', state);
  try { document.execCommand('defaultParagraphSeparator', false, 'p'); } catch (e) { /* 오래된 브라우저 */ }
  count();
  return [h('div', { className: 'fv' }, h('header', { className: 'ft' }, h('a', { className: 'tl', href: '#/' + c.id, 'aria-label': c.n + ' 폴더로' }, ico('back')), h('h2', { tabIndex: -1 }, f.n), h('div', { className: 'pn2' }, cnt)), bar, h('div', { className: 'desk' }, ed))];
}

/* ---------- 이동 ---------- */
function render(user) {
  clearInterval(timer); if (clean) { clean(); clean = null; }
  const a = location.hash.replace(/^#\/?/, '').split('/'), c = byId(a[0] === 'note' || a[0] === 'doc' ? 'os' : a[0]);
  const f = c && (a[0] === 'note' ? cpu : a[0] === 'doc' ? report : c.files.find(x => x.id === a[1])), pg = a[0] === 'note' ? 2 : +a[2];
  root.replaceChildren(...(f ? f.k === 'doc' ? doc(c, f) : note(c, f, pg) : c ? course(c) : semester()));
  if (openSyl && c && !f) { openSyl = false; syllabus(c); return; }
  if (user) { const t = root.querySelector('h2'); if (t) t.focus({ preventScroll: true }); }
}
addEventListener('hashchange', () => { if (/^#(\/|$)/.test(location.hash) || !location.hash) render(true); });
render(false);

const box = document.getElementById('box'), fb = document.getElementById('full');
const full = on => { box.classList.toggle('max', on); document.documentElement.classList.toggle('lock', on); fb.setAttribute('aria-pressed', String(on)); fb.lastChild.textContent = on ? '작게 보기' : '크게 보기'; };
fb.prepend(ico('full')); fb.onclick = () => full(!box.classList.contains('max'));
addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('max') && !root.querySelector('dialog[open]')) full(false); });
document.querySelectorAll('[data-do]').forEach(b => b.addEventListener('click', () => { if (b.dataset.do === 'grade') mode.os = 'g'; if (b.dataset.do === 'prog') mode.os = 'p'; openSyl = b.dataset.do === 'syl'; if (location.hash === b.getAttribute('href')) render(true); if (innerWidth < 721) full(true); else box.scrollIntoView({ block: 'nearest' }); }));
})();
