/* 지점 샘플 앱 (2026-12-09)
   - 광주 전용 학원 앱과 따로 돌아가는 3개 지점(광주·대구·부산) 샘플이에요.
   - 모든 정보는 가상 정보이고, 누른 버튼은 실제 시트·문자·알림에 아무것도 남기지 않아요.
   - 지점마다 저장값을 따로 써요. 위쪽 띠에서 지점과 상담자·수강생·관리자 화면을 바꿀 수 있어요. */
(function () {
  var LSP = Storage.prototype, oGet = LSP.getItem, oSet = LSP.setItem, oDel = LSP.removeItem;
  var LS0 = window.localStorage;
  function rd(k) { try { return oGet.call(LS0, k); } catch (e) { return null; } }
  function wr(k, v) { try { oSet.call(LS0, k, v); } catch (e) {} }
  function rm(k) { try { oDel.call(LS0, k); } catch (e) {} }
  var CFG = {
    gj: { n: '광주', f: 1, tel: '062-714-2605', c: '#c0561f' },
    dg: { n: '대구', f: 0.72, tel: '053-000-0000', c: '#2f6f8f' },
    bs: { n: '부산', f: 0.6, tel: '051-000-0000', c: '#7a4fa0' }
  };
  window.GJBR_CFG = CFG;
  /* ── 체험 링크 잠금 (2026-12-09, 남은 시간 표시는 숨김): 깃허브 주소에서는 받은 링크(?d=번호)로만 정해진 시간 동안 열려요. 원장님 기기는 원장 전용 주소로 한 번 열면 계속 열려요. ── */
  (function () {
    if (!/github\.io$|firstgj\.kr$|^localhost$/.test(location.hostname)) return;
    /* 카톡에서 열면 바로 기본 브라우저(크롬)로 넘겨요. 카톡 안에서는 체험 시간을 시작하지 않아요 (2026-12-10) */
    if (/KAKAOTALK/i.test(navigator.userAgent) && /android/i.test(navigator.userAgent)) {
      var goUrl = location.href;
      var goExt = function () { location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(goUrl); };
      goExt();
      var kd = function () { if (document.getElementById('gjbsKko')) return; var o = document.createElement('div'); o.id = 'gjbsKko';
        o.style.cssText = 'position:fixed;inset:0;z-index:2147483600;background:#2a1810;color:#fff;display:flex;align-items:center;justify-content:center;padding:28px;text-align:center;font-family:"Noto Sans KR",-apple-system,sans-serif';
        o.innerHTML = '<div><div style="font-size:40px">🌐</div><b style="display:block;font-size:22px;margin:14px 0 8px">크롬으로 여는 중이에요</b><p style="margin:0 0 20px;opacity:.8;line-height:1.6">넘어가지 않으면 아래 버튼을 눌러 주세요.</p><button type="button" style="border:0;border-radius:14px;background:#f9c53a;color:#2a1810;font-family:inherit;font-weight:900;font-size:17px;padding:14px 22px">크롬으로 열기</button></div>';
        o.querySelector('button').onclick = goExt; document.body.appendChild(o); };
      if (document.body) kd(); else document.addEventListener('DOMContentLoaded', kd);
      window.GJBS_LOCKED = 1; return;
    }
    /* 크롬에서는 화면을 처음 누르는 순간 위아래 줄이 사라지는 전체 화면으로 바꿔요 (2026-12-10) */
    (function () { var de = document.documentElement, rq = de.requestFullscreen || de.webkitRequestFullscreen;
      if (!rq || !/android/i.test(navigator.userAgent) || (window.matchMedia && matchMedia('(display-mode: standalone)').matches)) return;
      var fs = function () { if (document.fullscreenElement || document.webkitFullscreenElement) return; try { var r = rq.call(de, { navigationUI: 'hide' }); if (r && r.catch) r.catch(function () {}); } catch (e) {} };
      document.addEventListener('pointerup', fs, true); document.addEventListener('touchend', fs, true); })();
    var API = 'https://script.google.com/macros/s/AKfycbyrBA9Xri4Y8Pq6DbDbLxwt8Rs8w3vf2Sr0VZ21zIxoqg5754JKasoVl4ZiAynYQRlagA/exec';
    var OWN = 'a0ea11231b7c4ab070d1006661743319d7fb966619c02b870c365b9f6df7b703', oF = window.fetch.bind(window), q = new URLSearchParams(location.search);
    function rd(k) { try { return oGet.call(LS0, k); } catch (e) { return null; } }
    function wr(k, v) { try { oSet.call(LS0, k, v); } catch (e) {} }
    function clean() { try { history.replaceState(history.state, '', location.pathname + (location.hash || '')); } catch (e) {} }
    var own = q.get('own'), tk = String(q.get('d') || '').trim().toLowerCase();
    if (own || tk) clean();
    function hex(s) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }
    if (rd('gjbsown') === OWN) return;
    var css = '#gjbsLock{position:fixed;inset:0;z-index:2147483600;background:#2a1810;color:#fff;display:flex;align-items:center;justify-content:center;padding:28px;text-align:center;font-family:"Noto Sans KR",-apple-system,sans-serif}#gjbsLock b{display:block;font-size:21px;margin:10px 0 12px}#gjbsLock p{margin:0 0 8px;line-height:1.6;color:rgba(255,255,255,.85);font-size:15px}' +
      '#gjbsLeft{display:none!important;position:fixed;left:10px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:2147483100;background:rgba(42,24,16,.9);color:#f9c53a;border-radius:20px;padding:7px 12px;font:800 12.5px "Noto Sans KR",sans-serif;pointer-events:none}';
    function addCss() { if (document.getElementById('gjbsGateCss')) return; var s = document.createElement('style'); s.id = 'gjbsGateCss'; s.textContent = css; (document.head || document.documentElement).appendChild(s); }
    var locked = false;
    function lock(t1, t2, ic) { locked = true; window.GJBS_LOCKED = 1;
      function draw() { addCss(); var o = document.getElementById('gjbsLock'); if (!o) { o = document.createElement('div'); o.id = 'gjbsLock'; document.body.appendChild(o); }
        o.innerHTML = '<div><div style="font-size:44px">' + (ic || '🔒') + '</div><b></b><p></p></div>'; o.querySelector('b').textContent = t1; o.querySelector('p').textContent = t2;
        var l = document.getElementById('gjbsLeft'); if (l) l.remove(); }
      if (document.body) draw(); else document.addEventListener('DOMContentLoaded', draw); }
    function cover() { function d() { if (locked || document.getElementById('gjbsLock')) return; addCss(); var o = document.createElement('div'); o.id = 'gjbsLock'; o.innerHTML = '<div><b>링크 확인 중…</b></div>'; document.body.appendChild(o); }
      if (document.body) d(); else document.addEventListener('DOMContentLoaded', d); }
    function uncover() { var o = document.getElementById('gjbsLock'); if (o && !locked) o.remove(); }
    if (own) { hex(own).then(function (h) { if (h === OWN) { wr('gjbsown', OWN); location.reload(); } else lock('원장 전용 주소가 맞지 않아요', '받은 주소를 다시 확인해 주세요.'); }); cover(); return; }
    var T = null; try { T = JSON.parse(rd('gjbsT') || 'null'); } catch (e) {}
    if (/^[0-9a-f]{16,40}$/.test(tk) && (!T || T.t !== tk)) { T = { t: tk, end: 0 }; wr('gjbsT', JSON.stringify(T)); }
    var dv = rd('gjbsdv'); if (!dv) { dv = Date.now().toString(36) + Math.random().toString(36).slice(2, 12); wr('gjbsdv', dv); }
    if (!T || !T.t) { lock('받은 링크로 열어 주세요', '이 화면은 체험 링크로만 볼 수 있어요.'); return; }
    function left() { return T.end ? Math.max(0, T.end - Date.now()) : 0; }
    function pill() { if (locked) return; var l = left(); if (T.end && l <= 0) { lock('체험 시간이 끝났어요', '둘러봐 주셔서 감사합니다. 이 링크는 이제 열 수 없어요.', '⏰'); return; }
      if (!document.body) return; addCss(); var e = document.getElementById('gjbsLeft'); if (!e) { e = document.createElement('div'); e.id = 'gjbsLeft'; document.body.appendChild(e); }
      var m = Math.ceil(l / 60000); e.textContent = '⏰ 체험 ' + (m >= 60 ? Math.floor(m / 60) + '시간 ' + (m % 60 ? m % 60 + '분 ' : '') : m + '분 ') + '남음'; }
    function verify(first) {
      oF(API + '?a=dm&t=' + T.t + '&dv=' + dv, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.ok) { var w = j.why; lock(w === 'other' ? '다른 기기에서 이미 사용 중인 링크예요' : w === 'end' ? '체험 시간이 끝났어요' : '사용할 수 없는 링크예요', w === 'other' ? '체험 링크는 처음 연 기기 한 대에서만 쓸 수 있어요.' : '이 링크는 이제 열 수 없어요.', w === 'end' ? '⏰' : '🔒'); return; }
        T.end = Date.now() + j.left * 1000; wr('gjbsT', JSON.stringify(T)); uncover(); pill();
      }).catch(function () { if (first && !(T.end && left() > 0)) lock('링크를 확인하지 못했어요', '인터넷 연결을 확인한 뒤 링크를 다시 열어 주세요.'); });
    }
    if (!(T.end && left() > 0)) cover(); else document.addEventListener('DOMContentLoaded', pill);
    verify(true); setInterval(pill, 20000); setInterval(function () { verify(false); }, 5 * 60000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { pill(); verify(false); } });
    /* 보는 중 신호: '체험링크' 시트에 마지막으로 본 시각·화면을 남겨요 */
    var lastS = '', lastT = 0;
    function scr() { var f = location.pathname.split('/').pop() || 'index.html', h = (location.hash || '').slice(1);
      var P = { 'hq.html': '통합 관리', 'sales.html': '매출 분석', 'consult.html': '상담 관리', 'inbox.html': '도착한 원서', 'today.html': '오늘의 학원', 'pay.html': '강사 급여', 'jobs.html': '구인·지원' }[f] || '지점 앱';
      var b = ''; try { b = ({ gj: '광주', dg: '대구', bs: '부산' })[JSON.parse(rd('gjbs') || '{}').br] || ''; } catch (e) {}
      return '지점샘플·' + (f === 'hq.html' ? P : (b ? b + ' ' : '') + P) + (h && f === 'index.html' ? '·' + h : ''); }
    function beat(force) { if (locked || document.hidden || !(T.end && left() > 0)) return; var s = scr(), n = Date.now(); if (!force && s === lastS && n - lastT < 170000) return; lastS = s; lastT = n;
      oF(API + '?a=dmb&t=' + T.t + '&dv=' + dv + '&s=' + encodeURIComponent(s), { cache: 'no-store' }).catch(function () {}); }
    setTimeout(function () { beat(true); }, 2500); setInterval(function () { beat(false); }, 60000);
    window.addEventListener('hashchange', function () { setTimeout(function () { beat(false); }, 1500); });
  })();
  /* ── 화면 크기에 맞춰 자동 축소·확대 (2026-12-09): 폭 400 기준으로 작은 폰은 줄이고 큰 폰은 키워요. 카톡 등 브라우저의 글자 크기 설정에 흔들리지 않게 해요 ── */
  (function () {
    function fit() {
      var w = Math.min(window.innerWidth || 400, document.documentElement.clientWidth || 9999), z = w <= 640 ? Math.max(0.82, Math.min(1.2, w / 400)) : 1;
      var de = document.documentElement; de.style.setProperty('-webkit-text-size-adjust', '100%'); de.style.setProperty('text-size-adjust', '100%');
      if (document.body) document.body.style.zoom = Math.abs(z - 1) < 0.03 ? '' : String(Math.round(z * 100) / 100);
    }
    window.GJFIT = fit;
    if (document.body) fit(); else document.addEventListener('DOMContentLoaded', fit);
    window.addEventListener('resize', function () { clearTimeout(fit.k); fit.k = setTimeout(fit, 120); });
  })();
  /* ── 뒤로 가기 (2026-12-09): 화면 안의 '‹ 뒤로' 버튼과 휴대폰 뒤로 가기 모두 직전 화면으로 ── */
  (function () {
    var K = 'gjnav';
    function get() { try { return JSON.parse(sessionStorage.getItem(K) || '[]'); } catch (e) { return []; } }
    function put(a) { try { sessionStorage.setItem(K, JSON.stringify(a.slice(-40))); } catch (e) {} }
    function cur() { return (location.pathname.split('/').pop() || 'index.html') + (location.hash || ''); }
    function mark() { var a = get(), c = cur(); if (a[a.length - 1] === c) return; if (a[a.length - 2] === c) a.pop(); else a.push(c); put(a); }
    mark(); window.addEventListener('hashchange', mark); window.addEventListener('pageshow', mark);
    window.GJBACK = function (fb) { if (get().length >= 2) { history.back(); return true; } if (fb) location.href = fb; return false; };
    document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('a.back,[data-gjback]'); if (!b) return;
      if (get().length >= 2) { e.preventDefault(); e.stopPropagation(); history.back(); } }, true);
    /* 아래에서 올라오는 창은 뒤로 가기를 누르면 창만 닫혀요 */
    window.GJSHEET = function (el) {
      try { history.pushState({ gjsh: 1 }, ''); } catch (e) { return; }
      var closedByBack = false;
      function onPop() { closedByBack = true; window.removeEventListener('popstate', onPop); if (el.isConnected) el.remove(); }
      window.addEventListener('popstate', onPop);
      var mo = new MutationObserver(function () { if (el.isConnected) return; mo.disconnect(); window.removeEventListener('popstate', onPop);
        if (!closedByBack && history.state && history.state.gjsh) history.back(); });
      mo.observe(el.parentNode || document.body, { childList: true });
    };
  })();
  /* ── 상황별 문자 (2026-12-09): 자동 문자와 별개로, 문자 버튼을 누르면 지금 상태에 맞는 문자를 골라 보여 줘요 ── */
  (function () {
    var APP = { gj: 'https://firstgj.kr' }, ADDR = { gj: '광주 서구 상무중앙로 43 BYC빌딩 6층' };
    var KS = [['first', '첫 문의 안내'], ['absent', '부재중'], ['recall', '재연락'], ['confirm', '상담 일정 확인'], ['trial', '무료 체험 안내'], ['after', '상담 후 등록 안내'], ['cancel', '일정 변경·취소']];
    function pickOf(st) { st = String(st || ''); return /접수/.test(st) ? 'first' : /부재/.test(st) ? 'absent' : /재전화|재연락/.test(st) ? 'recall' : /체험/.test(st) ? 'trial' : /상담예정|상담 예약|등록예정/.test(st) ? 'confirm' : /상담완료|통화 완료/.test(st) ? 'after' : /취소|종료/.test(st) ? 'cancel' : 'first'; }
    var WD = '일월화수목금토';
    function dt(d, t) { if (!d) return '(날짜·시간)'; var x = new Date(String(d).slice(0, 10) + 'T00:00:00'); if (isNaN(x)) return d + (t ? ' ' + t : ''); return (x.getMonth() + 1) + '월 ' + x.getDate() + '일(' + WD[x.getDay()] + ')' + (t ? ' ' + String(t).slice(0, 5) : ''); }
    function body(k, o) {
      var c = CFG[o.br] || CFG.gj, B = c.n + '점', app = APP[o.br] || (c.n + '점 앱 주소'), adr = ADDR[o.br] || (c.n + '점 주소');
      var sj = o.subj ? o.subj + ' 과정' : '과정', hi = '안녕하세요, ' + o.n + '님.\n퍼스트바리스타제과제빵학원 ' + B + '입니다.\n\n', end = '\n\n▶ 과정 안내 보기\n' + app + '\n☎ ' + c.tel;
      var when = dt(o.d, o.t), kind = /체험/.test(o.st || '') ? '무료 체험' : /등록/.test(o.st || '') ? '등록 방문' : '방문 상담';
      return {
        first: hi + sj + ' 문의 주셔서 감사합니다.\n통화 편하신 시간을 답장으로 알려 주시면\n전문 상담 선생님이 연락드리겠습니다.' + end,
        absent: hi + '문의 주신 ' + sj + ' 안내로 전화드렸는데\n연결이 되지 않았어요.\n편하신 시간을 답장으로 알려 주시면\n전문 상담 선생님이 다시 연락드리겠습니다.' + end,
        recall: hi + '지난번 말씀 주신 대로 다시 연락드려요.\n' + sj + '에 대해 궁금하신 점이 있으시면\n편하신 시간을 답장으로 알려 주세요.\n전문 상담 선생님이 연락드리겠습니다.' + end,
        confirm: hi + kind + ' 일정을 안내드려요.\n📅 ' + when + '\n📍 ' + adr + '\n\n오시기 어려우시면 미리 답장 주세요.' + end,
        trial: hi + '무료 체험 수업 일정을 안내드려요.\n📅 ' + when + '\n📍 ' + adr + '\n\n오시기 어려우시면 미리 답장 주세요.' + end,
        after: hi + '상담 받아 주셔서 감사합니다.\n' + sj + ' 등록이나 일정에 대해\n더 궁금하신 점이 있으시면 편하게 답장 주세요.\n전문 상담 선생님이 자세히 안내드리겠습니다.' + end,
        cancel: hi + when + '\n' + kind + ' 일정이 취소되었어요.\n\n다시 날짜를 잡고 싶으시면\n이 문자로 편하게 답장 주세요.' + end
      }[k];
    }
    var css = '#gjSms{position:fixed;inset:0;z-index:2147483300;background:rgba(0,0,0,.45);display:flex;align-items:flex-end}#gjSms>div{background:#fff;width:100%;max-width:560px;margin:0 auto;border-radius:20px 20px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));max-height:92vh;overflow:auto;font-family:"Noto Sans KR",-apple-system,sans-serif;color:#2a1d14}' +
      '#gjSms h4{margin:0 0 2px;font-size:17px}#gjSms .sb{font-size:12.5px;color:#8a7768;margin:0 0 10px}#gjSms .au{background:#fff6dc;border-radius:12px;padding:9px 12px;font-size:12.5px;color:#7a5a10;margin-bottom:10px}#gjSms .au b{color:#2a1810}' +
      '#gjSms .ch{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}#gjSms .ch button{border:1.5px solid #e6dacb;background:#faf6f1;border-radius:20px;padding:8px 11px;font:700 12.5px "Noto Sans KR",sans-serif;color:#2a1d14;cursor:pointer}#gjSms .ch button.on{background:#2a1810;color:#fff;border-color:#2a1810}' +
      '#gjSms textarea{width:100%;min-height:250px;border:1.5px solid #e6dacb;border-radius:14px;padding:12px;font:16px/1.6 "Noto Sans KR",sans-serif;background:#fdfbf8;color:#2a1d14;resize:vertical;box-sizing:border-box}' +
      '#gjSms .ht{font-size:11.5px;color:#a08f80;margin:6px 2px 12px}#gjSms .go{display:flex;gap:6px}#gjSms .go button{flex:1;border:0;border-radius:12px;padding:14px;font:800 14.5px "Noto Sans KR",sans-serif;background:#f3ebe1;color:#2a1d14;cursor:pointer}#gjSms .go button.p{background:#f9c53a;flex:2}';
    window.GJSMS = function (o, done) {
      if (!document.getElementById('gjSmsCss')) { var s0 = document.createElement('style'); s0.id = 'gjSmsCss'; s0.textContent = css; document.head.appendChild(s0); }
      var c = CFG[o.br] || CFG.gj, k = pickOf(o.st), s = document.createElement('div'); s.id = 'gjSms';
      s.innerHTML = '<div><h4></h4><p class="sb"></p><div class="au">지금 상태 <b></b>에 맞는 문자를 골라 놨어요</div><div class="ch">' + KS.map(function (x) { return '<button type="button" data-gk="' + x[0] + '">' + x[1] + '</button>'; }).join('') +
        '</div><textarea aria-label="문자 내용"></textarea><p class="ht">이름·지점·과정·전화번호·일정이 자동으로 들어갔어요. 보내기 전에 고칠 수 있어요.</p><div class="go"><button type="button" data-gx="1">닫기</button><button type="button" class="p" data-gs="1">문자 앱으로 보내기</button></div></div>';
      s.querySelector('h4').textContent = c.n + '점 · ' + o.n + '님께 문자';
      s.querySelector('.sb').textContent = [o.tel, o.subj].filter(Boolean).join(' · ');
      s.querySelector('.au b').textContent = "'" + (o.st || '문의') + "'";
      var ta = s.querySelector('textarea');
      function set(x) { k = x; ta.value = body(x, o); s.querySelectorAll('[data-gk]').forEach(function (b) { b.classList.toggle('on', b.dataset.gk === x); }); }
      set(k);
      s.addEventListener('click', function (e) { e.stopPropagation(); var b = e.target.closest('button'); if (!b) { if (e.target === s) s.remove(); return; }
        if (b.dataset.gk) { set(b.dataset.gk); return; } if (b.dataset.gx) { s.remove(); return; }
        if (b.dataset.gs) { s.remove(); if (done) done(ta.value, k); } });
      document.body.appendChild(s); GJSHEET(s);
    };
  })();
  var st = null; try { st = JSON.parse(rd('gjbs') || 'null'); } catch (e) {}
  var page = location.pathname.split('/').pop() || 'index.html';
  if (window.GJBR_HUB) return;
  if (!st || !CFG[st.br]) { location.replace('hq.html'); return; }
  var B = CFG[st.br], P = 'bs_' + st.br + '_';
  window.GJDEMO = { t: 'branch', dv: 'branch', role: st.role || 'visit', m: B.n + '점 샘플' };
  window.GJBR_F = B.f;
  var API_RE = /script\.google\.com\/macros\//;
  /* ── 지점별 저장값 분리 ── */
  var pre = function (k) { k = String(k); return /^gjbs/.test(k) ? k : P + k; };
  LSP.getItem = function (k) { return this === LS0 ? oGet.call(this, pre(k)) : oGet.call(this, k); };
  LSP.setItem = function (k, v) { return this === LS0 ? oSet.call(this, pre(k), v) : oSet.call(this, k, v); };
  LSP.removeItem = function (k) { return this === LS0 ? oDel.call(this, pre(k)) : oDel.call(this, k); };
  function save() { wr('gjbs', JSON.stringify(st)); }
  function put(k, v) { wr(P + k, v); }
  /* 광주가 아닌 지점은 홍보 팝업(광주점 그림)을 띄우지 않아요 */
  if (st.br !== 'gj') put('gjpp', new Date().toLocaleDateString('sv'));
  var R = Math.round;
  function sc(n) { return R(n * B.f / 1000) * 1000; }
  window.GJBR_SAL = function (d) {
    Object.keys(d.months).forEach(function (m) { var o = d.months[m]; ['sale', 'card', 'cash', 'refund', 'net'].forEach(function (k) { o[k] = sc(o[k]); }); Object.keys(o.cats).forEach(function (k) { o.cats[k] = sc(o.cats[k]); }); });
    d.refunds.forEach(function (r) { r.amt = sc(r.amt); r.row = r.row || Math.random(); });
    ['sale', 'card', 'cash', 'refund', 'yday'].forEach(function (k) { d.today[k] = sc(d.today[k]); });
    d.at = B.n + '점 샘플 · 가상 숫자'; return d;
  };
