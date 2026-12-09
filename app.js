// OPIc 연습 앱: 문제 목록, 질문 듣기, 말하기(받아쓰기+녹음), 답안 비교, 연습 기록.
(function () {
  'use strict';
  const QS = window.OPIC_QS;
  const app = document.getElementById('app');
  const STORE = 'opic.v1';
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const isAndroid = /Android/i.test(navigator.userAgent);
  const TARGET = 120; // 목표 답변 시간(초)

  // ---------- 저장 ----------
  function load() {
    try { const s = JSON.parse(localStorage.getItem(STORE)); if (s && s.att) { s.edit = s.edit || {}; return s; } } catch (e) {}
    return { att: {}, set: {}, edit: {} };
  }
  let store = load();
  // 직접 수정한 답안이 있으면 그것을, 없으면 원래 답안을 쓴다.
  const ansOf = q => (store.edit[q.id] ? store.edit[q.id].a : q.a);
  const koOf = q => (store.edit[q.id] ? store.edit[q.id].aKo : q.aKo);
  function save() { try { localStorage.setItem(STORE, JSON.stringify(store)); } catch (e) {} }
  const setting = (k, d) => (k in store.set ? store.set[k] : d);
  function setSetting(k, v) { store.set[k] = v; save(); }

  // ---------- 도구 ----------
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const paras = s => s.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  const fmt = sec => Math.floor(sec / 60) + ':' + String(Math.floor(sec % 60)).padStart(2, '0');
  let toastT;
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
  }

  // ---------- 비교용 단어 정리 ----------
  const CONTR = {
    "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "it's": 'it is', "that's": 'that is',
    "there's": 'there is', "what's": 'what is', "he's": 'he is', "she's": 'she is', "let's": 'let us',
    "i've": 'i have', "we've": 'we have', "you've": 'you have', "they've": 'they have',
    "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "it'll": 'it will', "i'd": 'i would',
    "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not', "cannot": 'can not',
    "won't": 'will not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
    "couldn't": 'could not', "wouldn't": 'would not', "shouldn't": 'should not', "haven't": 'have not'
  };
  const NUMW = {
    zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
    eleven: '11', twelve: '12', thirteen: '13', fourteen: '14', fifteen: '15', sixteen: '16', seventeen: '17',
    eighteen: '18', nineteen: '19', twenty: '20', thirty: '30', forty: '40', fifty: '50', sixty: '60', hundred: '100', thousand: '1000',
    okay: 'ok'
  };
  function normWord(w) {
    w = w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘`]/g, "'");
    w = w.replace(/%/g, ' percent ');
    const out = [];
    for (let part of w.split(/[\s\-–—/]+/)) {
      part = part.replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, '').replace(/,/g, '');
      if (!part) continue;
      if (CONTR[part]) { out.push(...CONTR[part].split(' ')); continue; }
      if (part.endsWith("'s")) part = part.slice(0, -2);
      part = part.replace(/'/g, '');
      if (!part) continue;
      out.push(NUMW[part] || part);
    }
    return out;
  }
  // 문장을 화면용 단어 목록 + 비교용 토큰 목록으로 나눈다.
  function tokenize(text) {
    const disp = text.split(/(\s+)/); // 공백도 보존
    const toks = []; // {t, d}
    disp.forEach((d, i) => { if (/\S/.test(d)) normWord(d).forEach(t => toks.push({ t, d: i })); });
    return { disp, toks };
  }
  // 최장 공통 부분열로 일치한 토큰 표시
  function lcs(a, b) {
    const n = a.length, m = b.length;
    const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const ma = new Uint8Array(n), mb = new Uint8Array(m);
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { ma[i] = 1; mb[j] = 1; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
    }
    return { ma, mb, len: dp[0][0] };
  }
  function compare(answer, spoken) {
    const A = tokenize(answer), S = tokenize(spoken);
    const r = lcs(A.toks.map(x => x.t), S.toks.map(x => x.t));
    const mark = (X, m) => {
      const hit = {}, tot = {};
      X.toks.forEach((x, k) => { tot[x.d] = (tot[x.d] || 0) + 1; hit[x.d] = (hit[x.d] || 0) + m[k]; });
      return X.disp.map((d, i) => {
        if (!(i in tot)) return esc(d);
        const ok = hit[i] * 2 >= tot[i];
        return ok ? esc(d) : `<span class="${X === A ? 'w-miss' : 'w-extra'}">${esc(d)}</span>`;
      }).join('');
    };
    const pct = A.toks.length ? Math.round(r.len / A.toks.length * 100) : 0;
    return { pct, ansHtml: mark(A, r.ma), spokenHtml: mark(S, r.mb), spokenCount: S.toks.length };
  }

  // ---------- 영어 음성 읽기 ----------
  let voice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices().filter(v => /^en[-_]US/i.test(v.lang));
    voice = vs.find(v => /Google US English/i.test(v.name)) || vs.find(v => /Samantha|Aria|Jenny|Natural/i.test(v.name)) || vs[0] || null;
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  let speakingBtn = null;
  function stopSpeak() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    if (speakingBtn) { speakingBtn.textContent = speakingBtn.dataset.label; speakingBtn = null; }
  }
  function speak(text, btn) {
    if (!('speechSynthesis' in window)) { toast('이 브라우저는 영어 읽기를 지원하지 않습니다.'); return; }
    const was = speakingBtn === btn;
    stopSpeak();
    if (was) return;
    // 크롬은 긴 문장을 한 번에 읽으면 중간에 끊기므로 문장 단위로 나눠 읽는다.
    const parts = text.replace(/\n+/g, ' ').match(/[^.!?]+[.!?"]*\s*/g) || [text];
    const rate = setting('rate', 0.95);
    speakingBtn = btn; btn.dataset.label = btn.dataset.label || btn.textContent; btn.textContent = '■ 멈추기';
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p.trim());
      u.lang = 'en-US'; u.rate = rate; if (voice) u.voice = voice;
      if (i === parts.length - 1) u.onend = () => { if (speakingBtn === btn) stopSpeak(); };
      speechSynthesis.speak(u);
    });
  }

  // ---------- 말하기(받아쓰기 + 녹음) ----------
  const R = { on: false, rec: null, committed: '', sessFinal: '', interim: '', t0: 0, sec: 0, tick: null, media: null, stream: null, chunks: [], audioUrl: null, q: null, finished: false };

  function startSpeaking(q) {
    stopSpeak();
    if (R.audioUrl) { URL.revokeObjectURL(R.audioUrl); R.audioUrl = null; }
    Object.assign(R, { on: true, committed: '', sessFinal: '', interim: '', sec: 0, q, finished: false, chunks: [] });
    R.t0 = Date.now();
    R.tick = setInterval(() => { R.sec = (Date.now() - R.t0) / 1000; paintTimer(); }, 250);
    if (SR) startSession();
    if (setting('record', !isAndroid)) startMedia();
    renderPractice(q, { speaking: true });
  }
  function startSession() {
    const r = new SR();
    r.lang = 'en-US'; r.interimResults = true; r.continuous = !isAndroid; r.maxAlternatives = 1;
    R.sessFinal = '';
    r.onresult = e => {
      let f = '', im = '';
      for (let k = 0; k < e.results.length; k++) {
        const t = e.results[k][0].transcript;
        if (e.results[k].isFinal) f += t + ' '; else im += t;
      }
      R.sessFinal = f; R.interim = im; paintLive();
    };
    r.onerror = e => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        toast('마이크 권한이 꺼져 있습니다. 주소창 옆 설정에서 마이크를 허용해 주세요.');
        R.on = false;
      } else if (e.error === 'network') {
        toast('받아쓰기는 인터넷 연결이 필요합니다.');
      }
    };
    r.onend = () => {
      R.committed += R.sessFinal; R.sessFinal = ''; R.interim = '';
      if (R.on) { setTimeout(() => { if (R.on) { try { startSession(); } catch (e) {} } }, 120); }
      else finishSpeaking();
    };
    R.rec = r;
    try { r.start(); } catch (e) {}
  }
  async function startMedia() {
    if (!navigator.mediaDevices || !window.MediaRecorder) return;
    try {
      R.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!R.on) { R.stream.getTracks().forEach(t => t.stop()); return; }
      R.media = new MediaRecorder(R.stream);
      R.media.ondataavailable = e => { if (e.data && e.data.size) R.chunks.push(e.data); };
      R.media.onstop = () => {
        if (R.chunks.length) {
          R.audioUrl = URL.createObjectURL(new Blob(R.chunks, { type: R.media.mimeType || 'audio/webm' }));
          const a = document.getElementById('playback');
          if (a) { a.src = R.audioUrl; a.hidden = false; }
        }
        R.stream && R.stream.getTracks().forEach(t => t.stop());
      };
      R.media.start();
    } catch (e) { /* 녹음이 안 돼도 받아쓰기는 계속 */ }
  }
  function stopSpeaking() {
    if (!R.on) return;
    R.on = false;
    clearInterval(R.tick); R.sec = (Date.now() - R.t0) / 1000;
    if (R.media && R.media.state !== 'inactive') { try { R.media.stop(); } catch (e) {} }
    if (R.rec) { try { R.rec.stop(); } catch (e) { finishSpeaking(); } }
    else finishSpeaking();
    setTimeout(() => { if (!R.finished) finishSpeaking(); }, 2500); // onend가 안 오는 경우 대비
  }
  function finishSpeaking() {
    if (R.finished) return;
    R.finished = true;
    const text = (R.committed + R.sessFinal + R.interim).replace(/\s+/g, ' ').trim();
    renderPractice(R.q, { result: text, sec: R.sec, save: true });
  }
  function paintTimer() {
    const t = document.getElementById('timer'), p = document.getElementById('prog');
    if (!t) return;
    t.innerHTML = fmt(R.sec) + ' <small>/ 2:00</small>';
    p.style.width = Math.min(100, R.sec / TARGET * 100) + '%';
    p.classList.toggle('good', R.sec >= 90);
  }
  function paintLive() {
    const el = document.getElementById('live');
    if (!el) return;
    el.innerHTML = esc(R.committed + R.sessFinal) + (R.interim ? `<span class="interim">${esc(R.interim)}</span>` : '');
    el.scrollTop = el.scrollHeight;
  }

  // ---------- 화면 ----------
  function route() {
    if (R.on) { R.on = false; try { R.rec && R.rec.abort(); } catch (e) {} clearInterval(R.tick); if (R.media && R.media.state !== 'inactive') try { R.media.stop(); } catch (e) {} R.finished = true; }
    stopSpeak();
    const m = location.hash.match(/^#\/(q|set)\/([\w-]+)/);
    const q = m && m[1] === 'q' && QS.find(x => x.id === m[2]);
    const set = m && m[1] === 'set' && SETS.find(s => s.id === m[2]);
    if (q) renderPractice(q, {});
    else if (set) renderSet(set);
    else renderHome();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  const SETS = window.OPIC_SETS;
  const setQs = setId => QS.filter(x => x.set === setId);
  function bestOf(id) {
    const a = store.att[id] || [];
    return a.length ? Math.max(...a.map(x => x.pct)) : null;
  }

  // 첫 화면: 질문 세트 고르기 (최신 세트가 위)
  function renderHome() {
    let html = `<div class="wrap"><div class="top"><h1>OPIc 연습</h1><p>난이도 5 · IH 목표 · 연습할 질문 세트를 고르세요.</p></div>`;
    SETS.slice().reverse().forEach((s, k) => {
      const qs = setQs(s.id);
      const done = qs.filter(q => (store.att[q.id] || []).length).length;
      const bests = qs.map(q => bestOf(q.id)).filter(b => b !== null);
      const avg = bests.length ? Math.round(bests.reduce((x, y) => x + y, 0) / bests.length) : null;
      html += `<button class="item" data-set="${s.id}"><span class="num">${SETS.length - k}</span>
        <span class="t"><span class="k">${esc(s.title)}${s.date ? ' · ' + esc(s.date) : ''}${k === 0 ? ' · 최신' : ''}</span><span class="s">${esc(s.sub || '')}</span></span>
        <span class="score">${avg === null ? `${qs.length}문항` : `<b>${avg}%</b>${done}/${qs.length} 연습`}</span></button>`;
    });
    html += `<div class="note">
      <b>사용법</b><br>
      세트를 고른 뒤 문제를 누르고 ① 질문 듣기 → ② 말하기 시작을 누르고 2분 가까이 답하기 → ③ 멈추면 외운 답안과 비교해 빠뜨린 부분이 빨간색으로 표시됩니다.<br>
      받아쓰기는 발음에 따라 틀리게 적힐 수 있으니, 점수는 참고용으로 보고 녹음을 같이 들어 보세요.
      ${SR ? '' : '<br><b>이 브라우저는 받아쓰기를 지원하지 않습니다.</b> 크롬(안드로이드·PC)이나 아이폰 사파리에서 열어 주세요.'}
    </div>
    <div class="note">
      <b>설정</b>
      <div class="row" style="margin-top:6px"><span>목소리 녹음</span><span class="spacer"></span>
        <span class="seg"><button data-rec="1" class="${setting('record', !isAndroid) ? 'on' : ''}">켜기</button><button data-rec="0" class="${setting('record', !isAndroid) ? '' : 'on'}">끄기</button></span></div>
      <div class="row" style="margin-top:6px"><span>읽기 속도</span><span class="spacer"></span>
        <span class="seg">${[0.8, 0.95, 1.1].map(r => `<button data-rate="${r}" class="${setting('rate', 0.95) === r ? 'on' : ''}">${r === 0.8 ? '느리게' : r === 0.95 ? '보통' : '빠르게'}</button>`).join('')}</span></div>
      ${isAndroid ? '<div style="margin-top:6px">안드로이드에서는 녹음과 받아쓰기를 같이 켜면 받아쓰기가 안 될 수 있어 녹음이 기본으로 꺼져 있습니다.</div>' : ''}
    </div></div>`;
    app.innerHTML = html;
    app.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { location.hash = '#/set/' + b.dataset.set; });
    app.querySelectorAll('[data-rec]').forEach(b => b.onclick = () => { setSetting('record', b.dataset.rec === '1'); renderHome(); });
    app.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => { setSetting('rate', Number(b.dataset.rate)); renderHome(); });
  }

  // 세트 안의 문제 목록
  function renderSet(s) {
    let html = `<div class="wrap">
      <div class="bar"><button class="btn ghost" data-home>← 세트 목록</button></div>
      <div class="top"><h1>${esc(s.title)}</h1><p>${esc(s.sub || '')}</p></div>`;
    let lastGroup = '';
    setQs(s.id).forEach(q => {
      if (q.group !== lastGroup) { html += `<div class="grp">${esc(q.group)}</div>`; lastGroup = q.group; }
      const n = (store.att[q.id] || []).length, b = bestOf(q.id);
      html += `<button class="item" data-go="${q.id}"><span class="num">${q.num}</span>
        <span class="t"><span class="k">${esc(q.kind)}</span><span class="s">${esc(q.qKo)}</span></span>
        <span class="score">${b === null ? '아직 안 함' : `<b>${b}%</b>${n}회`}</span></button>`;
    });
    html += `</div>`;
    app.innerHTML = html;
    app.querySelector('[data-home]').onclick = () => { location.hash = '#/'; };
    app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { location.hash = '#/q/' + b.dataset.go; });
  }

  // opt: {speaking} | {result, sec, save} | {}
  function renderPractice(q, opt) {
    const list = setQs(q.set), i = list.indexOf(q), prev = list[i - 1], next = list[i + 1];
    const showA = !!opt.showA, showKo = setting('showKo', false);
    let cmp = null;
    if (opt.result !== undefined) {
      cmp = compare(ansOf(q), opt.result);
      if (opt.save && opt.result) {
        const list = store.att[q.id] = store.att[q.id] || [];
        list.push({ t: Date.now(), pct: cmp.pct, sec: Math.round(opt.sec), w: cmp.spokenCount });
        if (list.length > 30) list.shift();
        save();
      }
    }
    const hist = (store.att[q.id] || []).slice(-5).reverse();
    const ansParas = paras(ansOf(q)), koParas = paras(koOf(q)), edited = !!store.edit[q.id];

    let html = `<div class="wrap">
      <div class="bar">
        <button class="btn ghost" data-nav="home">← 목록</button>
        <span class="pos">${q.num}번 <small style="color:var(--sub);font-weight:500">/ ${list.length}</small></span>
        <button class="btn ghost" data-nav="prev" ${prev ? '' : 'disabled'}>이전</button>
        <button class="btn ghost" data-nav="next" ${next ? '' : 'disabled'}>다음</button>
      </div>

      <div class="card">
        <div class="tags"><span class="tag">${esc(q.group)}</span><span class="tag">${esc(q.kind)}</span></div>
        <div class="row">
          <button class="btn primary" id="playQ">▶ 질문 듣기</button>
        </div>
        <p class="qen">${esc(q.q)}</p>
        <p class="qko">${esc(q.qKo)}</p>
        <p class="tip">${esc(q.tip)}</p>
      </div>

      <div class="card recbox">
        <div class="timer" id="timer">${fmt(opt.sec || 0)} <small>/ 2:00</small></div>
        <div class="prog"><i id="prog" class="${(opt.sec || 0) >= 90 ? 'good' : ''}" style="width:${Math.min(100, (opt.sec || 0) / TARGET * 100)}%"></i></div>
        <button class="mic ${opt.speaking ? 'on' : ''}" id="mic">${opt.speaking ? '멈추기' : '말하기<br>시작'}</button>
        ${opt.speaking ? `<div class="live" id="live"></div>` : ''}
        ${!opt.speaking && !SR ? `<div class="warnbox">이 브라우저는 받아쓰기를 지원하지 않습니다. 아래 칸에 직접 입력해서 비교할 수도 있습니다.</div>` : ''}
        ${!opt.speaking && (cmp || !SR) ? `<textarea id="edit" placeholder="받아쓴 글. 잘못 적힌 단어를 고치고 '다시 비교'를 누를 수 있습니다.">${esc(opt.result || '')}</textarea>
          <div class="row" style="justify-content:flex-end;margin-top:6px"><button class="btn" id="recompare">다시 비교</button></div>` : ''}
        <audio id="playback" controls ${R.audioUrl && !opt.speaking ? `src="${R.audioUrl}"` : 'hidden'}></audio>
      </div>`;

    if (cmp) {
      const wpm = opt.sec > 5 ? Math.round(cmp.spokenCount / (opt.sec / 60)) : 0;
      html += `<div class="card">
        <div class="stats">
          <div class="stat"><b>${cmp.pct}%</b><span>답안 일치</span></div>
          <div class="stat"><b>${fmt(opt.sec || 0)}</b><span>말한 시간</span></div>
          <div class="stat"><b>${cmp.spokenCount}</b><span>단어 수${wpm ? ` · 분당 ${wpm}` : ''}</span></div>
        </div>
        ${(opt.sec || 0) < 60 && opt.result ? `<p class="tip" style="margin-top:0">1분이 안 됐습니다. IH는 1분 30초~2분 정도 이어 말하는 것이 목표입니다.</p>` : ''}
        <h3>외운 답안과 비교</h3>
        <p class="legend"><i class="w-miss">빨간색</i> = 말하지 않았거나 다르게 받아쓰인 부분</p>
        <div class="diff">${paras(cmp.ansHtml.replace(/\n\s*\n/g, '\n\n')).map(p => `<p>${p}</p>`).join('')}</div>
        <h3>내가 말한 내용</h3>
        <p class="legend"><i class="w-extra">노란색</i> = 답안에 없는 말 (틀린 게 아니라 내가 바꿔 말한 부분일 수 있음)</p>
        <div class="diff"><p>${cmp.spokenHtml || '<span style="color:var(--sub)">받아쓴 글이 없습니다.</span>'}</p></div>
      </div>`;
    }

    if (opt.editing) {
      html += `<div class="card ans" id="ansCard">
        <h3 style="margin-top:0">답안 수정</h3>
        <p class="legend">문단은 빈 줄로 나눕니다. 영어와 해석의 문단 수를 맞추면 해석이 문단마다 짝지어 나옵니다.</p>
        <label class="lbl" for="editA">영어 답안</label>
        <textarea id="editA" rows="14">${esc(ansOf(q))}</textarea>
        <label class="lbl" for="editKo">해석</label>
        <textarea id="editKo" rows="10">${esc(koOf(q))}</textarea>
        <div class="row" style="margin-top:10px">
          ${edited ? '<button class="btn ghost" id="resetA">원래 답안으로</button>' : ''}
          <span class="spacer"></span>
          <button class="btn" id="cancelA">취소</button>
          <button class="btn primary" id="saveA">저장</button>
        </div>
      </div>`;
    } else {
      html += `<div class="card ans" id="ansCard">
        <div class="row">
          <button class="btn" id="toggleA">${showA ? '답안 가리기' : '답안 보기'}</button>
          ${showA ? `<button class="btn" id="toggleKo">${showKo ? '해석 가리기' : '해석 보기'}</button>
          <span class="spacer"></span><button class="btn" id="editBtn">수정</button><button class="btn" id="playA">▶ 답안 듣기</button>` : ''}
        </div>
        ${showA && edited ? '<p class="legend" style="margin:10px 0 0">직접 수정한 답안입니다.</p>' : ''}
        ${showA ? `<div style="margin-top:12px">${ansParas.map((p, k) => `<p>${esc(p)}</p>${showKo && koParas[k] ? `<p class="ko">${esc(koParas[k])}</p>` : ''}`).join('')}</div>` : ''}
      </div>`;
    }

    if (hist.length) {
      html += `<div class="card"><h3 style="margin-top:0">최근 연습</h3><ul class="hist">${hist.map(h => {
        const d = new Date(h.t);
        return `<li>${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} · ${h.pct}% · ${fmt(h.sec)} · ${h.w}단어</li>`;
      }).join('')}</ul></div>`;
    }
    html += `</div>`;
    app.innerHTML = html;

    // 이벤트
    app.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => {
      const n = b.dataset.nav;
      location.hash = n === 'home' ? '#/set/' + q.set : '#/q/' + (n === 'prev' ? prev : next).id;
    });
    document.getElementById('playQ').onclick = e => speak(q.q, e.currentTarget);
    document.getElementById('mic').onclick = () => {
      if (R.on) stopSpeaking();
      else if (!SR) toast('이 브라우저는 받아쓰기를 지원하지 않습니다. 아래 칸에 직접 입력해 비교할 수 있습니다.');
      else startSpeaking(q);
    };
    if (!SR && !opt.speaking && !cmp) {
      // 받아쓰기가 없는 브라우저: 직접 입력 칸
      const box = app.querySelector('.recbox');
      box.insertAdjacentHTML('beforeend', `<textarea id="edit" placeholder="말한 내용을 직접 입력"></textarea><div class="row" style="justify-content:flex-end;margin-top:6px"><button class="btn" id="recompare">비교하기</button></div>`);
    }
    const rc = document.getElementById('recompare');
    if (rc) rc.onclick = () => {
      const txt = document.getElementById('edit').value.trim();
      renderPractice(q, { result: txt, sec: opt.sec || 0, save: !cmp && !!txt, showA });
    };
    const reopen = extra => {
      renderPractice(q, Object.assign({}, opt, { save: false }, extra));
      const c = document.getElementById('ansCard'); if (c) c.scrollIntoView({ block: 'start' });
    };
    const on = (id, fn) => { const el = document.getElementById(id); if (el) el.onclick = fn; };
    on('toggleA', () => renderPractice(q, Object.assign({}, opt, { save: false, showA: !showA })));
    on('toggleKo', () => { setSetting('showKo', !showKo); renderPractice(q, Object.assign({}, opt, { save: false })); });
    on('playA', e => speak(ansOf(q), e.currentTarget));
    on('editBtn', () => { stopSpeak(); reopen({ editing: true, showA: true }); });
    on('cancelA', () => reopen({ editing: false, showA: true }));
    on('saveA', () => {
      const a = document.getElementById('editA').value.trim(), ko = document.getElementById('editKo').value.trim();
      if (!a) { toast('영어 답안이 비어 있습니다.'); return; }
      if (a === q.a.trim() && ko === q.aKo.trim()) delete store.edit[q.id];
      else store.edit[q.id] = { a, aKo: ko, t: Date.now() };
      save(); toast('저장했습니다. 이 기기에만 저장됩니다.');
      reopen({ editing: false, showA: true });
    });
    on('resetA', () => {
      if (!confirm('원래 답안으로 되돌릴까요? 직접 수정한 내용은 지워집니다.')) return;
      delete store.edit[q.id]; save(); toast('원래 답안으로 되돌렸습니다.');
      reopen({ editing: false, showA: true });
    });
    if (opt.speaking) { paintTimer(); paintLive(); }
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  route();
})();
