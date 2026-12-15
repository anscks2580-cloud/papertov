/* ==========================================================================
   페이퍼토브 계약 시스템 — 공용 (관리자 /admin/ · 고객 서명 /sign/ 같이 씀)
   · 저장 방식은 LOTV 계약 시스템과 같습니다 (파이어베이스 Firestore).
   · 페이퍼토브 전용 파이어베이스 프로젝트(papertov-admin)를 씁니다. LOTV·학원과 완전히 따로입니다.
   · 규칙은 홈페이지\페이퍼토브\_규칙배포\규칙_올리기.bat 로 올립니다.
   ========================================================================== */

const PTV_FIREBASE = {
  apiKey: "AIzaSyBj-knazNtfi2x96pIT661qYo4Iuzfqm14",
  authDomain: "papertov-admin.firebaseapp.com",
  projectId: "papertov-admin",
  storageBucket: "papertov-admin.firebasestorage.app",
  messagingSenderId: "1047238598212",
  appId: "1:1047238598212:web:5292c2f25e6c58d9c12611"
};
const PTV_ADMIN_EMAIL = 'admin@papertov.com';
const PTV_COL = {
  contracts: 'ptvContracts',     // 계약서 보관함
  sign: 'ptvSignRequests',       // 고객 서명 링크
  events: 'ptvEvents',           // 달력 일정 (페이퍼토브 · 학원 · 개인)
  settings: 'ptvSettings'        // 공급자 정보 · 입금 계좌
};
const PTV_SIGN_URL = 'https://www.papertov.com/sign/?t=';

/* ── 계약 조건 목록 ──
   계약마다 켜고 끄고, 숫자·선택값을 바꿔서 넣습니다. 문장은 값에 맞춰 자동으로 바뀝니다. */
