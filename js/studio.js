/**
 * Cổng Phòng Lab Nhạc Cụ & Lý Thuyết Tương Tác (Lớp 6 - 7 - 8 - 9)
 * Kế thừa Đàn Piano Ảo C4-C5 (piano-ao-tonejs.md) + Studio Web Audio (am-nhac-6-kntt)
 */
window.MusicStudio = (() => {
  const PIANO_KEYS = [
    { note: 'C4',  type: 'white', en: 'C',  vi: 'Đô',   kbd: 'a' },
    { note: 'C#4', type: 'black', en: 'C#', vi: 'Đô#',  kbd: 'w', whiteIndex: 0 },
    { note: 'D4',  type: 'white', en: 'D',  vi: 'Rê',   kbd: 's' },
    { note: 'D#4', type: 'black', en: 'D#', vi: 'Rê#',  kbd: 'e', whiteIndex: 1 },
    { note: 'E4',  type: 'white', en: 'E',  vi: 'Mi',   kbd: 'd' },
    { note: 'F4',  type: 'white', en: 'F',  vi: 'Pha',  kbd: 'f' },
    { note: 'F#4', type: 'black', en: 'F#', vi: 'Pha#', kbd: 't', whiteIndex: 3 },
    { note: 'G4',  type: 'white', en: 'G',  vi: 'Son',  kbd: 'g' },
    { note: 'G#4', type: 'black', en: 'G#', vi: 'Son#', kbd: 'y', whiteIndex: 4 },
    { note: 'A4',  type: 'white', en: 'A',  vi: 'La',   kbd: 'h' },
    { note: 'A#4', type: 'black', en: 'A#', vi: 'La#',  kbd: 'u', whiteIndex: 5 },
    { note: 'B4',  type: 'white', en: 'B',  vi: 'Si',   kbd: 'j' },
    { note: 'C5',  type: 'white', en: 'C',  vi: 'Đô₂',  kbd: 'k' }
  ];

  const RECORDER_NOTES = [
    { note: 'B4', vi: 'Si (B)', desc: 'Ngón cái bịt lỗ 0 + ngón trỏ trái bịt lỗ 1.', holes: { thumb: true, h1: true, h2: false, h3: false } },
    { note: 'A4', vi: 'La (A)', desc: 'Ngón cái lỗ 0 + trỏ lỗ 1 + giữa lỗ 2.', holes: { thumb: true, h1: true, h2: true, h3: false } },
    { note: 'G4', vi: 'Son (G)', desc: 'Ngón cái lỗ 0 + ba ngón trỏ, giữa, áp út bịt lỗ 1–2–3.', holes: { thumb: true, h1: true, h2: true, h3: true } }
  ];

  function mountPiano(container, registerCleanup, opts = {}) {
    let timbre = opts.timbre || 'piano';
    let volume = opts.volume || 0.36;
    const activeNotes = new Set();
    const keyEls = {};
    const kbdMap = {};

    container.innerHTML = `
      <div class="studio-panel">
        <div class="studio-head">
          <div>
            <h3>🎹 Đàn Piano Ảo 1 Quãng Tám (C4 – C5)</h3>
            <p class="studio-sub">Chạm màn hình, bấm chuột hoặc dùng bàn phím máy tính (A–K phím trắng · W E T Y U phím đen)</p>
          </div>
          <div class="note-readout">Nốt đang phát: <strong class="js-readout">—</strong></div>
        </div>
        <div class="piano-scroll">
          <div class="piano-board js-piano-board"></div>
        </div>
        <div class="studio-controls">
          <button type="button" class="st-btn primary js-scale-c">▶ Gam Đô trưởng (C4 → C5)</button>
          <button type="button" class="st-btn js-chord-c">🎶 Hợp âm Đô trưởng (C–E–G)</button>
          <button type="button" class="st-btn js-chord-am">🎶 Hợp âm La thứ (A–C–E)</button>
          <button type="button" class="st-btn js-timbre">🔊 Âm sắc: Piano</button>
          ${opts.showDynamics ? `
            <button type="button" class="st-btn js-dyn" data-vol="0.18">p (Nhẹ)</button>
            <button type="button" class="st-btn js-dyn active" data-vol="0.36">mf (Vừa)</button>
            <button type="button" class="st-btn js-dyn" data-vol="0.56">f (Mạnh)</button>
          ` : ''}
        </div>
      </div>
    `;

    const board = container.querySelector('.js-piano-board');
    const readout = container.querySelector('.js-readout');
    const isMobile = window.innerWidth <= 640;
    const WHITE_W = isMobile ? 52 : 68;
    const BLACK_W = isMobile ? 32 : 42;

    function press(item) {
      if (activeNotes.has(item.note)) return;
      activeNotes.add(item.note);
      window.MusicAudio.startNote(item.note, timbre, volume);
      if (keyEls[item.note]) keyEls[item.note].classList.add('active');
      readout.textContent = `${item.note} (${item.vi})`;
    }

    function release(item) {
      if (!activeNotes.has(item.note)) return;
      activeNotes.delete(item.note);
      window.MusicAudio.stopNote(item.note, 0.25);
      if (keyEls[item.note]) keyEls[item.note].classList.remove('active');
    }

    PIANO_KEYS.forEach(item => {
      const el = document.createElement('div');
      el.className = `p-key ${item.type}`;
      if (item.type === 'black') {
        el.style.left = `${(item.whiteIndex + 1) * WHITE_W - BLACK_W / 2}px`;
      }
      el.innerHTML = `<span class="p-en">${item.en}</span><span class="p-vi">${item.vi}</span><span class="p-kbd">${item.kbd.toUpperCase()}</span>`;
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); press(item); });
      el.addEventListener('pointerup', () => release(item));
      el.addEventListener('pointerleave', () => release(item));
      el.addEventListener('pointercancel', () => release(item));
      board.appendChild(el);
      keyEls[item.note] = el;
      kbdMap[item.kbd] = item;
    });

    const onKeyDown = (e) => {
      if (e.repeat || ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      const item = kbdMap[e.key.toLowerCase()];
      if (item) press(item);
    };
    const onKeyUp = (e) => {
      const item = kbdMap[e.key.toLowerCase()];
      if (item) release(item);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    registerCleanup(() => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    });

    container.querySelector('.js-scale-c').addEventListener('click', () => {
      const whites = PIANO_KEYS.filter(k => k.type === 'white');
      window.MusicAudio.playSequence(
        whites.map(k => ({ note: k.note, beats: 1 })),
        112,
        timbre,
        (idx) => {
          const it = whites[idx];
          readout.textContent = `${it.note} (${it.vi})`;
          Object.values(keyEls).forEach(el => el.classList.remove('active'));
          if (keyEls[it.note]) keyEls[it.note].classList.add('active');
        },
        () => Object.values(keyEls).forEach(el => el.classList.remove('active'))
      );
    });

    container.querySelector('.js-chord-c').addEventListener('click', () => {
      window.MusicAudio.playChord(['C4', 'E4', 'G4'], 1.1, timbre, 0.28);
      readout.textContent = 'Hợp âm C (Đô – Mi – Son)';
      ['C4', 'E4', 'G4'].forEach(n => keyEls[n]?.classList.add('active'));
      setTimeout(() => ['C4', 'E4', 'G4'].forEach(n => keyEls[n]?.classList.remove('active')), 650);
    });

    container.querySelector('.js-chord-am').addEventListener('click', () => {
      window.MusicAudio.playChord(['A3', 'C4', 'E4'], 1.1, timbre, 0.28);
      readout.textContent = 'Hợp âm Am (La – Đô – Mi)';
      ['C4', 'E4', 'A4'].forEach(n => keyEls[n]?.classList.add('active'));
      setTimeout(() => ['C4', 'E4', 'A4'].forEach(n => keyEls[n]?.classList.remove('active')), 650);
    });

    const timbres = [
      { id: 'piano', label: '🔊 Âm sắc: Piano' },
      { id: 'soft', label: '🔊 Âm sắc: Dịu nhẹ (Sine)' },
      { id: 'recorder', label: '🔊 Âm sắc: Sáo Recorder' },
      { id: 'melodica', label: '🔊 Âm sắc: Kèn phím' }
    ];
    let tIdx = timbres.findIndex(t => t.id === timbre);
    if (tIdx < 0) tIdx = 0;
    const timbreBtn = container.querySelector('.js-timbre');
    timbreBtn.addEventListener('click', () => {
      tIdx = (tIdx + 1) % timbres.length;
      timbre = timbres[tIdx].id;
      timbreBtn.textContent = timbres[tIdx].label;
    });

    container.querySelectorAll('.js-dyn').forEach(btn => {
      btn.addEventListener('click', () => {
        volume = parseFloat(btn.dataset.vol);
        container.querySelectorAll('.js-dyn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  function mountMetronomeAndConducting(container, registerCleanup) {
    let meter = '2/4';
    let bpm = 96;
    let running = false;
    let beat = 0;
    let timer = null;

    container.innerHTML = `
      <div class="studio-panel">
        <div class="studio-head">
          <div>
            <h3>🎼 Máy Giữ Nhịp &amp; Sơ Đồ Đánh Nhịp (2/4 – 3/4 – 4/4)</h3>
            <p class="studio-sub">Luyện đánh nhịp đồng bộ phách mạnh/nhẹ cho cả 4 khối 6–7–8–9</p>
          </div>
          <div class="note-readout">Phách: <strong class="js-beat-txt">—</strong></div>
        </div>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 16px; align-items:center;">
          <div style="text-align:center;" class="js-conduct-svg"></div>
          <div>
            <div class="studio-controls" style="margin-top:0;">
              <button type="button" class="st-btn active js-meter" data-m="2/4">Nhịp 2/4</button>
              <button type="button" class="st-btn js-meter" data-m="3/4">Nhịp 3/4</button>
              <button type="button" class="st-btn js-meter" data-m="4/4">Nhịp 4/4</button>
            </div>
            <div style="margin:14px 0; font-size:0.84rem;">
              Tốc độ (BPM): <strong class="js-bpm-val" style="color:#38bdf8;font-family:var(--font-mono)">96</strong>
              <input type="range" min="56" max="152" value="96" class="js-bpm-range" style="width:100%;margin-top:6px;" />
            </div>
            <button type="button" class="st-btn primary js-metro-toggle">▶ Bắt đầu giữ nhịp</button>
          </div>
        </div>
        <div class="pad-grid">
          <button type="button" class="perc-pad" data-perc="drum">🥁 Trống nhỏ<small>Phách mạnh</small></button>
          <button type="button" class="perc-pad" data-perc="woodblock">🪵 Thanh phách<small>Giữ nhịp</small></button>
          <button type="button" class="perc-pad" data-perc="pat">🦵 Vỗ đùi<small>Body percussion</small></button>
          <button type="button" class="perc-pad" data-perc="clap">👏 Vỗ tay<small>Phách nhẹ</small></button>
        </div>
      </div>
    `;

    const svgWrap = container.querySelector('.js-conduct-svg');
    const beatTxt = container.querySelector('.js-beat-txt');
    const bpmVal = container.querySelector('.js-bpm-val');
    const bpmRange = container.querySelector('.js-bpm-range');
    const toggleBtn = container.querySelector('.js-metro-toggle');

    function maxBeats() { return meter === '2/4' ? 2 : meter === '3/4' ? 3 : 4; }
    function draw() { svgWrap.innerHTML = window.MusicNotation.renderConductingSVG(meter, beat); }
    draw();

    function stop() {
      running = false;
      if (timer) clearInterval(timer);
      timer = null;
      beat = 0;
      beatTxt.textContent = '—';
      toggleBtn.textContent = '▶ Bắt đầu giữ nhịp';
      draw();
    }

    function tick() {
      beat = (beat % maxBeats()) + 1;
      const isStrong = beat === 1;
      const isMed = meter === '4/4' && beat === 3;
      window.MusicAudio.playPercussion(isStrong ? 'drum' : 'woodblock', isStrong || isMed);
      beatTxt.textContent = `${beat}/${maxBeats()} ${isStrong ? '(Mạnh)' : isMed ? '(Mạnh vừa)' : '(Nhẹ)'}`;
      draw();
    }

    function start() {
      stop();
      running = true;
      toggleBtn.textContent = '⏹ Dừng giữ nhịp';
      tick();
      timer = setInterval(tick, (60 / bpm) * 1000);
    }

    toggleBtn.addEventListener('click', () => (running ? stop() : start()));
    bpmRange.addEventListener('input', () => {
      bpm = parseInt(bpmRange.value, 10);
      bpmVal.textContent = bpm;
      if (running) start();
    });

    container.querySelectorAll('.js-meter').forEach(btn => {
      btn.addEventListener('click', () => {
        meter = btn.dataset.m;
        container.querySelectorAll('.js-meter').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (running) start(); else { beat = 0; draw(); }
      });
    });

    container.querySelectorAll('.perc-pad').forEach(pad => {
      pad.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        window.MusicAudio.playPercussion(pad.dataset.perc, pad.dataset.perc === 'drum');
        pad.classList.add('hit');
        setTimeout(() => pad.classList.remove('hit'), 120);
      });
    });

    registerCleanup(stop);
  }

  function mountOscilloscopeLab(container, registerCleanup) {
    container.innerHTML = `
      <div class="studio-panel">
        <div class="studio-head">
          <div>
            <h3>🔬 Phòng Thí Nghiệm 4 Thuộc Tính Âm Thanh (Dao động kí)</h3>
            <p class="studio-sub">Quan sát trực tiếp sóng âm thay đổi theo Cao độ, Trường độ, Cường độ &amp; Âm sắc</p>
          </div>
          <div class="note-readout">Thử nghiệm: <strong class="js-osc-lbl">Chọn nút bên dưới</strong></div>
        </div>
        <canvas class="osc-canvas js-osc-canvas" width="640" height="150"></canvas>
        <div class="studio-controls">
          <button type="button" class="st-btn primary js-exp" data-exp="pitch">↕ Cao độ (C4 → C5)</button>
          <button type="button" class="st-btn js-exp" data-exp="duration">⏱ Trường độ (Ngắn vs Ngân dài)</button>
          <button type="button" class="st-btn js-exp" data-exp="dynamics">🔊 Cường độ (p nhỏ → f lớn)</button>
          <button type="button" class="st-btn js-exp" data-exp="timbre">🎻 Âm sắc (Piano / Sáo / Kèn phím)</button>
        </div>
      </div>
    `;

    const canvas = container.querySelector('.js-osc-canvas');
    const c2d = canvas.getContext('2d');
    const lbl = container.querySelector('.js-osc-lbl');
    let rafId = null;

    function drawWave() {
      const analyser = window.MusicAudio.getAnalyser();
      const buf = new Uint8Array(analyser.fftSize);
      analyser.getByteTimeDomainData(buf);
      c2d.fillStyle = '#020617';
      c2d.fillRect(0, 0, canvas.width, canvas.height);
      c2d.strokeStyle = 'rgba(148, 163, 184, 0.2)';
      c2d.beginPath();
      c2d.moveTo(0, canvas.height / 2);
      c2d.lineTo(canvas.width, canvas.height / 2);
      c2d.stroke();

      c2d.lineWidth = 2.5;
      c2d.strokeStyle = '#38bdf8';
      c2d.beginPath();
      const slice = canvas.width / buf.length;
      for (let i = 0; i < buf.length; i++) {
        const y = (buf[i] / 128) * (canvas.height / 2);
        if (i === 0) c2d.moveTo(0, y);
        else c2d.lineTo(i * slice, y);
      }
      c2d.stroke();
      rafId = requestAnimationFrame(drawWave);
    }
    rafId = requestAnimationFrame(drawWave);
    registerCleanup(() => { if (rafId) cancelAnimationFrame(rafId); });

    container.querySelectorAll('.js-exp').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.exp;
        if (type === 'pitch') {
          lbl.textContent = 'Cao độ: Trầm (C4) → Cao (C5)';
          window.MusicAudio.playSequence([{ note: 'C4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'C5', beats: 1.5 }], 96, 'piano');
        } else if (type === 'duration') {
          lbl.textContent = 'Trường độ: Móc đơn → Đen → Trắng';
          window.MusicAudio.playSequence([{ note: 'E4', beats: 0.5 }, { note: 'E4', beats: 0.5 }, { note: 'E4', beats: 1 }, { note: 'E4', beats: 2 }], 100, 'recorder');
        } else if (type === 'dynamics') {
          lbl.textContent = 'Cường độ: p (nhẹ) → mf (vừa) → f (mạnh)';
          window.MusicAudio.playSequence([{ note: 'G4', beats: 1, volume: 0.14 }, { note: 'G4', beats: 1, volume: 0.34 }, { note: 'G4', beats: 1.5, volume: 0.58 }], 88, 'piano');
        } else {
          lbl.textContent = 'Âm sắc: Cùng nốt A4 — Piano → Sáo → Kèn phím';
          window.MusicAudio.playSequence([
            { note: 'A4', beats: 1.2, timbre: 'piano' },
            { note: 'A4', beats: 1.2, timbre: 'recorder' },
            { note: 'A4', beats: 1.5, timbre: 'melodica' }
          ], 88, 'piano');
        }
      });
    });
  }

  function mountRecorderLab(container) {
    let current = RECORDER_NOTES[0];
    container.innerHTML = `
      <div class="studio-panel">
        <div class="studio-head">
          <div>
            <h3>🪈 Sáo Recorder Soprano (Si – La – Son)</h3>
            <p class="studio-sub">Bấm chọn nốt để xem sơ đồ bấm lỗ chuẩn SGK KNTT và nghe âm sắc mẫu</p>
          </div>
          <div class="note-readout">Đang bấm: <strong class="js-rec-lbl">${current.vi}</strong></div>
        </div>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:16px; align-items:center;">
          <div style="text-align:center;" class="js-rec-svg"></div>
          <div>
            <div class="studio-controls" style="margin-top:0;">
              ${RECORDER_NOTES.map((n, i) => `<button type="button" class="st-btn ${i === 0 ? 'active' : ''} js-rec-btn" data-idx="${i}">${n.vi}</button>`).join('')}
            </div>
            <p class="js-rec-desc" style="font-size:0.86rem;color:#cbd5e1;margin:14px 0;">${current.desc}</p>
            <button type="button" class="st-btn primary js-rec-drill">▶ Thổi mẫu tiết tấu (Si – La – Son)</button>
          </div>
        </div>
      </div>
    `;

    const svgWrap = container.querySelector('.js-rec-svg');
    const lbl = container.querySelector('.js-rec-lbl');
    const desc = container.querySelector('.js-rec-desc');
    const render = () => {
      svgWrap.innerHTML = window.MusicNotation.renderRecorderSVG(current);
      lbl.textContent = current.vi;
      desc.textContent = current.desc;
    };
    render();

    container.querySelectorAll('.js-rec-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        current = RECORDER_NOTES[parseInt(btn.dataset.idx, 10)];
        container.querySelectorAll('.js-rec-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        render();
        window.MusicAudio.playNoteOnce(current.note, 0.7, 'recorder', 0.38);
      });
    });

    container.querySelector('.js-rec-drill').addEventListener('click', () => {
      const seq = [
        { note: 'B4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 2 },
        { note: 'B4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 2 }
      ];
      window.MusicAudio.playSequence(seq, 92, 'recorder', (idx) => {
        const found = RECORDER_NOTES.find(n => n.note === seq[idx].note);
        if (found) { current = found; render(); }
      });
    });
  }

  function renderFullLab(mountEl, registerCleanup, initialTab = 'piano') {
    let activeTab = initialTab;
    mountEl.innerHTML = `
      <div class="breadcrumb-bar">
        <button type="button" class="back-btn js-lab-back">← Quay lại danh sách Chủ đề</button>
        <span class="term-count">🎹 Phòng Lab Nhạc Cụ Chung (Lớp 6 – 7 – 8 – 9)</span>
      </div>
      <div class="lab-tabs">
        <button type="button" class="lab-tab-btn ${activeTab === 'piano' ? 'active' : ''}" data-tab="piano">🎹 Đàn Piano Ảo (C4–C5)</button>
        <button type="button" class="lab-tab-btn ${activeTab === 'metronome' ? 'active' : ''}" data-tab="metronome">🎼 Máy Giữ Nhịp &amp; Đánh Nhịp</button>
        <button type="button" class="lab-tab-btn ${activeTab === 'osc' ? 'active' : ''}" data-tab="osc">🔬 Dao Động Kí Âm Thanh</button>
        <button type="button" class="lab-tab-btn ${activeTab === 'recorder' ? 'active' : ''}" data-tab="recorder">🪈 Sáo Recorder</button>
      </div>
      <div class="js-lab-body"></div>
    `;

    const body = mountEl.querySelector('.js-lab-body');
    let tabCleanups = [];
    const runTabCleanup = () => {
      window.MusicAudio.stopAllScheduled();
      tabCleanups.forEach(fn => { try { fn(); } catch (_) {} });
      tabCleanups = [];
    };
    registerCleanup(runTabCleanup);

    function showTab(tab) {
      runTabCleanup();
      activeTab = tab;
      mountEl.querySelectorAll('.lab-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
      if (tab === 'piano') mountPiano(body, fn => tabCleanups.push(fn), { showDynamics: true });
      else if (tab === 'metronome') mountMetronomeAndConducting(body, fn => tabCleanups.push(fn));
      else if (tab === 'osc') mountOscilloscopeLab(body, fn => tabCleanups.push(fn));
      else mountRecorderLab(body);
    }

    mountEl.querySelectorAll('.lab-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => showTab(btn.dataset.tab));
    });
    showTab(activeTab);
  }

  return { mountPiano, mountMetronomeAndConducting, mountOscilloscopeLab, mountRecorderLab, renderFullLab };
})();
