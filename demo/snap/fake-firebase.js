/* ═══════════════════════════════════════════════
   페이퍼토브 시연판 — 파이어베이스 대신 이 기기(브라우저) 안에만 저장
   - 실제 서버에 아무것도 저장하지 않음
   - 같은 브라우저의 다른 탭(고객 링크)과는 바로 연동됨
   ═══════════════════════════════════════════════ */
(function () {
  const PREFIX = 'pdemo:';
  const mem = {};                 // 저장 공간이 꽉 찼을 때 쓰는 임시 보관
  const listeners = [];           // { coll, filter, cb }

  /* ─── 시간 값 ─── */
  class Timestamp {
    constructor(ms) { this._ms = ms; this.seconds = Math.floor(ms / 1000); this.nanoseconds = (ms % 1000) * 1e6; }
    toDate() { return new Date(this._ms); }
    toMillis() { return this._ms; }
    static fromDate(d) { return new Timestamp(d.getTime()); }
    static now() { return new Timestamp(Date.now()); }
  }
  const SERVER_TS = { __fv: 'ts' };
  const DELETE = { __fv: 'del' };

  function encode(v) {
    if (v instanceof Timestamp) return { __ts: v._ms };
    if (v instanceof Date) return { __ts: v.getTime() };
    if (Array.isArray(v)) return v.map(encode);
    if (v && typeof v === 'object') { const o = {}; for (const k in v) o[k] = encode(v[k]); return o; }
    return v;
  }
  function decode(v) {
    if (Array.isArray(v)) return v.map(decode);
    if (v && typeof v === 'object') {
      if ('__ts' in v && Object.keys(v).length === 1) return new Timestamp(v.__ts);
      const o = {}; for (const k in v) o[k] = decode(v[k]); return o;
    }
    return v;
  }
  function resolveValues(data, base) {
    const out = Object.assign({}, base || {});
    for (const k in data) {
      const v = data[k];
      if (v && v.__fv === 'del') { delete out[k]; continue; }
      if (v && v.__fv === 'ts') { out[k] = Timestamp.now(); continue; }
      out[k] = v;
    }
    return out;
  }

  /* ─── 저장소 ─── */
  const keyOf = (coll, id) => PREFIX + coll + ':' + id;
  function readDoc(coll, id) {
    const k = keyOf(coll, id);
    if (k in mem) return mem[k];
    try { const s = localStorage.getItem(k); return s ? decode(JSON.parse(s)) : null; } catch (e) { return null; }
  }
  function writeRaw(k, json) {
    try { localStorage.setItem(k, json); delete mem[k]; return; }
    catch (e) {
      // 꽉 찼으면 오래된 계약서 이미지부터 정리하고 다시 시도
      try {
        Object.keys(localStorage).filter(x => x.startsWith(PREFIX + 'contractImages:') && x !== k)
          .forEach(x => localStorage.removeItem(x));
        localStorage.setItem(k, json); delete mem[k]; return;
      } catch (e2) { mem[k] = decode(JSON.parse(json)); }
    }
  }
  function writeDoc(coll, id, data) {
    writeRaw(keyOf(coll, id), JSON.stringify(encode(data)));
    notify(coll);
  }
  function removeDoc(coll, id) {
    const k = keyOf(coll, id);
    delete mem[k];
    try { localStorage.removeItem(k); } catch (e) {}
    notify(coll);
  }
  function listDocs(coll) {
    const out = {};
    const pre = PREFIX + coll + ':';
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(pre)) { try { out[k.slice(pre.length)] = decode(JSON.parse(localStorage.getItem(k))); } catch (e) {} }
      }
    } catch (e) {}
    for (const k in mem) if (k.startsWith(pre)) out[k.slice(pre.length)] = mem[k];
    return out;
  }

  /* ─── 결과 묶음 ─── */
  function docSnap(id, data) {
    return { id, exists: !!data, data: () => (data ? decode(encode(data)) : undefined), get: f => (data ? data[f] : undefined) };
  }
  function querySnap(coll, filter) {
    const all = listDocs(coll);
    const docs = Object.keys(all).filter(id => !filter || filter(all[id])).map(id => docSnap(id, all[id]));
    return { docs, size: docs.length, empty: !docs.length, forEach: fn => docs.forEach(fn) };
  }
  let pending = {};
  function notify(coll) {
    if (pending[coll]) return;
    pending[coll] = true;
    setTimeout(() => {
      delete pending[coll];
      listeners.filter(l => l.coll === coll).forEach(l => { try { l.cb(querySnap(coll, l.filter)); } catch (e) { console.error(e); } });
    }, 0);
  }
  // 다른 탭(고객 링크)에서 바뀐 내용 반영
  window.addEventListener('storage', e => {
    if (!e.key) { [...new Set(listeners.map(l => l.coll))].forEach(notify); return; }
    if (!e.key.startsWith(PREFIX)) return;
    const coll = e.key.slice(PREFIX.length).split(':')[0];
    notify(coll);
  });

  function makeId() { return 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  function DocRef(coll, id) {
    this.id = id; this._coll = coll;
  }
  DocRef.prototype.set = function (data, opt) {
    const base = opt && opt.merge ? readDoc(this._coll, this.id) : null;
    writeDoc(this._coll, this.id, resolveValues(data, base));
    return Promise.resolve();
  };
  DocRef.prototype.update = function (data) {
    const base = readDoc(this._coll, this.id);
    if (!base) return Promise.reject(new Error('문서가 없습니다'));
    writeDoc(this._coll, this.id, resolveValues(data, base));
    return Promise.resolve();
  };
  DocRef.prototype.get = function () { return Promise.resolve(docSnap(this.id, readDoc(this._coll, this.id))); };
  DocRef.prototype.delete = function () { removeDoc(this._coll, this.id); return Promise.resolve(); };
  DocRef.prototype.onSnapshot = function (cb) {
    const self = this;
    const l = { coll: this._coll, filter: null, cb: () => cb(docSnap(self.id, readDoc(self._coll, self.id))) };
    listeners.push(l); setTimeout(l.cb, 0);
    return () => listeners.splice(listeners.indexOf(l), 1);
  };

  function Query(coll, filter) { this._coll = coll; this._filter = filter; }
  Query.prototype.where = function (f, op, v) {
    const prev = this._filter;
    const test = d => {
      const x = d[f];
      switch (op) {
        case '==': return x === v; case '!=': return x !== v;
        case '<': return x < v; case '<=': return x <= v;
        case '>': return x > v; case '>=': return x >= v;
        case 'in': return (v || []).includes(x);
        case 'array-contains': return Array.isArray(x) && x.includes(v);
        default: return true;
      }
    };
    return new Query(this._coll, d => (!prev || prev(d)) && test(d));
  };
  Query.prototype.orderBy = function () { return this; };
  Query.prototype.limit = function () { return this; };
  Query.prototype.get = function () { return Promise.resolve(querySnap(this._coll, this._filter)); };
  Query.prototype.onSnapshot = function (cb, errCb) {
    const l = { coll: this._coll, filter: this._filter, cb };
    listeners.push(l);
    setTimeout(() => { try { cb(querySnap(this._coll, this._filter)); } catch (e) { if (errCb) errCb(e); else console.error(e); } }, 0);
    return () => listeners.splice(listeners.indexOf(l), 1);
  };

  function Collection(name) { Query.call(this, name, null); }
  Collection.prototype = Object.create(Query.prototype);
  Collection.prototype.doc = function (id) { return new DocRef(this._coll, id || makeId()); };
  Collection.prototype.add = function (data) { const r = this.doc(); return r.set(data).then(() => r); };

  const db = {
    collection: name => new Collection(name),
    enablePersistence: () => Promise.resolve(),
    batch: () => {
      const ops = [];
      return {
        set: (r, d, o) => ops.push(() => r.set(d, o)),
        update: (r, d) => ops.push(() => r.update(d)),
        delete: r => ops.push(() => r.delete()),
        commit: () => Promise.all(ops.map(f => f()))
      };
    }
  };

  /* ─── 로그인 (시연판: 비밀번호 아무거나 입장) ─── */
  const AUTH_KEY = PREFIX + 'auth';
  const authCbs = [];
  function curUser() { try { return sessionStorage.getItem(AUTH_KEY) ? { uid: 'demo', email: 'demo@papertov.com' } : null; } catch (e) { return null; } }
  const auth = {
    get currentUser() { return curUser(); },
    signInWithEmailAndPassword: () => {
      try { sessionStorage.setItem(AUTH_KEY, '1'); } catch (e) {}
      authCbs.forEach(cb => setTimeout(() => cb(curUser()), 0));
      return Promise.resolve({ user: curUser() });
    },
    signOut: () => {
      try { sessionStorage.removeItem(AUTH_KEY); } catch (e) {}
      authCbs.forEach(cb => setTimeout(() => cb(null), 0));
      return Promise.resolve();
    },
    onAuthStateChanged: cb => { authCbs.push(cb); setTimeout(() => cb(curUser()), 0); return () => {}; }
  };

  const firestoreFn = () => db;
  firestoreFn.FieldValue = { serverTimestamp: () => SERVER_TS, delete: () => DELETE, increment: n => n };
  firestoreFn.Timestamp = Timestamp;

  window.firebase = {
    initializeApp: () => ({}),
    apps: [],
    auth: () => auth,
    firestore: firestoreFn
  };

  /* ─── 처음 열면 예시 계약을 넣어 둠 ─── */
  window.PDEMO_RESET = function () {
    try { Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => localStorage.removeItem(k)); } catch (e) {}
    for (const k in mem) delete mem[k];
  };
  function seed() {
    try { if (localStorage.getItem(PREFIX + 'seeded')) return; } catch (e) { return; }
    const pad = n => String(n).padStart(2, '0');
    const day = add => { const d = new Date(); d.setDate(d.getDate() + add); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
    const created = Date.now() - 86400000 * 3;
    const list = [
      { name: '김하늘', tel: '010-1234-5678', date: day(9), time: '12:30', venue: '그랜드가든 웨딩 (라온홀)', price: '350,000원', productPrice: '350,000원', status: 'done', signState: 'agreed' },
      { name: '이서윤', tel: '010-2345-6789', date: day(16), time: '14:00', venue: '더라움 호텔 (그랜드볼룸)', price: '400,000원', productPrice: '400,000원', status: 'done', signState: 'agreed', balancePaid: true },
      { name: '박지우', tel: '010-3456-7890', date: day(23), time: '11:00', venue: '한옥 스몰웨딩 하우스', price: '300,000원', productPrice: '300,000원', status: 'done', signState: 'agreed' },
      { name: '최수아', tel: '010-4567-8901', date: day(37), time: '15:30', venue: '시그니처 채플 (메인홀)', price: '350,000원', productPrice: '350,000원', status: 'done', signState: 'agreed' },
      { name: '정민서', tel: '010-5678-9012', date: day(51), time: '13:00', venue: '루미에르 컨벤션 (아이리스홀)', price: '450,000원', productPrice: '450,000원', status: 'pending', signState: 'waiting' }
    ];
    list.forEach((c, i) => {
      const id = 'seed' + (i + 1);
      writeRaw(keyOf('contracts', id), JSON.stringify(encode(Object.assign({
        product: 'Signature Snap', payRule: 'month', hasImage: false, source: 'form',
        createdAt: new Timestamp(created + i * 3600000), updatedAt: new Timestamp(created + i * 3600000),
        agreedAt: c.signState === 'agreed' ? new Timestamp(created + i * 3600000 + 1800000) : undefined,
        agreeName: c.signState === 'agreed' ? c.name : undefined
      }, c))));
    });
    try { localStorage.setItem(PREFIX + 'seeded', '1'); } catch (e) {}
  }
  seed();
})();