const PTV_TERMS = [
  // 관리
  { id: 'rev', group: '관리', label: '월 수정 횟수',
    params: [{ k: 'n', type: 'num', def: 2, unit: '회' }],
    text: p => `관리 기간 중 매월 ${p.n}회까지 무료로 수정합니다. (문구·사진 교체, 간단한 배치 조정 수준) 쓰지 않은 횟수는 다음 달로 넘어가지 않습니다.` },
  { id: 'check', group: '관리', label: '정기 점검·상황 확인',
    params: [{ k: 'n', type: 'num', def: 3, unit: '개월' }],
    text: p => `${p.n}개월마다 한 번 사이트·시스템 사용 현황과 오류를 점검하고, 고칠 점과 앞으로의 방향을 함께 확인합니다.` },
  { id: 'free', group: '관리', label: '무료 사용 기간',
    params: [{ k: 'n', type: 'num', def: 3, unit: '개월' }],
    text: p => `오픈일로부터 ${p.n}개월 동안은 월 관리비 없이 사용합니다. 그다음 달부터 월 관리비가 청구됩니다.` },
  { id: 'minTerm', group: '관리', label: '최소 유지 기간',
    params: [{ k: 'n', type: 'num', def: 12, unit: '개월' }],
    text: p => `월 관리 계약은 관리비 청구 시작일로부터 최소 ${p.n}개월 유지를 기준으로 하며, 해지할 때는 1개월 전에 알려 주셔야 합니다.` },
  { id: 'late', group: '관리', label: '관리비 연체',
    params: [{ k: 'n', type: 'num', def: 30, unit: '일' }],
    text: p => `월 관리비가 ${p.n}일 이상 밀리면 수정·점검 등 관리 서비스를 잠시 멈출 수 있으며, 입금이 확인되면 다시 시작합니다.` },
  { id: 'urgent', group: '관리', label: '긴급 오류 대응',
    params: [{ k: 'n', type: 'num', def: 24, unit: '시간' }],
    text: p => `사이트가 열리지 않거나 접수·저장이 안 되는 등 급한 오류는 연락받은 뒤 ${p.n}시간 안에 대응을 시작합니다.` },

  // 제작
  { id: 'drafts', group: '제작', label: '디자인 시안',
    params: [{ k: 'n', type: 'num', def: 2, unit: '안' }, { k: 'm', type: 'num', def: 2, unit: '회 수정' }],
    text: p => `디자인 시안은 ${p.n}안을 제안하며, 시안 확정 전까지 ${p.m}회 수정합니다. 확정 뒤의 큰 디자인 변경은 추가 비용이 생길 수 있습니다.` },
  { id: 'period', group: '제작', label: '작업 기간',
    params: [{ k: 'n', type: 'num', def: 4, unit: '주' }],
    text: p => `작업 기간은 착수일로부터 약 ${p.n}주입니다. 자료 전달이나 확인이 늦어지면 그만큼 일정이 늦춰집니다.` },
  { id: 'material', group: '제작', label: '자료 전달 기한',
    params: [{ k: 'n', type: 'num', def: 7, unit: '일' }],
    text: p => `고객은 착수 후 ${p.n}일 안에 사진·문구·로고 등 필요한 자료를 전달합니다.` },
  { id: 'warranty', group: '제작', label: '무상 하자 보수',
    params: [{ k: 'n', type: 'num', def: 3, unit: '개월' }],
    text: p => `오픈 후 ${p.n}개월 동안 계약 범위 안에서 생긴 오류는 무상으로 고칩니다.` },
  { id: 'extra', group: '제작', label: '추가 기능 비용',
    params: [{ k: 'won', type: 'won', def: 100000, unit: '원' }],
    text: p => `계약 범위에 없는 기능을 더할 때는 기능당 ${won(p.won)}을 따로 받습니다.` },
  { id: 'training', group: '제작', label: '사용법 안내',
    params: [{ k: 'n', type: 'num', def: 1, unit: '회' }],
    text: p => `오픈 때 관리자 화면 사용법을 ${p.n}회 안내하고, 사용 설명 자료를 함께 드립니다.` },

  // 운영
  { id: 'hosting', group: '운영', label: '도메인·서버 비용',
    params: [{ k: 'who', type: 'sel', opts: ['고객', '페이퍼토브'], def: '고객' }],
    text: p => `도메인·서버 등 바깥 서비스 이용료는 ${josa(p.who, '이', '가')} 부담합니다.` },
  { id: 'app', group: '운영', label: '앱 출시',
    params: [{ k: 'who', type: 'sel', opts: ['페이퍼토브', '고객'], def: '페이퍼토브' }, { k: 'won', type: 'won', def: 200000, unit: '원/월' }],
    text: p => `앱은 ${p.who} 개발자 계정으로 앱스토어·플레이스토어에 등록하며, 앱을 포함한 월 관리비는 ${won(p.won)}입니다.` },
  { id: 'backup', group: '운영', label: '데이터 백업',
    params: [{ k: 'n', type: 'num', def: 1, unit: '개월' }],
    text: p => `관리 기간 중 저장된 데이터는 ${p.n}개월마다 백업해 보관합니다.` },
  { id: 'handover', group: '운영', label: '해지 시 자료 넘김',
    params: [],
    text: () => `관리 계약이 끝나면 요청하신 날로부터 14일 안에 저장된 데이터를 내려받을 수 있는 파일로 넘겨 드립니다.` },

  // 권리
  { id: 'owner', group: '권리', label: '권리 관계', params: [],
    text: () => `잔금 입금 후 홈페이지에 들어간 내용·디자인을 쓸 권리는 고객에게 있으며, 프로그램 소스와 관리 시스템의 틀에 대한 권리는 페이퍼토브에 있습니다.` },
  { id: 'portfolio', group: '권리', label: '포트폴리오 사용', params: [],
    text: () => `페이퍼토브는 고객 정보를 가린 형태로 작업 결과물을 포트폴리오에 쓸 수 있습니다.` },
  { id: 'privacy', group: '권리', label: '정보 보호', params: [],
    text: () => `페이퍼토브는 작업 중 알게 된 고객과 고객의 손님 정보를 작업 목적 밖으로 쓰거나 다른 곳에 알리지 않습니다.` },

  // 환불
  { id: 'refund', group: '해지·환불', label: '해지·환불 기준', params: [],
    text: () => `착수 전에 해지하면 착수금을 전액 돌려드립니다. 시안을 받은 뒤에는 착수금은 돌려드리지 않으며, 그 뒤의 해지는 진행된 작업만큼 정산합니다.` },
];
const PTV_TERM_MAP = Object.fromEntries(PTV_TERMS.map(t => [t.id, t]));

