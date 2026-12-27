/**
 * Kho Đàn – Sáo – Nhịp Demo Theo Từng Bài SGK Âm Nhạc 6 - 7 - 8 - 9 (KNTT)
 * Tổ GDTC – Âm nhạc – Nghệ thuật • Trường THCS Nhuận Phú Tân
 */
window.SongDemos = (() => {
  const DEMOS_BY_GRADE = {
    6: [
      {
        id: 'd6-c1-scale',
        unit: 'Chủ đề 1 · Trang 11',
        title: 'Gam Đô trưởng & Nhịp 2/4 (Bài đọc nhạc số 1)',
        meter: '2/4',
        bpm: 92,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Kèn phím/Piano: bấm 1–2–3 (luồn ngón cái sang F4) 1–2–3–4–5. Giữ đều phách 1 mạnh – phách 2 nhẹ.',
        notes: [
          { note: 'C4', beats: 1 }, { note: 'D4', beats: 1, barAfter: true },
          { note: 'E4', beats: 1 }, { note: 'F4', beats: 1, barAfter: true },
          { note: 'G4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true },
          { note: 'B4', beats: 1 }, { note: 'C5', beats: 1 }
        ]
      },
      {
        id: 'd6-c2-bag',
        unit: 'Chủ đề 2 · Trang 18–19',
        title: 'Thực hành Sáo Recorder số 1 (Si – La – Son) & Kèn phím 5 ngón',
        meter: '4/4',
        bpm: 88,
        defaultMode: 'recorder',
        instruments: ['recorder', 'keyboard'],
        tip: 'Sáo Recorder: thổi nhẹ bằng âm "tu", dùng phần thịt ngón tay bịt kín lỗ 0 (cái) + lỗ 1, 2, 3 tay trái.',
        notes: [
          { note: 'B4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 2, barAfter: true },
          { note: 'B4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 2, barAfter: true },
          { note: 'G4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'B4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true },
          { note: 'G4', beats: 2 }, { note: 'G4', beats: 2 }
        ]
      },
      {
        id: 'd6-c2-danube',
        unit: 'Chủ đề 2 · Trang 16',
        title: 'Chủ đề Valse "The Blue Danube" (Nhịp 3/4)',
        meter: '3/4',
        bpm: 120,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Điệu Valse 3/4 (Mạnh – Nhẹ – Nhẹ): kết hợp nghe giai điệu và đánh nhịp hình tam giác.',
        notes: [
          { note: 'C4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true },
          { note: 'G4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'C5', beats: 1, barAfter: true },
          { note: 'C5', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
          { note: 'C4', beats: 3 }
        ]
      },
      {
        id: 'd6-c4-ode',
        unit: 'Chủ đề 4 · Trang 31 & 34',
        title: 'Hướng tới niềm vui (Ode to Joy) & Recorder nốt Đô₂ (C5)',
        meter: '4/4',
        bpm: 100,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Sáo Recorder học thêm nốt Đô₂ (lỗ 0 + lỗ 2). Kèn phím dùng 5 ngón tay phải C–D–E–F–G.',
        notes: [
          { note: 'E4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'F4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true },
          { note: 'G4', beats: 1 }, { note: 'F4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'D4', beats: 1, barAfter: true },
          { note: 'C4', beats: 1 }, { note: 'C4', beats: 1 }, { note: 'D4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
          { note: 'E4', beats: 1.5 }, { note: 'D4', beats: 0.5 }, { note: 'D4', beats: 2 }
        ]
      },
      {
        id: 'd6-c6-r3',
        unit: 'Chủ đề 6 · Trang 51',
        title: 'Thực hành Recorder số 3 (Nốt Rê₂ – D5) & Vắt ngón Kèn phím',
        meter: '3/4',
        bpm: 88,
        defaultMode: 'recorder',
        instruments: ['recorder', 'keyboard'],
        tip: 'Nốt Rê₂ (D5) trên sáo Recorder: mở lỗ 0 phía sau, chỉ bịt duy nhất lỗ 2 bằng ngón giữa tay trái!',
        notes: [
          { note: 'G4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'B4', beats: 1, barAfter: true },
          { note: 'C5', beats: 1 }, { note: 'D5', beats: 2, barAfter: true },
          { note: 'C5', beats: 1 }, { note: 'B4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true },
          { note: 'G4', beats: 3 }
        ]
      },
      {
        id: 'd6-c8-bacho',
        unit: 'Chủ đề 8 · Trang 64',
        title: 'Điệp khúc "Như có Bác trong ngày đại thắng" (Tổng hợp CĐ 8)',
        meter: '2/4',
        bpm: 108,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Thể hiện sắc thái vui tươi, phấn khởi, dứt khoát ở nhịp 2/4 với kèn phím hoặc sáo Recorder.',
        notes: [
          { note: 'G4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true },
          { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true },
          { note: 'C5', beats: 1 }, { note: 'B4', beats: 1, barAfter: true },
          { note: 'A4', beats: 1 }, { note: 'G4', beats: 1 }
        ]
      }
    ],
    7: [
      {
        id: 'd7-c1-layda',
        unit: 'Chủ đề 1 · Nhịp lấy đà',
        title: 'Mẫu thực hành Nhịp lấy đà 2/4 (Bài đọc nhạc số 1)',
        meter: '2/4',
        pickupBeats: 1,
        bpm: 92,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Nốt đầu tiên nằm ở phách nhẹ (phách 2 — nhịp lấy đà) tạo đà rơi vào phách mạnh ô nhịp sau; ô cuối 1 phách bù đủ ô đầu thành 2 phách.',
        notes: [
          { note: 'G4', beats: 1, barAfter: true },
          { note: 'C5', beats: 1 }, { note: 'B4', beats: 1, barAfter: true },
          { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true },
          { note: 'A4', beats: 1 }, { note: 'B4', beats: 1, barAfter: true },
          { note: 'C5', beats: 1 }
        ]
      },
      {
        id: 'd7-c2-rec',
        unit: 'Chủ đề 2 · Nhạc cụ',
        title: 'Thực hành Recorder (Đô₂ – Rê₂) & Kèn phím C Major',
        meter: '4/4',
        bpm: 94,
        defaultMode: 'recorder',
        instruments: ['recorder', 'keyboard'],
        tip: 'Chuyển mượt giữa B4 → C5 (đổi ngón trỏ sang ngón giữa) và C5 → D5 (mở ngón cái lỗ 0).',
        notes: [
          { note: 'B4', beats: 1 }, { note: 'C5', beats: 1 }, { note: 'D5', beats: 1 }, { note: 'C5', beats: 1, barAfter: true },
          { note: 'B4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 2, barAfter: true },
          { note: 'A4', beats: 1 }, { note: 'B4', beats: 1 }, { note: 'C5', beats: 2 }
        ]
      },
      {
        id: 'd7-c4-lykeochai',
        unit: 'Chủ đề 4 · Dân ca Nam Bộ',
        title: 'Âm hình ngũ cung & Gõ đệm "Lí kéo chài" (2/4)',
        meter: '2/4',
        bpm: 104,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Thang âm ngũ cung dân ca Nam Bộ (Đô – Rê – Mi – Son – La), gõ phách rộn ràng, khỏe khoắn.',
        notes: [
          { note: 'G4', beats: 1 }, { note: 'A4', beats: 0.5 }, { note: 'G4', beats: 0.5, barAfter: true },
          { note: 'E4', beats: 1 }, { note: 'D4', beats: 1, barAfter: true },
          { note: 'E4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true },
          { note: 'A4', beats: 1 }, { note: 'G4', beats: 1 }
        ]
      },
      {
        id: 'd7-c6-santa',
        unit: 'Chủ đề 6 · Dân ca Ý',
        title: 'Giai điệu mở đầu "Santa Lucia" (Nhịp 3/4 mềm mại)',
        meter: '3/4',
        bpm: 96,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Sắc thái p–mf dịu êm, uyển chuyển như con thuyền lướt nhẹ trên vịnh Naples.',
        notes: [
          { note: 'G4', beats: 1 }, { note: 'G4', beats: 1.5 }, { note: 'C5', beats: 0.5, barAfter: true },
          { note: 'C5', beats: 1 }, { note: 'B4', beats: 2, barAfter: true },
          { note: 'F4', beats: 1 }, { note: 'F4', beats: 1.5 }, { note: 'A4', beats: 0.5, barAfter: true },
          { note: 'A4', beats: 1 }, { note: 'G4', beats: 2 }
        ]
      }
    ],
    8: [
      {
        id: 'd8-c2-xoehoa',
        unit: 'Chủ đề 2 · Recorder Mi₁ – Rê₁',
        title: 'Thực hành Sáo Recorder: Giai điệu "Xòe hoa" (Dân ca Thái)',
        meter: '2/4',
        bpm: 96,
        defaultMode: 'recorder',
        instruments: ['recorder', 'keyboard'],
        tip: 'Chú ý thế bấm tay phải cho nốt Mi₁ (lỗ 0–5) và Rê₁ (lỗ 0–6): thổi thật nhẹ hơi để âm trầm không bị rít!',
        notes: [
          { note: 'G4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true },
          { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
          { note: 'D4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
          { note: 'G4', beats: 2 }
        ]
      },
      {
        id: 'd8-c3-nhip38',
        unit: 'Chủ đề 3 · Nhịp 3/8',
        title: 'Thực hành Nhịp 3/8 (3 phách móc đơn · Bài đọc nhạc số 2)',
        meter: '3/8',
        bpm: 120,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Mỗi ô nhịp có 3 phách móc đơn (♪): phách 1 mạnh, phách 2–3 nhẹ; nốt đen chấm dôi ngân trọn 3 phách móc đơn.',
        notes: [
          { note: 'G4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'C4', beats: 1, barAfter: true },
          { note: 'D4', beats: 1 }, { note: 'F4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true },
          { note: 'G4', beats: 2 }, { note: 'E4', beats: 1, barAfter: true },
          { note: 'C4', beats: 3 }
        ]
      },
      {
        id: 'd8-c5-nhip68',
        unit: 'Chủ đề 5 · Nhịp 6/8',
        title: 'Thực hành Nhịp 6/8 (2 nhóm 3 móc đơn · Bài đọc nhạc số 3)',
        meter: '6/8',
        bpm: 132,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Nhịp 6/8 gồm 6 phách móc đơn chia 2 chùm 3: phách 1 mạnh, phách 4 mạnh vừa, sắc thái dập dìu uyển chuyển.',
        notes: [
          { note: 'C4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
          { note: 'D4', beats: 2 }, { note: 'E4', beats: 1 }, { note: 'C4', beats: 3 }
        ]
      },
      {
        id: 'd8-c6-aminor',
        unit: 'Chủ đề 6 · Giọng La thứ (Am)',
        title: 'Gam La thứ tự nhiên & Trích giai điệu "Trở về Surriento"',
        meter: '3/4',
        bpm: 92,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Sắc thái trữ tình, sâu lắng đặc trưng của giọng La thứ tự nhiên (không có dấu hóa).',
        notes: [
          { note: 'A4', beats: 1 }, { note: 'B4', beats: 1 }, { note: 'C5', beats: 1, barAfter: true },
          { note: 'B4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
          { note: 'F4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'A4', beats: 1, barAfter: true },
          { note: 'E4', beats: 3 }
        ]
      },
      {
        id: 'd8-c7-daophach',
        unit: 'Chủ đề 7 · Đảo phách & Recorder Pha₁',
        title: 'Mẫu thực hành Đảo phách & Nốt Pha₁ (F4) trên Recorder',
        meter: '2/4',
        bpm: 88,
        defaultMode: 'recorder',
        instruments: ['recorder', 'keyboard'],
        tip: 'Nốt Pha₁ (F4) Baroque: bịt lỗ 0–1–2–3–4, mở lỗ 5, bịt lỗ 6–7. Lắng nghe tiếng gõ phách 2 rơi đúng giữa nốt đen đảo phách!',
        notes: [
          { note: 'F4', beats: 0.5 }, { note: 'G4', beats: 1 }, { note: 'F4', beats: 0.5, barAfter: true },
          { note: 'E4', beats: 1 }, { note: 'F4', beats: 1, barAfter: true },
          { note: 'G4', beats: 0.5 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 0.5, barAfter: true },
          { note: 'F4', beats: 2 }
        ]
      }
    ],
    9: [
      {
        id: 'd9-c1-quang',
        unit: 'Chủ đề 1 · Sơ lược về Quãng',
        title: 'Thực hành Quãng 3 – Quãng 5 & Tiết tấu "Nối vòng tay lớn"',
        meter: '2/4',
        bpm: 106,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Lắng nghe khoảng cách Quãng 3 (C–E) và Quãng 5 đúng (C–G), giữ nhịp 2/4 sôi nổi, đoàn kết.',
        notes: [
          { note: 'C4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
          { note: 'G4', beats: 1 }, { note: 'E4', beats: 1, barAfter: true },
          { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true },
          { note: 'C5', beats: 2 }
        ]
      },
      {
        id: 'd9-c3-thangnam',
        unit: 'Chủ đề 3 · Kỉ niệm dưới mái trường',
        title: 'Trích giai điệu Kèn phím / Recorder "Tháng năm học trò" (4/4)',
        meter: '4/4',
        bpm: 86,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Thể hiện mượt mà (legato), kết hợp giữ đều nhịp 4/4 (Mạnh – Nhẹ – Mạnh vừa – Nhẹ).',
        notes: [
          { note: 'E4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 1, barAfter: true },
          { note: 'F4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'D4', beats: 2, barAfter: true },
          { note: 'E4', beats: 1 }, { note: 'G4', beats: 1 }, { note: 'C5', beats: 2 }
        ]
      },
      {
        id: 'd9-c7-hopam',
        unit: 'Chủ đề 5 & 7 · Hợp âm giọng C & Am',
        title: 'Vòng hòa âm đệm hát cơ bản (C – Am – F – G) & Nét nhạc Donna',
        meter: '4/4',
        bpm: 90,
        defaultMode: 'keyboard',
        instruments: ['keyboard', 'recorder'],
        tip: 'Nghe sự chuyển màu sắc từ hợp âm trưởng (C, F, G) tươi sáng sang hợp âm thứ (Am) sâu lắng.',
        notes: [
          { note: 'E4', beats: 1, chord: ['C4', 'E4', 'G4'], chordLabel: 'C' }, { note: 'G4', beats: 1 }, { note: 'A4', beats: 1, chord: ['A3', 'C4', 'E4'], chordLabel: 'Am' }, { note: 'E4', beats: 1, barAfter: true },
          { note: 'F4', beats: 1, chord: ['F4', 'A4', 'C5'], chordLabel: 'F' }, { note: 'A4', beats: 1 }, { note: 'G4', beats: 2, chord: ['G4', 'B4', 'D5'], chordLabel: 'G' }
        ]
      }
    ]
  };

  function renderDemoHub(mountEl, grade, registerCleanup, onBack) {
    let selectedGrade = grade;
    let list = DEMOS_BY_GRADE[selectedGrade] || DEMOS_BY_GRADE[6];
    let current = list[0];
    let mode = current.defaultMode; // 'keyboard' | 'recorder'
    let bpm = current.bpm;
    let withBeat = true;
    let activeIdx = -1;

    function render() {
      const activeNote = activeIdx >= 0 && current.notes[activeIdx] ? current.notes[activeIdx].note : current.notes[0].note;
      mountEl.innerHTML = `
        <div class="breadcrumb-bar">
          <button type="button" class="back-btn js-demo-back">← Quay lại danh sách Chủ đề</button>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${[6, 7, 8, 9].map(g => `<button type="button" class="lab-tab-btn ${g === selectedGrade ? 'active' : ''}" data-demo-grade="${g}">Lớp ${g} (${DEMOS_BY_GRADE[g].length} bài)</button>`).join('')}
          </div>
        </div>

        <div class="workspace-grid">
          <aside class="lesson-sidebar">
            <div class="sidebar-title">🎶 Đàn &amp; Sáo Demo · Lớp ${selectedGrade}</div>
            <ul class="lesson-list">
              ${list.map(d => `
                <li>
                  <button type="button" class="lesson-nav-btn ${d.id === current.id ? 'active' : ''}" data-demo-id="${d.id}">
                    <span class="lesson-nav-kicker"><span>${d.unit}</span><span>Nhịp ${d.meter}</span></span>
                    <span class="lesson-nav-title">${d.title}</span>
                  </button>
                </li>
              `).join('')}
            </ul>
          </aside>

          <article class="lesson-stage">
            <span class="stage-kicker">${current.unit} · Nhịp ${current.meter} · SGK KNTT Lớp ${selectedGrade}</span>
            <h2 class="stage-title">${current.title}</h2>
            <p class="stage-lead">💡 <strong>Hướng dẫn tập theo sách:</strong> ${current.tip}</p>

            <div class="staff-box js-demo-staff"></div>

            <div class="studio-panel">
              <div class="studio-head">
                <div>
                  <h3>${mode === 'recorder' ? '🪈 Sơ đồ Sáo Recorder (8 lỗ chuẩn Baroque)' : '🎹 Bàn phím Kèn phím / Piano (kèm số ngón 1–5)'}</h3>
                  <p class="studio-sub">Tự động sáng đèn &amp; đổi thế bấm đồng bộ theo từng nốt đang chạy</p>
                </div>
                <div class="note-readout">Đang hiển thị: <strong class="js-demo-now">${activeNote} (${window.MusicNotation.NOTE_VI[activeNote] || ''})</strong></div>
              </div>

              <div style="text-align:center;padding:8px 0;" class="js-demo-visual"></div>

              <div class="studio-controls">
                <button type="button" class="st-btn primary js-demo-play">▶ Chạy Demo đồng bộ</button>
                <button type="button" class="st-btn js-demo-stop">⏹ Dừng</button>
                <button type="button" class="st-btn ${mode === 'keyboard' ? 'active' : ''} js-mode" data-mode="keyboard">🎹 Đàn / Kèn phím</button>
                <button type="button" class="st-btn ${mode === 'recorder' ? 'active' : ''} js-mode" data-mode="recorder">🪈 Sáo Recorder</button>
                <button type="button" class="st-btn ${withBeat ? 'active' : ''} js-beat-toggle">🥁 Gõ nhịp: ${withBeat ? 'Bật' : 'Tắt'}</button>
              </div>

              <div style="margin-top:12px;display:flex;align-items:center;gap:12px;font-size:0.82rem;flex-wrap:wrap;">
                <span>Tốc độ tập (BPM): <strong class="js-demo-bpm" style="color:#38bdf8;font-family:var(--font-mono)">${bpm}</strong></span>
                <input type="range" min="56" max="168" value="${bpm}" class="js-demo-bpm-slider" style="flex:1;min-width:160px;" />
              </div>
            </div>
          </article>
        </div>
      `;

      const staffEl = mountEl.querySelector('.js-demo-staff');
      const visualEl = mountEl.querySelector('.js-demo-visual');
      const nowEl = mountEl.querySelector('.js-demo-now');

      function updateVisual(idx) {
        activeIdx = idx;
        const n = idx >= 0 && current.notes[idx] ? current.notes[idx].note : current.notes[0].note;
        nowEl.textContent = `${n} (${window.MusicNotation.NOTE_VI[n] || ''})`;
        staffEl.innerHTML = window.MusicNotation.renderStaffSVG(current.notes, {
          timeSig: current.meter,
          pickupBeats: current.pickupBeats || 0,
          showVi: true,
          showLatin: true,
          activeIndex: idx
        });
        staffEl.querySelectorAll('.staff-note').forEach(g => {
          g.addEventListener('click', () => {
            const i = Number(g.dataset.idx);
            const item = current.notes[i];
            window.MusicAudio.playNoteOnce(item.note, 0.55, mode === 'recorder' ? 'recorder' : 'melodica', 0.38);
            updateVisual(i);
          });
        });

        if (mode === 'recorder') {
          visualEl.innerHTML = window.MusicNotation.renderRecorderSVG(n);
        } else {
          visualEl.innerHTML = window.MusicNotation.renderMiniKeyboardSVG(n, true);
          visualEl.querySelectorAll('.demo-kbd-key').forEach(el => {
            el.addEventListener('click', () => {
              const noteKey = el.dataset.note;
              window.MusicAudio.playNoteOnce(noteKey, 0.55, 'piano', 0.38);
              nowEl.textContent = `${noteKey} (${window.MusicNotation.NOTE_VI[noteKey] || ''})`;
            });
          });
        }
      }

      updateVisual(-1);

      mountEl.querySelector('.js-demo-back').addEventListener('click', () => {
        window.MusicAudio.stopAllScheduled();
        onBack();
      });

      mountEl.querySelectorAll('[data-demo-grade]').forEach(btn => {
        btn.addEventListener('click', () => {
          window.MusicAudio.stopAllScheduled();
          selectedGrade = Number(btn.dataset.demoGrade);
          list = DEMOS_BY_GRADE[selectedGrade];
          current = list[0];
          mode = current.defaultMode;
          bpm = current.bpm;
          activeIdx = -1;
          render();
        });
      });

      mountEl.querySelectorAll('[data-demo-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          window.MusicAudio.stopAllScheduled();
          current = list.find(d => d.id === btn.dataset.demoId) || list[0];
          mode = current.defaultMode;
          bpm = current.bpm;
          activeIdx = -1;
          render();
        });
      });

      mountEl.querySelectorAll('.js-mode').forEach(btn => {
        btn.addEventListener('click', () => {
          window.MusicAudio.stopAllScheduled();
          mode = btn.dataset.mode;
          activeIdx = -1;
          render();
        });
      });

      mountEl.querySelector('.js-beat-toggle').addEventListener('click', () => {
        window.MusicAudio.stopAllScheduled();
        withBeat = !withBeat;
        activeIdx = -1;
        render();
      });

      mountEl.querySelector('.js-demo-bpm-slider').addEventListener('input', (e) => {
        bpm = Number(e.target.value);
        mountEl.querySelector('.js-demo-bpm').textContent = bpm;
      });

      mountEl.querySelector('.js-demo-stop').addEventListener('click', () => {
        window.MusicAudio.stopAllScheduled();
        updateVisual(-1);
      });

      mountEl.querySelector('.js-demo-play').addEventListener('click', () => {
        window.MusicAudio.stopAllScheduled();
        const timbre = mode === 'recorder' ? 'recorder' : 'piano';
        window.MusicAudio.playSequence(
          current.notes,
          bpm,
          timbre,
          (i) => updateVisual(i),
          () => updateVisual(-1),
          {
            metronome: withBeat
              ? { meter: current.meter, pickupBeats: current.pickupBeats || 0 }
              : null
          }
        );
      });
    }

    registerCleanup(() => window.MusicAudio.stopAllScheduled());
    render();
  }

  return { DEMOS_BY_GRADE, renderDemoHub };
})();
