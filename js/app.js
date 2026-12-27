/**
 * AMNHAC-NPT (6-7-8-9) SPA Controller
 * Trường THCS Nhuận Phú Tân • Tổ GDTC – Âm nhạc – Nghệ thuật
 */
(() => {
  const STORAGE_KEY = 'amnhac_npt_progress_v1';
  const Curriculum = window.AmNhacCurriculum;
  const Audio = window.MusicAudio;
  const Notation = window.MusicNotation;
  const Studio = window.MusicStudio;

  const state = loadState();
  let viewMode = 'grid'; // 'grid' | 'unit' | 'lab'
  let activeUnitId = null;
  let activeLessonId = null;
  let activeLabTab = 'piano';
  let term2Expanded = true;
  let cleanupFns = [];

  const mainEl = document.getElementById('appMain');

  function loadState() {
    const today = new Date().toISOString().slice(0, 10);
    const fallback = {
      grade: 6,
      studentName: 'Học sinh NPT',
      studentClass: '6/1',
      xp: 0,
      streak: 1,
      lastVisit: today,
      completedLessons: {},
      completedUnits: {},
      journals: {}
    };
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!raw) return fallback;
      const merged = { ...fallback, ...raw };
      if (merged.lastVisit !== today) {
        merged.streak = (merged.streak || 0) + 1;
        merged.lastVisit = today;
      }
      return merged;
    } catch (_) {
      return fallback;
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    syncHeaderStats();
  }

  function addXp(points) {
    state.xp = (state.xp || 0) + points;
    saveState();
  }

  function runCleanup() {
    Audio.stopAllScheduled();
    cleanupFns.forEach(fn => { try { fn(); } catch (_) {} });
    cleanupFns = [];
  }

  function registerCleanup(fn) { cleanupFns.push(fn); }

  function syncHeaderStats() {
    document.body.dataset.grade = String(state.grade);
    document.getElementById('headerStudentName').textContent = state.studentName;
    document.getElementById('headerStudentClass').textContent = state.studentClass;
    document.getElementById('headerStreak').textContent = state.streak;
    document.getElementById('headerXp').textContent = state.xp;
    document.getElementById('mobileGradeNum').textContent = state.grade;

    document.querySelectorAll('[data-grade-select]').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.gradeSelect) === state.grade);
    });
  }

  // =========================================================================
  // VIEW 1: GRADE BENTO GRID (Lớp 6 - 7 - 8 - 9)
  // =========================================================================
  function renderGridView() {
    runCleanup();
    viewMode = 'grid';
    activeUnitId = null;
    const meta = Curriculum.grades[state.grade];
    const term1 = meta.units.filter(u => u.term === 1);
    const term2 = meta.units.filter(u => u.term === 2);

    mainEl.innerHTML = `
      <section class="grade-hero">
        <div class="grade-hero-grid">
          <div class="grade-hero-content">
            <div class="hero-badge">✨ ${meta.badge}</div>
            <h1>${meta.name}</h1>
            <p>${meta.description}</p>
          </div>
          <div class="hero-quick-actions">
            <button type="button" class="hero-cta-btn solid js-hero-demos">🎶 Đàn &amp; Sáo Demo SGK</button>
            <button type="button" class="hero-cta-btn js-hero-fc">🃏 Flashcard 3D</button>
            <button type="button" class="hero-cta-btn js-hero-quiz">📝 Quiz Lớp ${state.grade}</button>
            <button type="button" class="hero-cta-btn js-hero-lab">🎹 Phòng Lab</button>
          </div>
        </div>
      </section>

      <!-- Thẻ riêng nổi bật: Kho Đàn & Sáo Demo theo bài SGK -->
      <section class="term-section" style="margin-bottom:24px;">
        <div class="bento-card ready js-hero-demos demo-feature" style="cursor:pointer;flex-direction:row;align-items:center;gap:16px;flex-wrap:wrap;border-color:var(--grade-accent);background:linear-gradient(95deg,#ffffff 0%,var(--grade-tint) 100%);">
          <div style="flex:1;min-width:240px;">
            <div class="pill-group" style="margin-bottom:6px;">
              <span class="code-pill">🎶 Thẻ chuyên biệt · Lớp ${state.grade} KNTT</span>
              <span class="ready-pill"><span class="ready-dot"></span> ${(window.SongDemos?.DEMOS_BY_GRADE[state.grade] || []).length} bài thực hành có sẵn</span>
            </div>
            <h3 class="card-title" style="font-size:1.1rem;">Kho Đàn Kèn Phím, Sáo Recorder &amp; Nhịp Demo Theo Bài SGK Lớp ${state.grade}</h3>
            <p class="card-pages" style="margin:4px 0 0;">Chạy đồng bộ Khuông nhạc SVG ↔ Sơ đồ 8 lỗ Sáo Recorder ↔ Phím đàn có số ngón 1–5 + Gõ nhịp (2/4, 3/4, 4/4, 3/8, 6/8) &amp; chỉnh tốc độ BPM.</p>
          </div>
          <button type="button" class="btn-enter" style="padding:10px 18px;font-size:0.84rem;">Mở Kho Đàn &amp; Sáo Demo ›</button>
        </div>
      </section>

      <section class="term-section">
        <div class="term-header">
          <div class="term-title-wrap">
            <span class="term-bar"></span>
            <h2>HỌC KỲ I <span>(Chủ đề 1 – 4 · 18 tiết theo PL3)</span></h2>
          </div>
          <span class="term-count">4 Chủ đề</span>
        </div>
        <div class="unit-grid">
          ${term1.map(renderUnitCard).join('')}
        </div>
      </section>

      <section class="term-section">
        <div class="term-header">
          <div class="term-title-wrap">
            <span class="term-bar term2"></span>
            <h2>HỌC KỲ II <span>(Chủ đề 5 – 8 · 17 tiết theo PL3)</span></h2>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="term-count">4 Chủ đề</span>
            <button type="button" class="btn-wait js-toggle-t2">${term2Expanded ? 'Thu gọn ▴' : 'Mở rộng ▾'}</button>
          </div>
        </div>
        ${term2Expanded ? `<div class="unit-grid">${term2.map(renderUnitCard).join('')}</div>` : `
          <div class="bento-card upcoming js-toggle-t2" style="flex-direction:row;align-items:center;">
            <div>
              <strong>Học kỳ II gồm 4 Chủ đề (Chủ đề 5 – 8) bám sát SGK KNTT &amp; Phụ lục 3</strong>
              <p class="card-pages" style="margin:4px 0 0;">Bấm để xem chi tiết danh sách bài hát, lí thuyết âm nhạc và nhạc cụ HK II.</p>
            </div>
            <span class="btn-wait">Xem 4 chủ đề ▾</span>
          </div>
        `}
      </section>
    `;

    mainEl.querySelectorAll('.js-hero-demos').forEach(el => el.addEventListener('click', () => openDemos(state.grade)));
    mainEl.querySelector('.js-hero-fc')?.addEventListener('click', () => openFlashcards(state.grade));
    mainEl.querySelector('.js-hero-quiz')?.addEventListener('click', () => openGradeQuiz(state.grade));
    mainEl.querySelector('.js-hero-lab')?.addEventListener('click', () => openLab('piano'));
    mainEl.querySelectorAll('.js-toggle-t2').forEach(el => {
      el.addEventListener('click', () => { term2Expanded = !term2Expanded; renderGridView(); });
    });

    mainEl.querySelectorAll('[data-open-unit]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.openUnit;
        const unit = meta.units.find(u => u.id === id);
        if (unit?.ready) openUnit(id);
        else showUpcomingModal(unit);
      });
    });

    mainEl.querySelectorAll('[data-open-lab]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openLab(btn.dataset.openLab || 'piano');
      });
    });

    mainEl.querySelectorAll('[data-open-qr]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const unit = meta.units.find(u => u.id === btn.dataset.openQr);
        if (unit) showPosterModal(unit);
      });
    });
  }

  function renderUnitCard(u) {
    const rec = state.completedUnits[u.id];
    const stars = rec?.stars || 0;

    if (!u.ready) {
      return `
        <article class="bento-card upcoming" data-open-unit="${u.id}">
          <div>
            <div class="card-top-row">
              <div class="pill-group">
                <span class="code-pill muted">⏳ Đang biên soạn</span>
              </div>
              <span class="status-label">${u.periods}</span>
            </div>
            <h3 class="card-title">${u.title}</h3>
            <p class="card-pages">SGK Âm nhạc ${state.grade} (KNTT)</p>
            <div class="card-meta-box">
              <div class="card-meta-line" title="${u.song}"><strong>Hát:</strong> ${u.song}</div>
              <div class="card-meta-line" title="${u.theory}"><strong>Trọng tâm:</strong> ${u.theory}</div>
            </div>
          </div>
          <div class="card-footer">
            <button type="button" class="btn-lab-mini" data-open-lab="${u.labTab}">🎹 Lab</button>
            <button type="button" class="btn-wait" data-open-unit="${u.id}">🔒 Chờ mở</button>
          </div>
        </article>
      `;
    }

    return `
      <article class="bento-card ready">
        <div>
          <div class="card-top-row">
            <div class="pill-group">
              <span class="code-pill">${u.periods}</span>
              <span class="ready-pill"><span class="ready-dot"></span> Sẵn sàng</span>
            </div>
            <button type="button" class="qr-mini-btn" data-open-qr="${u.id}" title="Thẻ bài học &amp; Mã QR gửi Zalo">📲 QR</button>
          </div>
          <h3 class="card-title">${u.title}</h3>
          <p class="card-pages">SGK Âm nhạc ${state.grade} (KNTT)</p>
          <div class="card-meta-box">
            <div class="card-meta-line" title="${u.song}"><strong>Hát:</strong> ${u.song}</div>
            <div class="card-meta-line accent" title="${u.theory}"><strong>Nội dung:</strong> ${u.theory}</div>
          </div>
        </div>
        <div class="card-footer">
          ${rec ? `
            <div class="star-row" title="Điểm gần nhất: ${rec.score}%">
              ${[1, 2, 3].map(s => `<span class="${s <= stars ? 'lit' : ''}">★</span>`).join('')}
              <strong style="font-size:0.74rem;color:var(--grade-dark);margin-left:3px;">${rec.score}%</strong>
            </div>
          ` : `<span class="status-label">⚡ Chưa làm</span>`}
          <div class="card-btn-row">
            <button type="button" class="btn-lab-mini" data-open-lab="${u.labTab}" title="Thực hành nhạc cụ">🎹 Lab</button>
            <button type="button" class="btn-enter" data-open-unit="${u.id}">${rec ? 'Ôn lại ›' : 'Vào học ›'}</button>
          </div>
        </div>
      </article>
    `;
  }

  // =========================================================================
  // VIEW 2: PHÒNG LAB NHẠC CỤ CHUNG (6 - 7 - 8 - 9)
  // =========================================================================
  function openLab(tab = 'piano') {
    runCleanup();
    viewMode = 'lab';
    activeLabTab = tab;
    Studio.renderFullLab(mainEl, registerCleanup, tab);
    mainEl.querySelector('.js-lab-back')?.addEventListener('click', renderGridView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDemos(grade = state.grade) {
    runCleanup();
    viewMode = 'demos';
    window.SongDemos.renderDemoHub(mainEl, grade, registerCleanup, renderGridView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================================
  // VIEW 2B: FLASHCARD 3D THUẬT NGỮ & NỐT NHẠC (Lớp 6 - 7 - 8 - 9)
  // =========================================================================
  function openFlashcards(grade = state.grade) {
    runCleanup();
    viewMode = 'flashcards';
    const deck = Curriculum.flashcardsByGrade[grade] || [];
    let idx = 0;
    let flipped = false;

    function renderDeck() {
      const card = deck[idx];
      mainEl.innerHTML = `
        <div class="breadcrumb-bar">
          <button type="button" class="back-btn js-fc-back">← Danh sách Chủ đề Lớp ${grade}</button>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="term-count">🃏 Flashcard 3D · Âm Nhạc ${grade} (KNTT)</span>
            <button type="button" class="btn-enter js-go-quiz">📝 Làm Quiz Lớp ${grade} ›</button>
          </div>
        </div>
        <div class="lesson-stage">
          <div class="fc-shell">
            <div class="fc-progress-row">
              <span>Thẻ ${idx + 1} / ${deck.length}</span>
              <span>Chạm vào thẻ để lật mặt sau</span>
            </div>
            <div class="fc-scene js-fc-scene">
              <div class="fc-card ${flipped ? 'flipped' : ''}">
                <div class="fc-face fc-front">
                  <span class="fc-tag">${card.tag}</span>
                  <h2 class="fc-term">${card.term}</h2>
                  <div class="fc-symbol">${card.symbol}</div>
                  <span class="fc-hint">👆 Bấm vào thẻ để xem giải thích &amp; ví dụ</span>
                </div>
                <div class="fc-face fc-back">
                  <span class="fc-tag">Kiến thức trọng tâm</span>
                  <p class="fc-meaning">${card.meaning}</p>
                  <div class="fc-example">💡 ${card.example}</div>
                </div>
              </div>
            </div>
            <div class="fc-controls">
              <button type="button" class="btn-ghost js-fc-prev" style="flex:0 0 auto;">← Thẻ trước</button>
              <button type="button" class="btn-primary js-fc-sound" style="flex:0 0 auto;">🔊 Nghe âm thanh mẫu</button>
              <button type="button" class="btn-ghost js-fc-next" style="flex:0 0 auto;">Thẻ tiếp (+10 XP) →</button>
            </div>
          </div>
        </div>
      `;

      mainEl.querySelector('.js-fc-back').addEventListener('click', renderGridView);
      mainEl.querySelector('.js-go-quiz').addEventListener('click', () => openGradeQuiz(grade));
      mainEl.querySelector('.js-fc-scene').addEventListener('click', () => {
        flipped = !flipped;
        renderDeck();
      });
      mainEl.querySelector('.js-fc-sound').addEventListener('click', () => {
        if (card.sound?.length) {
          Audio.playSequence(card.sound.map(n => ({ note: n, beats: 0.7 })), 110, 'piano');
        }
      });
      mainEl.querySelector('.js-fc-prev').addEventListener('click', () => {
        idx = (idx - 1 + deck.length) % deck.length;
        flipped = false;
        renderDeck();
      });
      mainEl.querySelector('.js-fc-next').addEventListener('click', () => {
        addXp(10);
        idx = (idx + 1) % deck.length;
        flipped = false;
        renderDeck();
      });
    }

    renderDeck();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================================
  // VIEW 2C: QUIZ TRẮC NGHIỆM TỔNG HỢP THEO KHỐI (Lớp 6 - 7 - 8 - 9)
  // =========================================================================
  function openGradeQuiz(grade = state.grade) {
    runCleanup();
    viewMode = 'quiz';
    const questions = Curriculum.quizzesByGrade[grade] || [];
    const picked = {};

    mainEl.innerHTML = `
      <div class="breadcrumb-bar">
        <button type="button" class="back-btn js-qz-back">← Danh sách Chủ đề Lớp ${grade}</button>
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="term-count">📝 Trắc Nghiệm Âm Nhạc ${grade} (KNTT · PL3)</span>
          <button type="button" class="btn-lab-mini js-go-fc">🃏 Ôn Flashcard 3D</button>
        </div>
      </div>
      <div class="lesson-stage">
        <span class="stage-kicker">Đánh giá năng lực · Lớp ${grade}</span>
        <h2 class="stage-title">Trắc Nghiệm Trọng Tâm Âm Nhạc ${grade} (KNTT)</h2>
        <p class="stage-lead">Chọn đáp án đúng nhất cho ${questions.length} câu hỏi chuẩn SGK Kết nối tri thức rồi bấm <strong>Chấm điểm &amp; Nhận Sao</strong>.</p>
        <div>
          ${questions.map((item, qi) => `
            <div class="quiz-item">
              <p class="quiz-q">Câu ${qi + 1}: ${item.q}</p>
              <div class="quiz-opts">
                ${item.opts.map((opt, oi) => `<button type="button" class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${opt}</button>`).join('')}
              </div>
              <div class="quiz-exp hidden" id="gexp-${qi}"></div>
            </div>
          `).join('')}
        </div>
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="btn-primary js-grade-submit" style="flex:0 0 auto;padding:11px 22px;">✓ Chấm điểm &amp; Nhận Sao</button>
          <strong id="gradeQuizResult" style="font-size:0.94rem;color:var(--grade-dark);"></strong>
        </div>
      </div>
    `;

    mainEl.querySelector('.js-qz-back').addEventListener('click', renderGridView);
    mainEl.querySelector('.js-go-fc').addEventListener('click', () => openFlashcards(grade));
    mainEl.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.dataset.qi);
        picked[qi] = Number(btn.dataset.oi);
        mainEl.querySelectorAll(`.quiz-opt[data-qi="${qi}"]`).forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    mainEl.querySelector('.js-grade-submit').addEventListener('click', () => {
      let ok = 0;
      questions.forEach((item, qi) => {
        const u = picked[qi];
        const right = u === item.ans;
        if (right) ok++;
        mainEl.querySelectorAll(`.quiz-opt[data-qi="${qi}"]`).forEach(b => {
          const oi = Number(b.dataset.oi);
          b.classList.remove('selected', 'correct', 'wrong');
          if (oi === item.ans) b.classList.add('correct');
          else if (oi === u) b.classList.add('wrong');
        });
        const exp = document.getElementById(`gexp-${qi}`);
        exp.textContent = (right ? '✓ Chính xác! ' : '✕ Chưa đúng. ') + item.exp;
        exp.classList.remove('hidden');
      });
      const pct = Math.round((ok / questions.length) * 100);
      const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : 1;
      const earned = ok * 10 + 25;
      addXp(earned);
      Audio.playChord(['C4', 'E4', 'G4', 'C5'], 0.9, 'piano', 0.24);
      document.getElementById('gradeQuizResult').textContent = `Kết quả Lớp ${grade}: ${ok}/${questions.length} câu (${pct}%) — ${'★'.repeat(stars)} (+${earned} XP)`;
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================================
  // VIEW 3: HỌC LIỆU CHI TIẾT CHỦ ĐỀ (Lớp 6 CĐ 1 & CĐ 2)
  // =========================================================================
  function getUnitDetail(unitId) {
    if (Curriculum.unitDetails[unitId]) return Curriculum.unitDetails[unitId];
    const mod = window.AllUnitModules && window.AllUnitModules[unitId];
    if (!mod) return null;
    const gradeNum = Number(unitId.slice(1, 2));
    const meta = Curriculum.grades[gradeNum]?.units.find(u => u.id === unitId);
    if (!meta) return null;
    return {
      isUniversal: true,
      grade: gradeNum,
      title: meta.title,
      pages: `SGK Âm nhạc ${gradeNum} KNTT · PL3 ${meta.periods} · Nhịp ${mod.meter}`,
      song: meta.song,
      mod,
      lessons: [
        { id: `${unitId}-hat`, kicker: `Hát & Nhịp ${mod.meter}`, title: meta.song },
        { id: `${unitId}-nghe`, kicker: 'Nghe & Thường thức', title: 'Cảm thụ & Nhật ký âm nhạc' },
        { id: `${unitId}-lythuyet`, kicker: 'Lí thuyết & Đọc nhạc', title: mod.theoryTitle },
        { id: `${unitId}-nhaccu`, kicker: 'Nhạc cụ thực hành', title: mod.instrument === 'recorder' ? 'Sáo Recorder 8 lỗ & Kèn phím' : 'Đàn Piano / Kèn phím Ảo' },
        { id: `${unitId}-quiz`, kicker: 'Đánh giá chủ đề', title: `Trắc nghiệm ${meta.title.split(':')[0]}` }
      ],
      quiz: mod.quiz
    };
  }

  function openUnit(unitId, lessonId) {
    const detail = getUnitDetail(unitId);
    if (!detail) return renderGridView();
    state.grade = detail.grade;
    syncHeaderStats();

    viewMode = 'unit';
    activeUnitId = unitId;
    activeLessonId = lessonId || detail.lessons[0].id;
    renderUnitWorkspace();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderUnitWorkspace() {
    runCleanup();
    const detail = getUnitDetail(activeUnitId);
    const unitMeta = Curriculum.grades[detail.grade].units.find(u => u.id === activeUnitId);

    mainEl.innerHTML = `
      <div class="breadcrumb-bar">
        <button type="button" class="back-btn js-back-grid">← Danh sách Chủ đề Lớp ${detail.grade}</button>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <span class="term-count">${detail.pages}</span>
          <button type="button" class="qr-mini-btn js-unit-qr">📲 Mã QR &amp; Link Zalo</button>
        </div>
      </div>
      <div class="workspace-grid">
        <aside class="lesson-sidebar">
          <div class="sidebar-title">${detail.title}</div>
          <ul class="lesson-list">
            ${detail.lessons.map(l => `
              <li>
                <button type="button" class="lesson-nav-btn ${l.id === activeLessonId ? 'active' : ''}" data-lesson="${l.id}">
                  <span class="lesson-nav-kicker">
                    <span>${l.kicker}</span>
                    <span>${state.completedLessons[l.id] ? '✓' : ''}</span>
                  </span>
                  <span class="lesson-nav-title">${l.title}</span>
                </button>
              </li>
            `).join('')}
          </ul>
        </aside>
        <article class="lesson-stage" id="lessonStage"></article>
      </div>
    `;

    mainEl.querySelector('.js-back-grid').addEventListener('click', renderGridView);
    mainEl.querySelector('.js-unit-qr').addEventListener('click', () => showPosterModal(unitMeta));
    mainEl.querySelectorAll('[data-lesson]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeLessonId = btn.dataset.lesson;
        renderUnitWorkspace();
      });
    });

    const stage = document.getElementById('lessonStage');
    renderLessonContent(stage, detail, activeLessonId);
  }

  function renderLessonContent(stage, detail, lessonId) {
    const idx = detail.lessons.findIndex(l => l.id === lessonId);
    const lesson = detail.lessons[idx];
    const markDone = () => {
      if (!state.completedLessons[lessonId]) {
        state.completedLessons[lessonId] = true;
        addXp(15);
      }
    };

    let bodyHtml = `<span class="stage-kicker">${lesson.kicker}</span><h2 class="stage-title">${lesson.title}</h2>`;

    if (lessonId === 'u1-hat') {
      stage.innerHTML = bodyHtml + `
        <p class="stage-lead">Nhạc và lời: <strong>Nguyễn Văn Hiên</strong> · Nhịp 2/4 · Tính chất: Vui tươi, hồn nhiên, trong sáng.</p>
        <div class="info-grid">
          <div class="info-box"><h4>Cấu trúc &amp; Hình thức</h4><p>Gồm 2 đoạn nhạc ngắn gọn; thực hành hát nối tiếp kết hợp hòa giọng ở điệp khúc.</p></div>
          <div class="info-box"><h4>Kĩ thuật gõ đệm</h4><p>Dùng bộ gõ cơ thể (vỗ đùi – vỗ tay) hoặc thanh phách giữ đều phách mạnh – nhẹ của nhịp 2/4.</p></div>
        </div>
        <div id="mountStudio"></div>
      `;
      Studio.mountMetronomeAndConducting(stage.querySelector('#mountStudio'), registerCleanup, { meter: '2/4', bpm: 100 });
      markDone();
    } else if (lessonId === 'u1-nghe') {
      const savedNote = state.journals[lessonId] || '';
      stage.innerHTML = bodyHtml + `
        <p class="stage-lead">Cảm thụ giai điệu êm dịu, sâu lắng gợi nhớ kỉ niệm dưới mái trường và viết nhật ký cảm nghĩ (3–5 câu).</p>
        <div class="info-box" style="margin-bottom:14px;">
          <h4>Gợi ý cảm thụ âm nhạc</h4>
          <p>• Nhịp điệu của bài hát mang lại cảm giác thế nào?<br/>• Hình ảnh mái trường, thầy cô, bạn bè hiện lên qua câu hát nào ấn tượng nhất với em?</p>
        </div>
        <label class="form-field">
          <span>Nhật ký cảm nghĩ của em (tự động lưu trên máy):</span>
          <textarea id="journalInput" rows="4" style="padding:12px;border-radius:12px;border:1px solid #cbd5e1;font-size:0.88rem;" placeholder="Viết 3–5 câu cảm nhận về bài hát Tháng năm học trò...">${savedNote}</textarea>
        </label>
        <p id="journalSaved" style="font-size:0.78rem;color:var(--success);font-weight:700;margin-top:6px;">${savedNote ? '✓ Đã lưu cảm nghĩ.' : ''}</p>
      `;
      const ta = stage.querySelector('#journalInput');
      ta.addEventListener('input', () => {
        state.journals[lessonId] = ta.value;
        saveState();
        stage.querySelector('#journalSaved').textContent = '✓ Đã tự động lưu trên trình duyệt.';
        if (ta.value.trim().length > 15) markDone();
      });
    } else if (lessonId === 'u1-piano') {
      stage.innerHTML = bodyHtml + `
        <p class="stage-lead">Khám phá cơ chế búa gõ – dây đàn <strong>Pianoforte</strong> (đánh nhẹ <em>p</em> và mạnh <em>f</em>) trên Đàn Piano Ảo 1 quãng tám.</p>
        <div class="info-grid">
          <div class="info-box"><h4>88 Phím đàn</h4><p>52 phím trắng (7 bậc âm cơ bản) và 36 phím đen xếp theo nhóm 2 và nhóm 3.</p></div>
          <div class="info-box"><h4>Búa gõ &amp; 3 Pedal</h4><p>Pedal phải giúp âm ngân vang; ấn nhẹ cho âm êm (<em>p</em>), ấn mạnh cho âm vang (<em>f</em>).</p></div>
        </div>
        <div id="mountStudio"></div>
      `;
      Studio.mountPiano(stage.querySelector('#mountStudio'), registerCleanup, { showDynamics: true });
      markDone();
    } else if (lessonId === 'u1-lythuyet') {
      stage.innerHTML = bodyHtml + `
        <p class="stage-lead">Quan sát dao động sóng âm trực tiếp để phân biệt rõ <strong>Cao độ – Trường độ – Cường độ – Âm sắc</strong>.</p>
        <div id="mountStudio"></div>
      `;
      Studio.mountOscilloscopeLab(stage.querySelector('#mountStudio'), registerCleanup);
      markDone();
    } else if (lessonId === 'u1-docnhac') {
      stage.innerHTML = bodyHtml + `
        <p class="stage-lead">Bấm trực tiếp từng nốt trên khuông nhạc hoặc nhấn <strong>Nghe mẫu</strong> để luyện Gam Đô trưởng &amp; Trục gam nhịp 2/4.</p>
        <div class="studio-controls" style="margin-bottom:10px;">
          <button type="button" class="btn-primary js-play-scale" style="flex:0 0 auto;">▶ Nghe Gam Đô trưởng</button>
          <button type="button" class="btn-ghost js-play-arp" style="flex:0 0 auto;">▶ Nghe Trục gam (Đô–Mi–Son–Đô₂)</button>
        </div>
        <div class="staff-box" id="staffWrap"></div>
      `;
      const staffWrap = stage.querySelector('#staffWrap');
      let currentSeq = detail.readingScale;
      const drawStaff = (activeIdx = -1) => {
        staffWrap.innerHTML = Notation.renderStaffSVG(currentSeq, { timeSig: '2/4', showVi: true, showLatin: true, activeIndex: activeIdx });
        staffWrap.querySelectorAll('.staff-note').forEach(g => {
          g.addEventListener('click', () => {
            const i = Number(g.dataset.idx);
            Audio.playNoteOnce(currentSeq[i].note, 0.5, 'piano', 0.38);
            drawStaff(i);
          });
        });
      };
      drawStaff();
      stage.querySelector('.js-play-scale').addEventListener('click', () => {
        currentSeq = detail.readingScale;
        Audio.playSequence(currentSeq, 96, 'piano', (i) => drawStaff(i), () => drawStaff(-1), { metronome: { meter: '2/4' } });
      });
      stage.querySelector('.js-play-arp').addEventListener('click', () => {
        currentSeq = detail.readingArpeggio;
        Audio.playSequence(currentSeq, 92, 'piano', (i) => drawStaff(i), () => drawStaff(-1), { metronome: { meter: '2/4' } });
      });
      markDone();
    } else if (lessonId === 'u2-hat') {
      stage.innerHTML = bodyHtml + `
        <p class="stage-lead">Nhạc và lời: <strong>Trịnh Công Sơn</strong> · Nhịp 2/4 · Sắc thái vui tươi, rộn ràng · Thực hành hát nối tiếp, hòa giọng &amp; gõ đệm.</p>
        <div id="mountStudio"></div>
      `;
      Studio.mountMetronomeAndConducting(stage.querySelector('#mountStudio'), registerCleanup, { meter: '2/4', bpm: 108 });
      markDone();
    } else if (lessonId === 'u2-nghe') {
      stage.innerHTML = bodyHtml + `
        <p class="stage-lead">Vũ khúc Valse bất hủ của <strong>Johann Strauss II</strong> (nhịp 3/4: Mạnh – Nhẹ – Nhẹ).</p>
        <div class="studio-controls" style="margin-bottom:10px;">
          <button type="button" class="btn-primary js-play-danube" style="flex:0 0 auto;">▶ Nghe chủ đề The Blue Danube (3/4)</button>
        </div>
        <div class="staff-box" id="danubeStaff"></div>
      `;
      const wrap = stage.querySelector('#danubeStaff');
      const draw = (ai = -1) => {
        wrap.innerHTML = Notation.renderStaffSVG(detail.danubeMelody, { timeSig: '3/4', showVi: true, activeIndex: ai });
        wrap.querySelectorAll('.staff-note').forEach(g => {
          g.addEventListener('click', () => {
            const i = Number(g.dataset.idx);
            Audio.playNoteOnce(detail.danubeMelody[i].note, 0.55, 'strings', 0.38);
            draw(i);
          });
        });
      };
      draw();
      stage.querySelector('.js-play-danube').addEventListener('click', () => {
        Audio.playSequence(detail.danubeMelody, 126, 'strings', (i) => draw(i), () => draw(-1), { metronome: { meter: '3/4' } });
      });
      markDone();
    } else if (lessonId === 'u2-latin') {
      stage.innerHTML = bodyHtml + `
        <p class="stage-lead">7 bậc âm cơ bản tương ứng chữ cái Latin: <strong>C (Đô) – D (Rê) – E (Mi) – F (Pha) – G (Son) – A (La) – B (Si)</strong>. Bấm lên từng nốt để nghe cao độ!</p>
        <div class="staff-box" id="latinStaff"></div>
      `;
      const wrap = stage.querySelector('#latinStaff');
      const draw = (ai = -1) => {
        wrap.innerHTML = Notation.renderStaffSVG(detail.latinNotes, { timeSig: null, showVi: true, showLatin: true, activeIndex: ai });
        wrap.querySelectorAll('.staff-note').forEach(g => {
          g.addEventListener('click', () => {
            const i = Number(g.dataset.idx);
            Audio.playNoteOnce(detail.latinNotes[i].note, 0.55, 'piano', 0.38);
            draw(i);
          });
        });
      };
      draw();
      markDone();
    } else if (lessonId === 'u2-nhaccu') {
      stage.innerHTML = bodyHtml + `
        <p class="stage-lead">Thực hành thế bấm Sáo Recorder Soprano (9 nốt chuẩn Baroque) theo SGK Âm nhạc KNTT.</p>
        <div id="mountStudio"></div>
      `;
      Studio.mountRecorderLab(stage.querySelector('#mountStudio'));
      markDone();
    } else if (lessonId === 'u1-quiz' || lessonId === 'u2-quiz' || lessonId.endsWith('-quiz')) {
      renderQuiz(stage, bodyHtml, detail, activeUnitId);
      return;
    } else if (detail.isUniversal) {
      const m = detail.mod;
      if (lessonId.endsWith('-hat')) {
        stage.innerHTML = bodyHtml + `
          <p class="stage-lead">${m.songInfo}</p>
          <div class="info-grid">
            <div class="info-box"><h4>Nhịp &amp; Tốc độ gợi ý</h4><p>Nhịp <strong>${m.meter}</strong> · Tốc độ khoảng <strong>${m.bpm} BPM</strong>. Kết hợp vỗ tay/thanh phách giữ đều phách mạnh – nhẹ.</p></div>
            <div class="info-box"><h4>Thực hành trên lớp</h4><p>Máy giữ nhịp bên dưới đã cài sẵn nhịp <strong>${m.meter}</strong> (${m.bpm} BPM) — bấm bắt đầu để luyện hát nối tiếp và hòa giọng theo tổ/nhóm.</p></div>
          </div>
          <div id="mountStudio"></div>
        `;
        Studio.mountMetronomeAndConducting(stage.querySelector('#mountStudio'), registerCleanup, { meter: m.meter, bpm: m.bpm });
        markDone();
      } else if (lessonId.endsWith('-nghe')) {
        const savedNote = state.journals[lessonId] || '';
        stage.innerHTML = bodyHtml + `
          <p class="stage-lead"><strong>${m.listenTitle}</strong></p>
          <div class="info-box" style="margin-bottom:14px;">
            <h4>Kiến thức cảm thụ &amp; Thường thức âm nhạc (SGK KNTT)</h4>
            <p>${m.listenDesc}</p>
          </div>
          <label class="form-field">
            <span>Nhật ký cảm thụ âm nhạc của em (tự động lưu trên máy):</span>
            <textarea id="journalInput" rows="4" style="padding:12px;border-radius:12px;border:1px solid #cbd5e1;font-size:0.88rem;" placeholder="Viết 3–5 câu nêu cảm nhận của em về giai điệu, nhạc cụ hoặc thông điệp tác phẩm...">${savedNote}</textarea>
          </label>
          <p id="journalSaved" style="font-size:0.78rem;color:var(--success);font-weight:700;margin-top:6px;">${savedNote ? '✓ Đã lưu cảm nghĩ.' : ''}</p>
        `;
        const ta = stage.querySelector('#journalInput');
        ta.addEventListener('input', () => {
          state.journals[lessonId] = ta.value;
          saveState();
          stage.querySelector('#journalSaved').textContent = '✓ Đã tự động lưu trên trình duyệt.';
          if (ta.value.trim().length > 10) markDone();
        });
      } else if (lessonId.endsWith('-lythuyet')) {
        let withBeat = true;
        stage.innerHTML = bodyHtml + `
          <p class="stage-lead">${m.theoryDesc}</p>
          <div class="studio-controls" style="margin-bottom:10px;">
            <button type="button" class="btn-primary js-play-umel" style="flex:0 0 auto;">▶ Nghe giai điệu mẫu (${m.meter})</button>
            <button type="button" class="btn-ghost js-umel-beat" style="flex:0 0 auto;">🥁 Gõ nhịp: Bật</button>
            <button type="button" class="btn-ghost js-stop-umel" style="flex:0 0 auto;">⏹ Dừng</button>
          </div>
          <div class="staff-box" id="uStaffWrap"></div>
        `;
        const wrap = stage.querySelector('#uStaffWrap');
        const beatBtn = stage.querySelector('.js-umel-beat');
        const draw = (ai = -1) => {
          wrap.innerHTML = Notation.renderStaffSVG(m.melody, {
            timeSig: m.meter,
            pickupBeats: m.pickupBeats || 0,
            repeatEnd: !!m.repeatEnd,
            showVi: true,
            showLatin: true,
            activeIndex: ai
          });
          wrap.querySelectorAll('.staff-note').forEach(g => {
            g.addEventListener('click', () => {
              const i = Number(g.dataset.idx);
              Audio.playNoteOnce(m.melody[i].note, 0.55, 'piano', 0.38);
              draw(i);
            });
          });
        };
        draw();
        beatBtn.addEventListener('click', () => {
          withBeat = !withBeat;
          beatBtn.textContent = `🥁 Gõ nhịp: ${withBeat ? 'Bật' : 'Tắt'}`;
        });
        stage.querySelector('.js-play-umel').addEventListener('click', () => {
          Audio.playSequence(
            m.melody,
            m.bpm,
            'piano',
            (i) => draw(i),
            () => draw(-1),
            { metronome: withBeat ? { meter: m.meter, pickupBeats: m.pickupBeats || 0 } : null }
          );
        });
        stage.querySelector('.js-stop-umel').addEventListener('click', () => {
          Audio.stopAllScheduled();
          draw(-1);
        });
        markDone();
      } else if (lessonId.endsWith('-nhaccu')) {
        stage.innerHTML = bodyHtml + `
          <p class="stage-lead">Thực hành nhạc cụ trực tiếp trên màn hình (bấm chuột, chạm điện thoại hoặc bàn phím máy tính A–K / W–U).</p>
          <div id="mountStudio"></div>
        `;
        if (m.instrument === 'recorder') {
          Studio.mountRecorderLab(stage.querySelector('#mountStudio'));
        } else {
          Studio.mountPiano(stage.querySelector('#mountStudio'), registerCleanup, { showDynamics: true });
        }
        markDone();
      }
    }

    appendStageFooter(stage, detail, idx);
  }

  function renderQuiz(stage, headerHtml, detail, unitId) {
    const picked = {};
    stage.innerHTML = headerHtml + `
      <p class="stage-lead">Chọn đáp án đúng nhất rồi bấm <strong>Chấm điểm &amp; Nhận Sao</strong> để lưu kết quả tự học.</p>
      <div id="quizBody">
        ${detail.quiz.map((item, qi) => `
          <div class="quiz-item" data-qi="${qi}">
            <p class="quiz-q">Câu ${qi + 1}: ${item.q}</p>
            <div class="quiz-opts">
              ${item.opts.map((opt, oi) => `<button type="button" class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${opt}</button>`).join('')}
            </div>
            <div class="quiz-exp hidden" id="exp-${qi}"></div>
          </div>
        `).join('')}
      </div>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
        <button type="button" class="btn-primary js-grade-quiz" style="flex:0 0 auto;padding:11px 22px;">✓ Chấm điểm &amp; Nhận Sao</button>
        <strong id="quizScoreText" style="font-size:0.94rem;color:var(--grade-dark);"></strong>
      </div>
    `;

    stage.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.dataset.qi);
        picked[qi] = Number(btn.dataset.oi);
        stage.querySelectorAll(`.quiz-opt[data-qi="${qi}"]`).forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    stage.querySelector('.js-grade-quiz').addEventListener('click', () => {
      let correctCount = 0;
      detail.quiz.forEach((item, qi) => {
        const userAns = picked[qi];
        const isRight = userAns === item.ans;
        if (isRight) correctCount++;
        stage.querySelectorAll(`.quiz-opt[data-qi="${qi}"]`).forEach(b => {
          const oi = Number(b.dataset.oi);
          b.classList.remove('selected', 'correct', 'wrong');
          if (oi === item.ans) b.classList.add('correct');
          else if (oi === userAns) b.classList.add('wrong');
        });
        const expEl = document.getElementById(`exp-${qi}`);
        expEl.textContent = (isRight ? '✓ Chính xác! ' : '✕ Chưa đúng. ') + item.exp;
        expEl.classList.remove('hidden');
      });

      const pct = Math.round((correctCount / detail.quiz.length) * 100);
      const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : 1;
      state.completedUnits[unitId] = { score: pct, stars };
      state.completedLessons[activeLessonId] = true;
      addXp(correctCount * 10 + 20);
      Audio.playChord(['C4', 'E4', 'G4', 'C5'], 0.9, 'piano', 0.24);
      stage.querySelector('#quizScoreText').textContent = `Kết quả: ${correctCount}/${detail.quiz.length} câu (${pct}%) — Đạt ${'★'.repeat(stars)} (+${correctCount * 10 + 20} XP)`;
    });

    const idx = detail.lessons.findIndex(l => l.id === activeLessonId);
    appendStageFooter(stage, detail, idx);
  }

  function appendStageFooter(stage, detail, idx) {
    const prev = detail.lessons[idx - 1];
    const next = detail.lessons[idx + 1];
    const nav = document.createElement('div');
    nav.className = 'stage-footer-nav';
    nav.innerHTML = `
      ${prev ? `<button type="button" class="btn-ghost js-prev" style="flex:0 0 auto;">← ${prev.title}</button>` : '<span></span>'}
      ${next ? `<button type="button" class="btn-primary js-next" style="flex:0 0 auto;">Tiếp theo: ${next.title} →</button>` : `<button type="button" class="btn-primary js-finish" style="flex:0 0 auto;">Hoàn thành chủ đề ✓</button>`}
    `;
    stage.appendChild(nav);
    nav.querySelector('.js-prev')?.addEventListener('click', () => { activeLessonId = prev.id; renderUnitWorkspace(); });
    nav.querySelector('.js-next')?.addEventListener('click', () => { activeLessonId = next.id; renderUnitWorkspace(); });
    nav.querySelector('.js-finish')?.addEventListener('click', renderGridView);
  }

  // =========================================================================
  // MODALS: UPCOMING, STUDENT PROFILE, ZALO QR POSTER
  // =========================================================================
  function showUpcomingModal(unit) {
    document.getElementById('upcomingTitle').textContent = unit.title;
    document.getElementById('upcomingSubtitle').textContent = `Âm nhạc Lớp ${state.grade} (KNTT) · ${unit.periods} · ${unit.song}`;
    document.getElementById('upcomingModal').classList.remove('hidden');
  }

  function showPosterModal(unit) {
    const baseUrl = window.location.origin + window.location.pathname;
    const shareUrl = `${baseUrl}?grade=${state.grade}&unit=${unit.id}`;
    document.getElementById('posterGradeLabel').textContent = `ÂM NHẠC LỚP ${state.grade} • KẾT NỐI TRI THỨC (${unit.periods})`;
    document.getElementById('posterUnitTitle').textContent = unit.title;
    document.getElementById('posterUnitMeta').textContent = `Bài hát: ${unit.song} · ${unit.theory}`;
    document.getElementById('posterUrlText').textContent = shareUrl;
    document.getElementById('posterQrImg').src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(shareUrl)}`;
    document.getElementById('copyToast').classList.add('hidden');
    document.getElementById('posterModal').classList.remove('hidden');

    const copyText = (txt) => {
      navigator.clipboard?.writeText(txt).catch(() => {});
      const toast = document.getElementById('copyToast');
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 2200);
    };

    document.getElementById('copyLinkBtn').onclick = () => copyText(shareUrl);
    document.getElementById('copyZaloBtn').onclick = () => copyText(
      `🎵 [TRƯỜNG THCS NHUẬN PHÚ TÂN • TỔ GDTC – ÂM NHẠC – NGHỆ THUẬT]\n` +
      `📚 Học liệu số Âm nhạc Lớp ${state.grade} (KNTT) — ${unit.title}\n` +
      `🎼 Nội dung: ${unit.song} | ${unit.theory}\n` +
      `👉 Các em bấm link vào thẳng bài học & Phòng Lab nhạc cụ:\n${shareUrl}`
    );
  }

  // =========================================================================
  // GLOBAL EVENT BINDINGS & URL DEEP-LINK (?grade=6&unit=g6-c01 | ?lab=piano)
  // =========================================================================
  function initEvents() {
    document.querySelectorAll('[data-grade-select]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.grade = Number(btn.dataset.gradeSelect);
        saveState();
        document.getElementById('mobileGradeMenu').classList.add('hidden');
        renderGridView();
      });
    });

    document.getElementById('mobileGradeBtn').addEventListener('click', () => {
      document.getElementById('mobileGradeMenu').classList.toggle('hidden');
    });

    document.getElementById('homeBtn').addEventListener('click', renderGridView);
    document.getElementById('openDemosBtn')?.addEventListener('click', () => openDemos(state.grade));
    document.getElementById('openLabBtn').addEventListener('click', () => openLab('piano'));
    document.getElementById('upcomingOpenLabBtn').addEventListener('click', () => {
      document.getElementById('upcomingModal').classList.add('hidden');
      openLab('piano');
    });

    const projBtn = document.getElementById('projectorBtn');
    const setProjectorUI = (on) => {
      projBtn.setAttribute('aria-pressed', String(on));
      document.documentElement.classList.toggle('projector-mode', on);
      projBtn.innerHTML = on
        ? '✕ <span class="proj-label">Thoát trình chiếu</span>'
        : '🖥️ <span class="proj-label">Trình chiếu</span>';
    };

    projBtn.addEventListener('click', () => {
      const next = projBtn.getAttribute('aria-pressed') !== 'true';
      setProjectorUI(next);
      if (next) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && document.documentElement.classList.contains('projector-mode')) {
        setProjectorUI(false);
      }
    });

    document.getElementById('editStudentBtn').addEventListener('click', () => {
      document.getElementById('inputStudentName').value = state.studentName;
      document.getElementById('inputStudentClass').value = state.studentClass;
      document.getElementById('studentModal').classList.remove('hidden');
    });

    document.getElementById('studentForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.studentName = document.getElementById('inputStudentName').value.trim() || 'Học sinh NPT';
      state.studentClass = document.getElementById('inputStudentClass').value.trim() || `${state.grade}/1`;
      saveState();
      document.getElementById('studentModal').classList.add('hidden');
    });

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.closeModal).classList.add('hidden');
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach(bd => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) bd.classList.add('hidden');
      });
    });
  }

  function bootstrap() {
    syncHeaderStats();
    initEvents();

    const params = new URLSearchParams(window.location.search);
    const g = Number(params.get('grade'));
    const unitParam = params.get('unit');
    const labParam = params.get('lab');
    const modeParam = params.get('mode');

    if ([6, 7, 8, 9].includes(g)) {
      state.grade = g;
      saveState();
    }

    if (modeParam === 'demos') {
      openDemos(state.grade);
    } else if (modeParam === 'flashcard') {
      openFlashcards(state.grade);
    } else if (modeParam === 'quiz') {
      openGradeQuiz(state.grade);
    } else if (labParam) {
      openLab(labParam);
    } else if (unitParam && getUnitDetail(unitParam)) {
      openUnit(unitParam);
    } else {
      renderGridView();
    }
  }

  bootstrap();
})();