/* ── 상품 기본값 ── 고르면 금액·작업 범위·조건이 한 번에 채워집니다 (채운 뒤 자유롭게 고침) */
const T_WEB = ['rev', 'check', 'drafts', 'period', 'material', 'warranty', 'extra', 'hosting', 'late', 'owner', 'portfolio', 'privacy', 'refund'];
const T_SYS = ['rev', 'check', 'free', 'minTerm', 'late', 'urgent', 'period', 'warranty', 'extra', 'training', 'backup', 'handover', 'owner', 'portfolio', 'privacy', 'refund'];
const PTV_PRODUCTS = [
  { id: 'web1', label: '반응형 홈페이지', price: 990000, fee: 50000, terms: T_WEB,
    scope: ['반응형 홈페이지 (컴퓨터·휴대폰)', '기본 페이지 구성', '문의 접수 연결', '네이버·구글 검색 등록'] },
  { id: 'web2', label: '반응형 홈페이지 + 로그인', price: 1490000, fee: 70000, terms: T_WEB,
    scope: ['반응형 홈페이지 (컴퓨터·휴대폰)', '회원 로그인', '문의 접수 연결', '네이버·구글 검색 등록'] },
  { id: 'web3', label: '홈페이지 + 데이터 저장·관리자 기능', price: 1990000, fee: 100000, terms: T_WEB.concat(['backup', 'training']),
    scope: ['반응형 홈페이지 (컴퓨터·휴대폰)', '데이터 저장', '관리자 화면', '네이버·구글 검색 등록'] },
  { id: 'snap', label: '웨딩 스냅 계약 관리 시스템', price: '', fee: '', terms: T_SYS,
    scope: ['계약서 작성', '고객 링크 전송·서명', '보관함 자동 저장', '예식 달력 표시'] },
  { id: 'snapApp', label: '웨딩 스냅 시스템 + 업체 명의 앱', price: '', fee: 200000, terms: T_SYS.concat(['app']),
    scope: ['계약서 작성', '고객 링크 전송·서명', '보관함 자동 저장', '예식 달력 표시', '업체 명의 앱 출시'] },
  { id: 'acaB', label: '학원 관리 시스템 · 베이직', price: '', fee: '', terms: T_SYS,
    scope: ['학원 홈페이지', '상담 신청 접수'] },
  { id: 'acaS', label: '학원 관리 시스템 · 스탠다드', price: '', fee: '', terms: T_SYS,
    scope: ['학원 홈페이지', '상담 신청 접수', '영상 강의', '학생 관리'] },
  { id: 'acaP', label: '학원 관리 시스템 · 프로', price: '', fee: '', terms: T_SYS,
    scope: ['학원 홈페이지', '상담 신청 접수', '영상 강의', '학생 관리', '출결·숙제', '학부모 페이지', '관리자 보고'] },
  { id: 'acaH', label: '학원 관리 시스템 · 하이퍼', price: '', fee: '', terms: T_SYS.concat(['app']),
    scope: ['전체 기능', '원장 페이지', '여러 관 통합 관리', '앱'] },
  { id: 'custom', label: '직접 입력', price: '', fee: '', terms: ['rev', 'check', 'extra', 'owner', 'privacy', 'refund'], scope: [] },
];

