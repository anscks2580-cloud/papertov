/* ==========================================================================
   PAPERTOV — 화면 동작 (2026-12 전체 개편)
   site-data.js 의 PAPERTOV_DATA 로 제작 사례, 가격, 과정, 질문, 문의를 그립니다.
   첫 화면 3D 구는 없앴습니다. 움직임은 누를 때만 생깁니다.
   ========================================================================== */
(function () {
  'use strict';
  const doc = document;
  const $ = (s, r) => (r || doc).querySelector(s);
  const $$ = (s, r) => Array.from((r || doc).querySelectorAll(s));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const D = window.PAPERTOV_DATA || {};
  const P = (D.portfolio || []).filter((p) => p.public !== false);
  const LAYER = { web: ['web', '홈페이지'], system: ['sys', '관리 시스템'], app: ['app', '앱'] };

  const tagsHTML = (p, showOff) => ['web', 'system', 'app'].map((k) => {
    const on = (p.layers || ['web']).includes(k);
    if (!on && !showOff) return '';
    return `<span class="tag tag--${LAYER[k][0]}${on ? '' : ' is-off'}">${LAYER[k][1]}</span>`;
  }).join('');

  /* ---------------------------------------------------------- 머리 */
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const menuBtn = $('[data-menu-btn]'), mnav = $('[data-mnav]');
  const setMenu = (open) => { menuBtn.setAttribute('aria-expanded', String(open)); mnav.hidden = !open; };
  menuBtn.addEventListener('click', () => setMenu(mnav.hidden));
  mnav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

  /* ---------------------------------------------------------- 시연 링크 */
  const demoUrl = D.demo && D.demo.url;
  $$('[data-demo-link]').forEach((a) => { if (demoUrl) a.href = demoUrl; else a.remove(); });

  /* ---------------------------------------------------------- 제작 사례 */
  const work = $('[data-work]');
  work.innerHTML = P.map((p, i) => {
    const img = p.images && p.images.desktop;
    return `<li class="case">
      <button class="case__btn" type="button" data-open="${i}" aria-label="${esc(p.title)} 자세히 보기">
        <div class="case__shot">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ''}</div>
      </button>
      <div class="case__tags">${tagsHTML(p, false)}</div>
      <h3 class="case__title">${esc(p.title)}</h3>
      <p class="case__sub">${esc(p.subtitle)}</p>
      ${p.demo ? `<a class="case__demo" href="${esc(p.demo)}">시연해 보기</a>` : ''}
    </li>`;
  }).join('');

  /* ---------------------------------------------------------- 자세히 보기 */
  const dlg = $('[data-detail]');
  const el = {
    scroll: $('[data-detail-scroll]', dlg), tags: $('[data-d-tags]', dlg), title: $('[data-d-title]', dlg),
    sub: $('[data-d-sub]', dlg), summary: $('[data-d-summary]', dlg), feats: $('[data-d-features]', dlg),
    meta: $('[data-d-meta]', dlg), actions: $('[data-d-actions]', dlg), device: $('[data-d-device]', dlg),
    pages: $('[data-d-screens]', dlg), note: $('[data-d-note]', dlg), views: $$('[data-view]', dlg),
  };
  let cur = 0, page = 0, view = 'desktop', pushed = false;
  const pagesOf = (p) => {
    const im = p.images || {};
    return [{ label: im.label || '첫 화면', desktop: im.desktop, mobile: im.mobile }].concat((im.screens || []).filter((s) => s.desktop || s.mobile));
  };
  const renderDevice = () => {
    const list = pagesOf(P[cur]);
    const pg = list[Math.min(page, list.length - 1)];
    const canPhone = !!pg.mobile;
    const phone = view === 'phone' && canPhone;
    const src = phone ? pg.mobile : (pg.desktop || pg.mobile);
    el.device.classList.toggle('is-phone', phone);
    el.device.innerHTML = src
      ? `<div class="device__scroll"><img src="${esc(src)}" alt="${esc(P[cur].title)} ${esc(pg.label)} 화면"></div>`
      : '<p class="device__empty">화면 준비 중입니다.</p>';
    el.views.forEach((b) => {
      const v = b.getAttribute('data-view');
      b.setAttribute('aria-pressed', String(v === (phone ? 'phone' : 'desktop')));
      if (v === 'phone') b.disabled = !canPhone;
    });
    el.pages.hidden = list.length < 2;
    el.pages.innerHTML = list.length < 2 ? '' : list.map((s, k) => `<button type="button" aria-pressed="${k === page}" data-page="${k}">${esc(s.label)}</button>`).join('');
  };
  const fill = () => {
    const p = P[cur];
    el.tags.innerHTML = tagsHTML(p, true);
    el.title.textContent = p.title;
    el.sub.textContent = [p.categoryKo, p.subtitle].filter(Boolean).join(', ');
    el.summary.textContent = p.summary || '';
    const o = p.overview || {};
    el.feats.innerHTML = (o.features || []).map((f) => `<li>${esc(f)}</li>`).join('');
    const rows = [
      ['목적', esc(o.purpose)],
      ['디자인', esc(o.design)],
      ['컬러', (p.palette || []).length ? `<span class="sw">${p.palette.map((c) => `<i style="--c:${esc(c.hex)}" title="${esc(c.name)} ${esc(c.hex)}"></i>`).join('')}</span>` : ''],
      ['서체', esc((p.fonts || []).join(', '))],
      ['기술', esc((p.stack || []).join(', '))],
    ].filter((r) => r[1]);
    el.meta.innerHTML = rows.map((r) => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
    el.actions.innerHTML =
      (p.url ? `<a class="btn btn--ink" href="${esc(p.url)}" target="_blank" rel="noopener">사이트 열기</a>` : '') +
      (p.demo ? `<a class="btn btn--ink" href="${esc(p.demo)}">시연해 보기</a>` : '') +
      `<button class="btn btn--line" type="button" data-similar>비슷하게 상담하기</button>`;
    el.note.textContent = p.screenNote || '';
    page = 0; renderDevice();
    el.scroll.scrollTop = 0;
  };
  const open = (i) => {
    cur = (i + P.length) % P.length;
    if (!dlg.open) view = window.matchMedia('(min-width: 900px)').matches ? 'desktop' : 'phone';
    fill();
    if (!dlg.open) {
      dlg.showModal(); doc.documentElement.style.overflow = 'hidden';
      try { history.pushState({ ptDetail: 1 }, '', location.href); pushed = true; } catch (_) { pushed = false; }
    }
  };
  const close = () => { if (pushed) { pushed = false; history.back(); return; } if (dlg.open) dlg.close(); };
  window.addEventListener('popstate', () => { pushed = false; if (dlg.open) dlg.close(); });
  dlg.addEventListener('close', () => { doc.documentElement.style.overflow = ''; if (pushed) { pushed = false; history.back(); } });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  $('[data-d-close]', dlg).addEventListener('click', close);
  $('[data-d-prev]', dlg).addEventListener('click', () => open(cur - 1));
  $('[data-d-next]', dlg).addEventListener('click', () => open(cur + 1));
  el.views.forEach((b) => b.addEventListener('click', () => { view = b.getAttribute('data-view'); renderDevice(); }));
  el.pages.addEventListener('click', (e) => { const b = e.target.closest('[data-page]'); if (b) { page = +b.getAttribute('data-page'); renderDevice(); } });
  el.actions.addEventListener('click', (e) => {
    if (!e.target.closest('[data-similar]')) return;
    const p = P[cur];
    close();
    setTimeout(() => form.prefill(p), 50);
  });
  work.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) open(+b.getAttribute('data-open')); });

  /* ---------------------------------------------------------- 관리 시스템 탭 */
  const tabs = $$('[role="tab"]', $('[data-tabs]'));
  const selectTab = (t, focus) => {
    tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      $('#' + x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') selectTab(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') selectTab(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });

  /* ---------------------------------------------------------- 과정, 가격, 약속, 질문 */
  $('[data-steps]').innerHTML = (D.process || []).map((s) =>
    `<li class="step"><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p>${s.output ? `<small>${esc(s.output)}</small>` : ''}</li>`).join('');

  const PR = D.pricing || {};
  $('[data-plans]').innerHTML = (PR.plans || []).map((p) => `
    <article class="plan${p.featured ? ' is-featured' : ''}">
      ${p.featured ? '<span class="plan__badge">업무까지 옮기려면</span>' : ''}
      <h3 class="plan__name">${esc(p.name)}</h3>
      <p class="plan__label">${esc(p.label)}</p>
      <p class="plan__price"><b>${esc(p.price)}</b>${esc(p.unit)}</p>
      <p class="plan__meta">관리비 ${esc(p.maintenance)}, 제작 ${esc(p.period)}</p>
      <ul>${(p.features || []).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      <button class="btn ${p.featured ? 'btn--blue' : 'btn--line'}" type="button" data-plan="${esc(p.name)}">이 구성으로 상담하기</button>
    </article>`).join('');
  const rowsHTML = (list) => (list || []).map((r) => `
    <li><b>${esc(r.name)}</b><span>${esc(r.desc)}</span>
      <div class="p">${esc(r.price)}${r.link ? `<a href="${esc(r.link)}">${esc(r.linkLabel || '자세히')}</a>` : ''}</div></li>`).join('');
  $('[data-addons]').innerHTML = rowsHTML(PR.addons);
  $('[data-packages]').innerHTML = rowsHTML(PR.packages);
  $('[data-price-note]').textContent = PR.note || '';

  $('[data-promises]').innerHTML = (D.promises || []).map((x) => `<div><dt>${esc(x.title)}</dt><dd>${esc(x.desc)}</dd></div>`).join('');
  $('[data-faq]').innerHTML = (D.faq || []).map((x) => `<details><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join('');

  /* ---------------------------------------------------------- 연락처, 사업자 정보 */
  const C = D.contact || {}, B = D.brand || {};
  const direct = [
    C.phone && ['전화', `<a href="tel:${esc(C.phone.replace(/\D/g, ''))}">${esc(C.phone)}</a>`],
    C.email && ['이메일', `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`],
    C.kakaoUrl && ['카카오톡', `<a href="${esc(C.kakaoUrl)}" target="_blank" rel="noopener">채널 열기</a>`],
    C.instagram && ['인스타그램', `<a href="https://instagram.com/${esc(C.instagram)}" target="_blank" rel="noopener">@${esc(C.instagram)}</a>`],
    C.hours && ['상담 시간', esc(C.hours)],
  ].filter(Boolean);
  $('[data-direct]').innerHTML = direct.map((r) => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
  $('[data-bizinfo]').innerHTML = [
    `상호 ${esc(B.name)}`, B.owner && `대표 ${esc(B.owner)}`, B.bizNumber && `사업자등록번호 ${esc(B.bizNumber)}`,
    B.address && `주소 ${esc(B.address)}`, `© ${esc(B.year || new Date().getFullYear())} ${esc(B.nameEn || 'PAPERTOV')}`,
  ].filter(Boolean).map((s) => `<span>${s}</span>`).join('');

  /* ---------------------------------------------------------- 문의 폼 */
  const form = (function () {
    const f = $('[data-form]'), sent = $('[data-sent]'), status = $('[data-form-status]'), submit = $('[data-submit]');
    const sel = { industry: '', needs: new Set() };
    const api = { prefill() {} };
    const ind = $('[data-form-industries]'), nd = $('[data-form-needs]');
    ind.innerHTML = (C.industries || []).map((x) => `<button type="button" class="chip" aria-pressed="false" data-ind="${esc(x)}">${esc(x)}</button>`).join('');
    nd.innerHTML = (C.needs || []).map((x) => `<button type="button" class="chip" aria-pressed="false" data-need="${esc(x)}">${esc(x)}</button>`).join('');
    const x = { name: $('#f-name'), phone: $('#f-phone'), ref: $('#f-ref'), msg: $('#f-msg'), consent: $('#f-consent'), hp: $('[name="botcheck"]', f) };

    const setInd = (v) => { sel.industry = v; $$('[data-ind]', ind).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ind === v))); };
    const setNeed = (v, on) => {
      if (on) sel.needs.add(v); else sel.needs.delete(v);
      $$('[data-need]', nd).forEach((b) => b.setAttribute('aria-pressed', String(sel.needs.has(b.dataset.need))));
    };
    ind.addEventListener('click', (e) => { const b = e.target.closest('[data-ind]'); if (b) { setInd(sel.industry === b.dataset.ind ? '' : b.dataset.ind); clearErr('industry'); } });
    nd.addEventListener('click', (e) => { const b = e.target.closest('[data-need]'); if (b) setNeed(b.dataset.need, !sel.needs.has(b.dataset.need)); });

    const fmt = (v) => {
      const d = v.replace(/\D/g, '').slice(0, 11);
      if (d.startsWith('02')) {
        if (d.length <= 2) return d; if (d.length <= 5) return `${d.slice(0, 2)}-${d.slice(2)}`;
        if (d.length <= 9) return `${d.slice(0, 2)}-${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
        return `${d.slice(0, 2)}-${d.slice(2, 6)}-${d.slice(6, 10)}`;
      }
      if (d.length <= 3) return d; if (d.length <= 7) return `${d.slice(0, 3)}-${d.slice(3)}`;
      if (d.length <= 10) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
      return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
    };
    x.phone.addEventListener('input', () => { x.phone.value = fmt(x.phone.value); clearErr('phone'); });
    x.name.addEventListener('input', () => clearErr('name'));
    x.consent.addEventListener('change', () => clearErr('consent'));
    function setErr(k, m) { const p = $(`[data-error="${k}"]`, f); p.textContent = m; p.closest('.field').classList.add('has-error'); }
    function clearErr(k) { const p = $(`[data-error="${k}"]`, f); p.textContent = ''; p.closest('.field').classList.remove('has-error'); }
    const setStatus = (m, bad) => { status.textContent = m; status.classList.toggle('is-error', !!bad); };

    f.addEventListener('submit', (e) => {
      e.preventDefault(); setStatus('');
      let bad = null;
      if (!sel.industry) { setErr('industry', '업종을 하나 골라 주세요.'); bad = bad || $('[data-ind]', ind); }
      if (!x.name.value.trim()) { setErr('name', '이름을 입력해 주세요.'); bad = bad || x.name; }
      if (x.phone.value.replace(/\D/g, '').length < 9) { setErr('phone', '연락 가능한 번호를 입력해 주세요.'); bad = bad || x.phone; }
      if (!x.consent.checked) { setErr('consent', '상담을 위해 개인정보 수집에 동의해 주세요.'); bad = bad || x.consent; }
      if (bad) { bad.focus(); return; }
      if (x.hp.checked) return;
      if (!C.telegramEndpoint && !C.web3formsKey) { setStatus('문의 접수가 아직 연결되지 않았습니다.', true); return; }

      submit.disabled = true; const label = submit.textContent; submit.textContent = '보내는 중';
      const v = {
        industry: sel.industry, name: x.name.value.trim(), phone: x.phone.value.trim(),
        plan: Array.from(sel.needs).join(', ') || '선택 안 함',
        ref: x.ref.value.trim() || '-', message: x.msg.value.trim() || '-',
      };
      const post = (url, body) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
        .then((r) => r.json()).then((j) => { if (!j || !j.success) throw new Error('failed'); return true; });
      const jobs = [];
      if (C.telegramEndpoint) jobs.push(post(C.telegramEndpoint, Object.assign({ botcheck: '' }, v)));
      if (C.web3formsKey) jobs.push(post('https://api.web3forms.com/submit', {
        access_key: C.web3formsKey, subject: C.mailSubject || '제작 문의', from_name: '페이퍼토브 홈페이지',
        업종: v.industry, 이름: v.name, 연락처: v.phone, 필요한_것: v.plan, 참고_사이트: v.ref, 문의_내용: v.message, botcheck: '',
      }));
      Promise.allSettled(jobs).then((res) => {
        if (!res.some((r) => r.status === 'fulfilled')) throw new Error('failed');
        f.hidden = true; $('[data-sent-desc]', sent).textContent = C.responseNote || ''; sent.hidden = false; sent.focus();
      }).catch(() => {
        const alt = [C.phone, C.email].filter(Boolean).join(' 또는 ');
        setStatus(`보내지 못했습니다. 잠시 후 다시 보내 주세요.${alt ? ` 급하시면 ${alt}로 연락해 주세요.` : ''}`, true);
      }).finally(() => { submit.disabled = false; submit.textContent = label; });
    });

    $('[data-sent-reset]').addEventListener('click', () => {
      f.reset(); setInd(''); sel.needs.clear(); setNeed('', false);
      sent.hidden = true; f.hidden = false; setStatus(''); x.name.focus();
    });

    const NEED_OF = { web: '홈페이지', system: '관리 시스템', app: '앱' };
    api.prefill = (o) => {
      if (o.industry && (C.industries || []).includes(o.industry)) { setInd(o.industry); clearErr('industry'); }
      (o.layers || []).forEach((k) => NEED_OF[k] && setNeed(NEED_OF[k], true));
      (o.needs || []).forEach((n) => setNeed(n, true));
      if (o.message && !x.msg.value.trim()) x.msg.value = o.message;
      $('#contact').scrollIntoView({ block: 'start' });
      setTimeout(() => { try { x.name.focus({ preventScroll: true }); } catch (_) { x.name.focus(); } }, 400);
    };
    return api;
  })();

  // 가격 카드의 '이 구성으로 상담하기'
  const PLAN_NEEDS = { '홈페이지': ['홈페이지'], '홈페이지 + 로그인': ['홈페이지'], '관리 시스템': ['홈페이지', '관리 시스템'] };
  $('[data-plans]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-plan]');
    if (b) form.prefill({ needs: PLAN_NEEDS[b.dataset.plan] || [], message: `${b.dataset.plan} 구성으로 상담 원합니다.` });
  });
})();