/* ── 가상 정보 ── */
  var D = new Date(Date.now() + 9 * 3600e3);
  function ymd(n) { var d = new Date(D); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function md(n) { var s = ymd(n); return (+s.slice(5, 7)) + '/' + (+s.slice(8)); }
  function at(n, hm) { return ymd(n) + ' ' + hm; }
  var FAKE_TOKEN = 'demo' + 'x'.repeat(44);
  var STU = { ok: true, name: '김하늘(가상)', list: [
    { room: 'A강의실', st: '수강', day: '월화', time: '19:00', start: ymd(-20), end: ymd(40), course: '제과제빵기능사 자격증반' },
    { room: 'B강의실', st: '수강', day: '토일', time: '10:00', start: ymd(-6), end: ymd(22), course: '케이크 마스터 클래스' }
  ], reg: ['제과제빵기능사', '케이크 마스터 클래스'], abs: [{ room: 'A강의실', day: '월화', time: '19:00', date: ymd(-7), ok: true }], mc: '', hk: { st: '', months: 1, can: false, targets: [] } };
  var DATA = {
    tq: { ok: true, list: [
      { r: 2, at: at(0, '14:21'), n: '이서윤(가상)', tel: '010-0000-1111', s: '구움과자', t: '14:00-17:00', d: md(3), f: '' },
      { r: 3, at: at(0, '10:05'), n: '박도현(가상)', tel: '010-0000-2222', s: '제빵', t: '19:00-22:00', d: md(5), f: '친구 추천' }
    ] },
    pvq: { ok: true, list: [
      { r: 4, at: at(0, '11:40'), n: '최지우(가상)', tel: '010-0000-3333', v: '내신 준비', w: '학부모' }
    ] },
    hkq: { ok: true, list: [
      { r: 5, n: '정하늘(가상)', tel: '010-0000-6101', st: '휴학 확인 중', start: ymd(7), m: 1, back: ymd(38), tg: [{ course: '제과제빵기능사', room: '605호', day: '월화수', time: '10:00-13:00', start: ymd(-20), end: ymd(60) }] },
      { r: 6, n: '오세린(가상)', tel: '010-0000-6102', st: '휴학 중', start: ymd(-10), back: ymd(20), dleft: 20, tg: [{ course: '바리스타 실무', room: '601호', day: '목금', time: '14:00-17:00', start: '', end: '' }] }
    ] },
    hkd: { ok: true, n: 1, need: 0 },
    /* 빈 화면 채우기 (2026-12-09): 도착한 원서 숫자 · 상담 관리 · 강사 급여 · 구인·지원 관리 */
    apl: { ok: true, list: [{ done: '' }, { done: '' }], wait: [] },
    csl: function (q) {
      var todo = [
        { id: 'V-1', at: at(0, '09:12'), n: '한소희(가상)', tel: '010-0000-5101', st: '접수대기', d: '', t: '', src: '네이버', subj: '카페창업', app: [], memoF: '카페 창업 과정 수강료·기간 문의', memoAt: at(0, '09:12') },
        { id: 'V-2', at: at(-1, '20:40'), n: '윤지호(가상)', tel: '010-0000-5102', st: '부재', d: '', t: '', src: '홈페이지', subj: '제과제빵기능사', app: [] },
        { id: 'V-3', at: at(-2, '15:05'), n: '서민아(가상)', tel: '010-0000-5103', st: '재전화요망', d: '', t: '', src: '인스타그램', subj: '입시', app: [{ at: at(-1, '18:20'), st: '재전화요망', d: '', t: '', memo: '퇴근 후 저녁 7시 이후 통화 원함' }] }
      ];
      var soon = [
        { id: 'V-4', at: at(-3, '11:30'), n: '김도윤(가상)', tel: '010-0000-5104', st: '상담예정', d: ymd(0), t: '15:00', src: '전화', subj: '취업', app: [] },
        { id: 'V-5', at: at(-1, '13:10'), n: '박서연(가상)', tel: '010-0000-5105', st: '무료 체험', d: ymd(1), t: '14:00', src: '무료 체험', subj: '', app: [], trial: { room: '602호', time: '14:00-17:00', memo: '구움과자 체험' } },
        { id: 'V-6', at: at(-5, '16:45'), n: '이준호(가상)', tel: '010-0000-5106', st: '등록예정', d: ymd(1), t: '11:00', src: '지인 소개', subj: '카페창업', app: [] }
      ];
      var chk = [
        { id: 'V-7', at: at(-6, '10:00'), n: '최유나(가상)', tel: '010-0000-5107', st: '상담예정', d: ymd(-2), t: '14:00', src: '네이버', subj: '취미', app: [], grp: 1, why: '상담 ' + md(-2) + ' 지남 — 오셨는지 확인 후 결과 입력' },
        { id: 'V-8', at: at(-8, '19:00'), n: '정민재(가상)', tel: '010-0000-5108', st: '상담완료', d: ymd(-5), t: '', src: '홈페이지', subj: '제과제빵기능사', app: [], grp: 4, why: '상담 5일 전 — 자동 문자 끝남, 한 번 더 연락' }
      ];
      var f = q.f || 'todo', s = String(q.s || '').trim(), all = todo.concat(soon, chk);
      var list = s ? all.filter(function (x) { return x.n.indexOf(s) > -1 || x.tel.replace(/\D/g, '').slice(-4) === s; }) : f === 'soon' ? soon : f === 'chk' ? chk : f === 'all' ? all : todo;
      return { ok: true, list: list };
    },
    payl: { ok: true, list: [
      { name: '김수진(가상 강사)', type: '정규직', tel: '010-0000-7101', meal: 200000, fam: 1, pen: 124200, hlt: 97900, emp: 23400, ltc: 12680, total: 2800000 },
      { name: '이현우(가상 강사)', type: '사업소득', tel: '010-0000-7102', meal: 0, fam: 1, total: 1350000 }
    ] },
    jbx: { ok: true, total: 264, jobs: [
      { id: 'J-1', co: '○○베이커리(가상)', cat: '베이커리', type: '정규직', loc: '광주 서구', hours: '07:00-16:00 · 주5일', pay: '월 250만 원', need: 2, dl: ymd(14), mgr: '김점장', mtel: '010-0000-8101', mail: 'bakery@example.com', apps: 2, hires: 0, review: true, open: true, desc: '제빵 보조 · 기능사 자격증 우대' },
      { id: 'J-2', co: '△△카페(가상)', cat: '카페', type: '아르바이트', loc: '광주 남구', hours: '주말 10:00-18:00', pay: '시급 11,000원', need: 1, dl: ymd(7), mgr: '박사장', mtel: '010-0000-8102', mail: 'cafe@example.com', apps: 1, hires: 0, review: false, open: true, desc: '바리스타 · 디저트 판매' }
    ], apps: [
      { id: 'A-1', name: '강하린(가상)', tel: '010-0000-9101', co: '○○베이커리(가상)', at: at(-1, '17:30'), crs: '취업 과정', cert: '제빵기능사', st: '원장 확인 대기', msg: '새벽 근무도 가능합니다.' },
      { id: 'A-2', name: '조은별(가상)', tel: '010-0000-9102', co: '○○베이커리(가상)', at: at(-3, '12:10'), crs: '제빵 실무', cert: '', st: '업체 전달', sentAt: at(-2, '09:00'), msg: '' },
      { id: 'A-3', name: '문가온(가상)', tel: '010-0000-9103', co: '△△카페(가상)', at: at(-4, '20:05'), crs: '바리스타 실무', cert: '바리스타 2급', st: '면접 요청', sentAt: at(-3, '10:00'), resAt: at(-1, '15:00'), msg: '주말 근무 원해요.' }
    ] },
    exlist: { ok: true, list: [
      { r: 2, tel: '010-0000-4444', n: '정우진(가상)', sc: '○○고등학교', g: '2', ex: '2차 정기시험', date: ymd(8), mode: '점수까지', cheer: '', at: at(0, '13:02'),
        done: [ymd(-4), ymd(-3), ymd(-2), ymd(-1), ymd(0)], subs: { '국어': { last: 61, goal: 72 }, '수학': { last: 48, goal: 62 }, '영어': { last: 70, goal: 80 } } },
      { r: 3, tel: '010-0000-5555', n: '한소윤(가상)', sc: '○○중학교', g: '3', ex: '2차 정기시험', date: ymd(12), mode: '실천만', cheer: '이번 주도 잘하고 있어요!', at: at(-1, '21:30'),
        done: [ymd(-2), ymd(-1)], subs: { '수학': { last: 75, goal: 85 } } }
    ] }

  };

  function reply(o) { return Promise.resolve(new Response(JSON.stringify(o), { status: 200, headers: { 'Content-Type': 'application/json' } })); }
  var oFetch = window.fetch.bind(window);
  window.GJDEMO_FETCH = oFetch;
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    if (!API_RE.test(url)) return oFetch(input, init);
    var u; try { u = new URL(url); } catch (e) { return oFetch(input, init); }
    var a = u.searchParams.get('a') || '';
    var method = (init && init.method || 'GET').toUpperCase();
    if (method === 'GET') {
      if (a === 'tdy') return reply(TDY());
      if (/^(notice|sched|today|result|jobs|school|exam)$/.test(a)) return oFetch(input, init);
      if (!a && u.searchParams.get('p')) return reply(STU);
      return reply({ ok: true });
    }
    var q = {}; try { q = JSON.parse(init.body || '{}'); } catch (e) {}
    if (q.a === 'adm') return reply({ ok: true, t: FAKE_TOKEN });
    if (q.a === 'splan') return reply({ ok: true, list: [] });
    if (q.a === 'fee') return reply({ ok: false, msg: '샘플 화면에서는 수강료를 보여 드리지 않아요.' });
    if (q.a === 'exget') return reply({ ok: true, d: '' });
    if (q.a === 'extip') return reply({ ok: false });
    if (q.a === 'reg') return reply({ ok: true, row: 999 });
    if (q.a === 'dmk' || q.a === 'dml') return reply({ ok: false, msg: '샘플 화면에서는 체험 링크를 만들 수 없어요.' });
    if (typeof DATA[q.a] === 'function') return reply(DATA[q.a](q));
    if (DATA[q.a]) return reply(JSON.parse(JSON.stringify(DATA[q.a])));
    return reply({ ok: true });
  };

  
  function TDY() {
    var T = ymd(0), daily = [];
    for (var i = -6; i <= 0; i++) daily.push({ d: ymd(i), s: i === 0 ? sc(1484000) : sc(900000 + ((i * 7919) % 5 + 5) % 5 * 260000) });
    var lo = T.slice(0, 8) + '01', pl = ymd(-30).slice(0, 8) + '01', ph = ymd(-30).slice(0, 8) + T.slice(8);
    return { ok: true, today: T, at: T + ' ' + new Date(Date.now() + 9 * 3600e3).toISOString().slice(11, 16),
      day: { regAmt: sc(1484000), reg: 2, rfN: 0, rfAmt: 0, card: sc(784000), cash: sc(700000), inq: 3, inqY: 2, cs: { all: 2, done: 1, plan: 1 }, trial: 1, trialW: 4 },
      cur: { lo: lo, hi: T, n: 9, sale: sc(18000000), rn: 1, ref: sc(280000), net: sc(18000000) - sc(280000) },
      prev: { lo: pl, hi: ph, n: 8, sale: sc(15600000), net: sc(15600000) },
      week: { inq: 11, inqPrev: 9 },
      next: { cs: { all: 2 }, trial: 1, upTrial: [{ d: ymd(1), n: 1 }, { d: ymd(3), n: 2 }], starts: [{ d: ymd(5), c: '제과제빵기능사 자격증반', n: 1 }] },
      daily: daily };
  }

  /* ── 지점 이름 바꾸기 (광주 외 지점은 주소·사업자 정보도 예시로) ── */
  var MAP = st.br === 'gj' ? [] : [
    ['광주광역시 서구 상무중앙로 43 BYC빌딩 6층', B.n + '점 주소 (예시)'], ['광주 서구 상무중앙로 43 BYC빌딩 6층', B.n + '점 주소 (예시)'],
    ['광주시 서구 상무중앙로 43 BYC빌딩 6층', B.n + '점 주소 (예시)'], ['상무중앙로 43 BYC빌딩 6층', B.n + '점 주소 (예시)'],
    ['광주점', B.n + '점'], ['퍼스트 광주', '퍼스트 ' + B.n], ['062-714-2605', B.tel], ['김윤희', '○○○'], ['514-94-19410', '000-00-00000'],
    ['제6986호', '제0000호'], ['jykimcoach@kakao.com', '지점 메일 (예시)']];
  var telD = B.tel.replace(/\D/g, '');
  function fixText(s) { for (var i = 0; i < MAP.length; i++) if (s.indexOf(MAP[i][0]) > -1) s = s.split(MAP[i][0]).join(MAP[i][1]); return s; }
  function walk(root) {
    if (!MAP.length || !root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) { var v = n.nodeValue; if (v && /광주|062|김윤희|514-94|6986|jykim|상무중앙로/.test(v)) { var x = fixText(v); if (x !== v) n.nodeValue = x; } }
    if (root.querySelectorAll) root.querySelectorAll('a[href^="tel:0627142605"],a[href^="tel:062-714-2605"]').forEach(function (a) { a.href = 'tel:' + telD; });
  }
  function fixTitle() { if (MAP.length && document.title) { var t = fixText(document.title); if (t !== document.title) document.title = t; } }
  /* ── 위쪽 띠 ── */
  var css = 'html.gjbs body{padding-top:52px!important}' +
    '#gjbsBar{position:fixed;left:0;right:0;top:0;z-index:2147483000;background:#2a1810;color:#fff;font:600 13px/1.3 -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;padding:7px 8px;padding-top:calc(7px + env(safe-area-inset-top));display:flex;align-items:center;gap:5px;box-shadow:0 4px 14px rgba(0,0,0,.25)}' +
    '#gjbsBar button{border:0;border-radius:9px;padding:8px 9px;font:700 12.5px/1 inherit;font-family:inherit;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;white-space:nowrap}#gjbsBar button.on{background:#f9c53a;color:#2a1810}' +
    '#gjbsBar .br{background:' + B.c + ';margin-right:auto}' +
    '#gjbsSheet{position:fixed;inset:0;z-index:2147483300;background:rgba(0,0,0,.45);display:flex;align-items:flex-end}#gjbsSheet>div{background:#fff;width:100%;border-radius:20px 20px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));font-family:-apple-system,"Noto Sans KR",sans-serif}' +
    '#gjbsSheet h3{margin:0 0 12px;font-size:17px;color:#2a1810}#gjbsSheet button{display:block;width:100%;text-align:left;border:1px solid #eee;background:#faf6f1;border-radius:14px;padding:14px;margin-bottom:8px;font:700 15px inherit;font-family:inherit;color:#2a1810}#gjbsSheet button small{display:block;font-weight:500;color:#8a7768;font-size:12px;margin-top:3px}' +
    '#gjbsToast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:2147483500;background:rgba(42,24,16,.94);color:#fff;border-radius:12px;padding:11px 16px;font:600 14px/1.4 -apple-system,"Noto Sans KR",sans-serif;max-width:86%;text-align:center}';
  function addCss() { if (document.getElementById('gjbsCss')) return; var s = document.createElement('style'); s.id = 'gjbsCss'; s.textContent = css; (document.head || document.documentElement).appendChild(s); }
  function toast(m) { var t = document.getElementById('gjbsToast'); if (!t) { t = document.createElement('div'); t.id = 'gjbsToast'; document.body.appendChild(t); } t.textContent = m; t.hidden = false; clearTimeout(toast.k); toast.k = setTimeout(function () { t.hidden = true; }, 2600); }
  window.gjdmToast = toast;
  function setRole(r) {
    ['gjs', 'gjp', 'gjat', 'gjatT', 'gjadm', 'gjcert', 'gjex', 'gjsp', 'gjpv', 'gjstaff', 'gjstaffnm'].forEach(function (k) { rm(P + k); });
    if (r === 'stu') { put('gjp', '01012345678'); put('gjs', '1'); }
    if (r === 'adm') { put('gjat', FAKE_TOKEN); put('gjatT', String(Date.now())); put('gjadm', '1'); put('gjcert', '1'); }
    st.role = r; save();
    try { sessionStorage.removeItem('gjexv'); sessionStorage.removeItem('gjexc'); } catch (e) {}
    location.href = 'index.html' + (r === 'visit' ? '#home' : '#student');
    setTimeout(function () { location.reload(); }, 50);
  }
  window.GJBR_ROLE = setRole;
  if (st.role === 'adm' && !rd(P + 'gjat')) { put('gjat', FAKE_TOKEN); put('gjatT', String(Date.now())); put('gjadm', '1'); put('gjcert', '1'); }
  function sheet() {
    var s = document.createElement('div'); s.id = 'gjbsSheet';
    s.innerHTML = '<div><h3>지점 바꾸기</h3>' + Object.keys(CFG).map(function (k) { return '<button data-b="' + k + '">' + (k === st.br ? '✓ ' : '') + CFG[k].n + '점<small>' + CFG[k].n + '점 앱으로 바뀌어요</small></button>'; }).join('') +
      '<button data-b="hq">🏢 지점 통합 관리<small>세 지점을 한 화면에서 봐요</small></button></div>';
    s.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { s.remove(); return; } var k = b.dataset.b;
      if (k === 'hq') { location.href = 'hq.html'; return; }
      if (k === st.br) { s.remove(); return; }
      st.br = k; save(); location.href = 'index.html' + (st.role === 'visit' ? '#home' : '#student'); setTimeout(function () { location.reload(); }, 50); });
    document.body.appendChild(s); GJSHEET(s);
  }
  function bar() {
    if (document.getElementById('gjbsBar')) return;
    addCss(); document.documentElement.classList.add('gjbs');
    var b = document.createElement('div'); b.id = 'gjbsBar';
    var RL = [['visit', '상담자'], ['stu', '수강생'], ['adm', '관리자']];
    b.innerHTML = '<button type="button" class="br" data-s="1">🏫 ' + B.n + '점 ▾</button>' + RL.map(function (x) { return '<button type="button" data-r="' + x[0] + '"' + (st.role === x[0] ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('');
    b.addEventListener('click', function (e) { var x = e.target.closest('button'); if (!x) return; if (x.dataset.s) { sheet(); return; }
      if (x.dataset.r === st.role && page === 'index.html') { toast('지금 ' + x.textContent + ' 화면이에요.'); return; } setRole(x.dataset.r); });
    document.body.appendChild(b);
    if (!st.hi) { st.hi = 1; save(); toast('위쪽에서 지점과 상담자·수강생·관리자 화면을 바꿔 볼 수 있어요.'); }
  }
  document.addEventListener('DOMContentLoaded', function () {
    walk(document.body); fixTitle(); bar();
    if (MAP.length) new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 3) { var v = fixText(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; } else if (n.nodeType === 1) walk(n); }); if (m.type === 'characterData') { var v2 = fixText(m.target.nodeValue); if (v2 !== m.target.nodeValue) m.target.nodeValue = v2; } }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
    if (st.role === 'stu' && page === 'index.html' && /student/.test(location.hash)) setTimeout(function () { var ci = document.getElementById('code'), m = document.getElementById('mine'), f = document.getElementById('codeForm'); if (ci && f && m && !m.innerHTML.trim()) { ci.value = '010-1234-5678'; if (f.requestSubmit) f.requestSubmit(); else f.querySelector('button').click(); } }, 400);
    if (st.role === 'adm' && typeof window.showAdmin === 'function' && /student/.test(location.hash)) { try { var ci = document.getElementById('code'); if (ci) ci.value = ''; window.showAdmin(); } catch (e) {} }
  });
  /* 문자 보내기 · 알림 받기는 샘플에서 막아요 */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="sms:"]');
    if (a && page === 'consult.html' && window.GJSMS) { var cd = a.closest('[data-i]'), it = null;
      try { var LL = (0, eval)('typeof L!=="undefined"?L:null'); if (cd && LL) it = LL[+cd.dataset.i]; } catch (x) {}
      if (it) { e.preventDefault(); e.stopPropagation();
        GJSMS({ br: st.br, n: it.n, tel: it.tel, subj: it.subj, st: it.ended ? '취소' : it.st, d: it.trial && it.trial.d || it.d, t: it.trial ? (it.trial.time || it.t) : it.t }, function () { toast('샘플이라 실제로 보내지 않아요. 실제 앱에서는 이 내용이 채워진 문자 앱이 열려요.'); });
        return; } }
    if (a) { e.preventDefault(); e.stopPropagation(); toast('샘플 화면에서는 문자가 실제로 보내지지 않아요. 실제로는 내용이 채워진 문자 앱이 열려요.'); return; }
    var n = e.target.closest && e.target.closest('#ntcOn,#pushBtn,[data-push],.pushbtn');
    if (n) { e.preventDefault(); e.stopPropagation(); toast('샘플 화면에서는 알림 받기를 켜지 않아요.'); }
  }, true);
})();