/* ── 작은 도구 ── */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function num(v) { const n = Number(String(v == null ? '' : v).replace(/[^\d.-]/g, '')); return isFinite(n) ? n : 0; }
function comma(n) { return num(n).toLocaleString('ko-KR'); }
function won(n) { return comma(n) + '원'; }
function josa(w, a, b) { const c = String(w).charCodeAt(String(w).length - 1); if (c < 0xAC00 || c > 0xD7A3) return w + b; return w + (((c - 0xAC00) % 28) ? a : b); }
function pad2(n) { return String(n).padStart(2, '0'); }
function ymd(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function parseYmd(s) { if (!s) return null; const [y, m, d] = String(s).split('-').map(Number); if (!y) return null; return new Date(y, (m || 1) - 1, d || 1); }
function addMonths(s, n) {
  const d = parseYmd(s); if (!d) return '';
  const day = d.getDate(); const t = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
  t.setDate(Math.min(day, last)); return ymd(t);
}
function addDays(s, n) { const d = parseYmd(s); if (!d) return ''; d.setDate(d.getDate() + n); return ymd(d); }
function prettyDate(s) {
  const d = parseYmd(s); if (!d) return '';
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${'일월화수목금토'[d.getDay()]})`;
}
function shortDate(s) { const d = parseYmd(s); if (!d) return ''; return `${d.getMonth() + 1}/${d.getDate()}(${'일월화수목금토'[d.getDay()]})`; }
function termText(t) {
  const def = PTV_TERM_MAP[t.id];
  if (t.custom || !def) return t.text || '';
  const p = {}; def.params.forEach(x => { p[x.k] = (t.p && t.p[x.k] != null && t.p[x.k] !== '') ? t.p[x.k] : x.def; });
  return def.text(p);
}
function vatText(v) { return v === 'excl' ? '부가세 별도' : v === 'none' ? '부가세 없음' : '부가세 포함'; }

/* ── 계약서 화면 그리기 (고객 서명 화면 · 관리자 인쇄 화면 같이 씀) ──
   view = 링크를 만들 때 계약 내용을 그대로 옮겨 둔 것 */
function renderContractDoc(v, opt) {
  opt = opt || {};
  const s = v.supplier || {}, c = v.client || {};
  const row = (k, val) => val ? `<tr><th>${k}</th><td>${val}</td></tr>` : '';
  const pays = (v.pays || []).filter(p => num(p.amount) > 0);
  const terms = v.terms || [];
  let h = '';
  h += `<header class="doc-hd"><div class="doc-brand">PAPERTOV</div><h1>${esc(v.title || '제작·관리 계약서')}</h1>`;
  h += `<p class="doc-no">계약 번호 ${esc(v.no || '')}${v.createdDate ? ' · 작성일 ' + esc(prettyDate(v.createdDate)) : ''}</p></header>`;

  h += `<section class="doc-sec"><h2>1. 계약 당사자</h2><div class="doc-parties">`;
  h += `<div><h3>제작사</h3><table>${row('상호', esc(s.name || '페이퍼토브'))}${row('대표', esc(s.ceo))}${row('사업자번호', esc(s.bizNo))}${row('연락처', esc(s.tel))}${row('이메일', esc(s.email))}</table></div>`;
  h += `<div><h3>고객</h3><table>${row('상호', esc(c.company))}${row('대표', esc(c.ceo))}${row('담당자', esc(c.manager))}${row('사업자번호', esc(c.bizNo))}${row('연락처', esc(c.tel))}${row('이메일', esc(c.email))}</table></div>`;
  h += `</div></section>`;

  h += `<section class="doc-sec"><h2>2. 작업 내용</h2><table>${row('상품', esc(v.productLabel))}`;
  if (v.schedule && (v.schedule.start || v.schedule.open)) {
    h += row('착수일', esc(prettyDate(v.schedule.start))) + row('오픈 예정일', esc(prettyDate(v.schedule.open)));
  }
  h += `</table>`;
  if ((v.scope || []).length) h += `<ul class="doc-list">${v.scope.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if ((v.addons || []).length) {
    h += `<h3 class="doc-sub">추가 기능</h3><ul class="doc-list">${v.addons.map(a => `<li>${esc(a.name)}${num(a.price) ? ` <b>${won(a.price)}</b>` : ''}</li>`).join('')}</ul>`;
  }
  h += `</section>`;

  h += `<section class="doc-sec"><h2>3. 금액과 지급 일정</h2>`;
  h += `<p class="doc-total">총 제작 금액 <b>${won(v.total)}</b> <span>(${vatText(v.vat)})</span></p>`;
  if (pays.length) {
    h += `<table class="doc-pay"><thead><tr><th>구분</th><th>금액</th><th>지급 시점</th></tr></thead><tbody>`;
    pays.forEach(p => { h += `<tr><td>${esc(p.label)}</td><td>${won(p.amount)}</td><td>${esc(p.cond || '')}${p.due ? `<br><small>${esc(prettyDate(p.due))}까지</small>` : ''}</td></tr>`; });
    h += `</tbody></table>`;
  }
  const m = v.monthly || {};
  if (num(m.fee) > 0) {
    h += `<p class="doc-fee">월 관리비 <b>${won(m.fee)}</b> <span>(${vatText(v.vat)})</span>`;
    if (num(m.freeMonths) > 0) h += ` · 오픈 후 ${num(m.freeMonths)}개월 무료`;
    if (m.payDay) h += ` · 매월 ${esc(m.payDay)}일 결제`;
    h += `</p>`;
  }
  if (v.bank) h += `<p class="doc-bank">입금 계좌 ${esc(v.bank)}</p>`;
  h += `</section>`;

  if (terms.length) {
    h += `<section class="doc-sec"><h2>4. 계약 조건</h2><ol class="doc-terms">`;
    terms.forEach((t, i) => {
      const chk = opt.checkable ? `<label class="t-chk"><input type="checkbox" data-ti="${i}"${opt.checks && opt.checks[i] ? ' checked' : ''}${opt.readonly ? ' disabled' : ''}><span>확인</span></label>` : '';
      h += `<li><div class="t-head"><b>${esc(t.label)}</b>${chk}</div><p>${esc(t.text)}</p></li>`;
    });
    h += `</ol></section>`;
  }
  if (v.special) h += `<section class="doc-sec"><h2>5. 특약 사항</h2><p class="doc-special">${esc(v.special).replace(/\n/g, '<br>')}</p></section>`;
  h += `<section class="doc-sec doc-end"><p>위 내용에 따라 제작사와 고객은 계약을 맺고, 서로 성실히 지키기로 합니다.</p></section>`;
  return h;
}

/* 계약서 화면 공용 스타일 */
const PTV_DOC_CSS = `
.doc{background:#fff;color:#15181D;font-size:14.5px;line-height:1.75;word-break:keep-all}
.doc table{width:100%;border-collapse:collapse}
.doc th,.doc td{text-align:left;vertical-align:top;padding:6px 0;border-bottom:1px solid #EEF0F3}
.doc th{width:86px;color:#59616C;font-weight:500;padding-right:10px}
.doc-hd{text-align:center;padding:8px 0 22px;border-bottom:2px solid #15181D;margin-bottom:8px}
.doc-brand{font-family:'Archivo',sans-serif;letter-spacing:.32em;font-size:12px;color:#2534B5;font-weight:600}
.doc-hd h1{font-family:'Hahmlet',serif;font-weight:500;font-size:23px;margin:8px 0 4px}
.doc-no{font-size:12px;color:#59616C}
.doc-sec{padding:18px 0;border-bottom:1px solid #DDE1E6}
.doc-sec h2{font-size:15px;font-weight:700;margin-bottom:10px}
.doc-sub{font-size:13.5px;margin:12px 0 4px}
.doc-parties{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.doc-parties h3{font-size:13px;color:#2534B5;margin-bottom:4px}
@media (max-width:560px){.doc-parties{grid-template-columns:1fr}}
.doc-list{padding-left:18px;margin-top:8px;list-style:disc}
.doc-list li{margin:2px 0}
.doc-total{font-size:15px;margin-bottom:10px}.doc-total b{font-size:18px}.doc-total span,.doc-fee span{color:#59616C;font-size:12.5px}
.doc-pay th{width:auto;font-size:12.5px}.doc-pay td small{color:#59616C}
.doc-fee,.doc-bank{margin-top:10px}
.doc-terms{padding-left:20px}
.doc-terms li{margin:0 0 12px}
.doc-terms p{color:#2D333B}
.t-head{display:flex;justify-content:space-between;align-items:center;gap:10px}
.t-chk{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;color:#2534B5;white-space:nowrap;cursor:pointer;padding:4px 10px;border:1px solid #CBD1D8;border-radius:99px}
.t-chk input{accent-color:#2534B5;width:16px;height:16px}
.doc-special{white-space:normal}
.doc-end{border-bottom:none;color:#59616C;font-size:13px}
`;

/* ── 파이어베이스 · 로그인 (관리자 화면 공용) ──
   한 번 로그인하면 계약 관리 · 일정 달력 모두 그대로 들어갑니다. */
let ptvAuth = null, ptvDb = null;
function ptvInitFirebase() {
  if (ptvDb || !window.firebase) return ptvDb;
  // 학원 연동 등 이름 붙은 앱이 먼저 있어도, 페이퍼토브 기본 앱은 꼭 만들어 둠
  if (!firebase.apps.some(a => a.name === '[DEFAULT]')) firebase.initializeApp(PTV_FIREBASE);
  if (firebase.auth) ptvAuth = firebase.auth();
  ptvDb = firebase.firestore();
  try { ptvDb.enablePersistence({ synchronizeTabs: true }).catch(() => {}); } catch (e) {}
  return ptvDb;
}
function ptvTs() { return firebase.firestore.FieldValue.serverTimestamp(); }

/* 잠금 화면: <div id="lock"></div> 를 두고 부르면 됩니다 */
function ptvLock(onEnter) {
  ptvInitFirebase();
  const box = document.getElementById('lock');
  box.innerHTML = `
    <div class="lock-in">
      <div class="lock-brand">PAPERTOV</div>
      <p class="lock-sub">관리자</p>
      <input id="lockPw" type="password" placeholder="비밀번호" autocomplete="current-password">
      <button id="lockGo" class="btn btn-blue wide">들어가기</button>
      <p id="lockMsg" class="lock-msg"></p>
      <button id="lockNew" class="lock-new">처음 한 번만: 관리자 계정 만들기</button>
    </div>`;
  const pw = box.querySelector('#lockPw'), msg = box.querySelector('#lockMsg');
  let entered = false;
  const go = () => {
    const v = pw.value.trim(); if (!v) return;
    msg.textContent = '확인 중…';
    ptvAuth.signInWithEmailAndPassword(PTV_ADMIN_EMAIL, v).catch(e => {
      msg.textContent = e.code === 'auth/too-many-requests' ? '시도가 너무 많습니다. 잠시 후 다시 해 주세요.' : '비밀번호가 올바르지 않습니다.';
      pw.value = ''; pw.focus();
    });
  };
  box.querySelector('#lockGo').onclick = go;
  pw.addEventListener('keydown', e => { if (e.key === 'Enter') go(); else msg.textContent = ''; });
  box.querySelector('#lockNew').onclick = () => {
    const v = pw.value.trim();
    if (v.length < 6) { msg.textContent = '위 칸에 쓸 비밀번호(6자 이상)를 먼저 입력하고 눌러 주세요.'; pw.focus(); return; }
    if (!confirm('이 비밀번호로 페이퍼토브 관리자 계정을 만듭니다.\n앞으로 이 비밀번호로 들어갑니다.')) return;
    msg.textContent = '만드는 중…';
    ptvAuth.createUserWithEmailAndPassword(PTV_ADMIN_EMAIL, v).catch(e => {
      msg.textContent = e.code === 'auth/email-already-in-use' ? '관리자 계정이 이미 있습니다. 그 비밀번호로 들어가 주세요.' : '만들기 실패: ' + e.code;
    });
  };
  ptvAuth.onAuthStateChanged(u => {
    if (u && u.email === PTV_ADMIN_EMAIL) {
      box.hidden = true; document.body.classList.add('in');
      if (!entered) { entered = true; onEnter(u); }
    } else {
      box.hidden = false; document.body.classList.remove('in');
      if (u) ptvAuth.signOut();
      setTimeout(() => pw.focus(), 50);
    }
  });
}
function ptvLogout() { if (ptvAuth) ptvAuth.signOut().then(() => location.reload()); }

function ptvToast(t) {
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
  el.textContent = t; el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2600);
}
function ptvCopy(text) {
  const done = () => ptvToast('복사했습니다');
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(done).catch(() => fallback());
  fallback();
  function fallback() { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) { prompt('복사해 주세요', text); } t.remove(); }
}
