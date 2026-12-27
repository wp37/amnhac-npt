/**
 * SVG Music Notation Renderer, Recorder Fingering Diagram & Conducting Diagrams (2/4, 3/4, 4/4)
 */
window.MusicNotation = (() => {
  const STEP_MAP = {
    'C4': -2, 'D4': -1, 'E4': 0, 'F4': 1, 'G4': 2,
    'A4': 3, 'B4': 4, 'C5': 5, 'D5': 6, 'E5': 7
  };

  const NOTE_VI = {
    'C4': 'Đô', 'D4': 'Rê', 'E4': 'Mi', 'F4': 'Pha', 'G4': 'Son',
    'A4': 'La', 'B4': 'Si', 'C5': 'Đô₂', 'D5': 'Rê₂', 'E5': 'Mi₂'
  };

  function renderStaffSVG(items, options = {}) {
    const timeSig = options.timeSig || '2/4';
    const showVi = options.showVi !== false;
    const showLatin = !!options.showLatin;
    const activeIndex = typeof options.activeIndex === 'number' ? options.activeIndex : -1;
    const stepSpacing = options.spacing || 56;
    const leftPad = 84;
    const width = Math.max(500, leftPad + items.length * stepSpacing + 36);
    const height = showVi && showLatin ? 156 : 138;

    const bottomLineY = 82;
    const lineGap = 12;
    const halfStep = lineGap / 2;

    let svg = `<svg class="staff-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Khuông nhạc tương tác">`;

    for (let i = 0; i < 5; i++) {
      const y = bottomLineY - i * lineGap;
      svg += `<line x1="16" y1="${y}" x2="${width - 16}" y2="${y}" stroke="#475569" stroke-width="1.3"/>`;
    }

    svg += `<line x1="16" y1="${bottomLineY - 4 * lineGap}" x2="16" y2="${bottomLineY}" stroke="#0f172a" stroke-width="2"/>`;
    svg += `<text x="22" y="${bottomLineY - 2}" font-size="54" fill="#0f172a" font-family="Georgia, serif">&#119070;</text>`;

    const [topNum, botNum] = timeSig.split('/');
    svg += `<text x="58" y="${bottomLineY - 2.35 * lineGap}" font-size="18" font-weight="700" fill="#0f172a" font-family="JetBrains Mono, monospace">${topNum}</text>`;
    svg += `<text x="58" y="${bottomLineY - 0.55 * lineGap}" font-size="18" font-weight="700" fill="#0f172a" font-family="JetBrains Mono, monospace">${botNum}</text>`;

    items.forEach((item, idx) => {
      const x = leftPad + idx * stepSpacing;
      const step = STEP_MAP[item.note] ?? 0;
      const y = bottomLineY - step * halfStep;
      const isActive = idx === activeIndex;
      const color = isActive ? '#d97706' : '#0f172a';
      const isHalf = item.beats >= 2;
      const isEighth = item.beats <= 0.5;
      const isDotted = item.beats === 1.5 || item.beats === 3;

      svg += `<g class="staff-note" data-idx="${idx}" style="cursor:pointer;">`;
      if (isActive) {
        svg += `<circle cx="${x}" cy="${y}" r="14" fill="rgba(217, 119, 6, 0.22)"/>`;
      }
      if (step <= -2) {
        svg += `<line x1="${x - 13}" y1="${bottomLineY + lineGap}" x2="${x + 13}" y2="${bottomLineY + lineGap}" stroke="#475569" stroke-width="1.4"/>`;
      }
      if (isHalf) {
        svg += `<ellipse cx="${x}" cy="${y}" rx="7.2" ry="5.2" transform="rotate(-18 ${x} ${y})" fill="#fffdf8" stroke="${color}" stroke-width="2.1"/>`;
      } else {
        svg += `<ellipse cx="${x}" cy="${y}" rx="7.2" ry="5.2" transform="rotate(-18 ${x} ${y})" fill="${color}"/>`;
      }
      if (isDotted) {
        svg += `<circle cx="${x + 11.5}" cy="${y - 1}" r="2.3" fill="${color}"/>`;
      }

      const stemDown = step >= 4;
      if (stemDown) {
        svg += `<line x1="${x - 6.2}" y1="${y + 1}" x2="${x - 6.2}" y2="${y + 32}" stroke="${color}" stroke-width="1.8"/>`;
        if (isEighth) {
          svg += `<path d="M ${x - 6.2} ${y + 32} Q ${x + 4} ${y + 24} ${x + 2} ${y + 16}" fill="none" stroke="${color}" stroke-width="2"/>`;
        }
      } else {
        svg += `<line x1="${x + 6.2}" y1="${y - 1}" x2="${x + 6.2}" y2="${y - 32}" stroke="${color}" stroke-width="1.8"/>`;
        if (isEighth) {
          svg += `<path d="M ${x + 6.2} ${y - 32} Q ${x + 16} ${y - 24} ${x + 13} ${y - 15}" fill="none" stroke="${color}" stroke-width="2"/>`;
        }
      }

      const baseLabelY = bottomLineY + 30;
      if (showVi) {
        const vi = item.label || NOTE_VI[item.note] || '';
        svg += `<text x="${x}" y="${baseLabelY}" text-anchor="middle" font-size="12" font-weight="${isActive ? '700' : '600'}" fill="${isActive ? '#b45309' : '#334155'}">${vi}</text>`;
      }
      if (showLatin) {
        const lat = item.latin || item.note.replace(/\d/g, '');
        const ly = showVi ? baseLabelY + 17 : baseLabelY;
        svg += `<text x="${x}" y="${ly}" text-anchor="middle" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0f766e">${lat}</text>`;
      }
      svg += `</g>`;

      if (item.barAfter && idx < items.length - 1) {
        const bx = x + stepSpacing * 0.52;
        svg += `<line x1="${bx}" y1="${bottomLineY - 4 * lineGap}" x2="${bx}" y2="${bottomLineY}" stroke="#64748b" stroke-width="1.4"/>`;
      }
    });

    svg += `<line x1="${width - 21}" y1="${bottomLineY - 4 * lineGap}" x2="${width - 21}" y2="${bottomLineY}" stroke="#0f172a" stroke-width="1.4"/>`;
    svg += `<line x1="${width - 16}" y1="${bottomLineY - 4 * lineGap}" x2="${width - 16}" y2="${bottomLineY}" stroke="#0f172a" stroke-width="3.2"/>`;
    svg += `</svg>`;
    return svg;
  }

  // Thế bấm Sáo Recorder Soprano Baroque chuẩn SGK Âm nhạc 6-7-8-9 (KNTT)
  const RECORDER_FINGERINGS = {
    'C4': { vi: 'Đô₁ (C4)', holes: { thumb: true,  h1: true,  h2: true,  h3: true,  h4: true,  h5: true,  h6: true,  h7: true  } },
    'D4': { vi: 'Rê₁ (D4)', holes: { thumb: true,  h1: true,  h2: true,  h3: true,  h4: true,  h5: true,  h6: true,  h7: false } },
    'E4': { vi: 'Mi₁ (E4)', holes: { thumb: true,  h1: true,  h2: true,  h3: true,  h4: true,  h5: true,  h6: false, h7: false } },
    'F4': { vi: 'Pha₁ (F4)', holes: { thumb: true, h1: true,  h2: true,  h3: true,  h4: true,  h5: false, h6: true,  h7: true  } },
    'G4': { vi: 'Son (G4)', holes: { thumb: true,  h1: true,  h2: true,  h3: true,  h4: false, h5: false, h6: false, h7: false } },
    'A4': { vi: 'La (A4)',  holes: { thumb: true,  h1: true,  h2: true,  h3: false, h4: false, h5: false, h6: false, h7: false } },
    'B4': { vi: 'Si (B4)',  holes: { thumb: true,  h1: true,  h2: false, h3: false, h4: false, h5: false, h6: false, h7: false } },
    'C5': { vi: 'Đô₂ (C5)', holes: { thumb: true,  h1: false, h2: true,  h3: false, h4: false, h5: false, h6: false, h7: false } },
    'D5': { vi: 'Rê₂ (D5)', holes: { thumb: false, h1: false, h2: true,  h3: false, h4: false, h5: false, h6: false, h7: false } }
  };

  function renderRecorderSVG(noteOrInfo) {
    const info = typeof noteOrInfo === 'string'
      ? (RECORDER_FINGERINGS[noteOrInfo] || RECORDER_FINGERINGS.B4)
      : noteOrInfo;
    const holes = info.holes || { thumb: true, h1: false, h2: false, h3: false };
    const fill = (closed) => (closed ? '#0f172a' : '#f8fafc');
    const stroke = (closed) => (closed ? '#38bdf8' : '#0f172a');
    return `
      <svg viewBox="0 0 265 296" width="248" height="276" style="max-width:100%;height:auto;" role="img" aria-label="Sơ đồ thế bấm Sáo Recorder nốt ${info.vi}">
        <rect x="82" y="12" width="32" height="272" rx="14" fill="#f5e6cc" stroke="#92400e" stroke-width="2"/>
        <rect x="78" y="48" width="40" height="7" rx="3" fill="#d97706"/>
        <rect x="78" y="162" width="40" height="7" rx="3" fill="#d97706"/>
        <text x="128" y="64" font-size="10" fill="#94a3b8" font-weight="800">TAY TRÁI</text>
        <circle cx="42" cy="82" r="9.5" fill="${fill(holes.thumb)}" stroke="${stroke(holes.thumb)}" stroke-width="2"/>
        <text x="42" y="106" text-anchor="middle" font-size="10.5" fill="#cbd5e1" font-weight="700">Lỗ 0 (Cái)</text>
        <circle cx="98" cy="82" r="8.5" fill="${fill(holes.h1)}" stroke="${stroke(holes.h1)}" stroke-width="2"/>
        <text x="128" y="86" font-size="11" fill="#e2e8f0" font-weight="700">Lỗ 1 (Trỏ trái)</text>
        <circle cx="98" cy="110" r="8.5" fill="${fill(holes.h2)}" stroke="${stroke(holes.h2)}" stroke-width="2"/>
        <text x="128" y="114" font-size="11" fill="#e2e8f0" font-weight="700">Lỗ 2 (Giữa trái)</text>
        <circle cx="98" cy="138" r="8.5" fill="${fill(holes.h3)}" stroke="${stroke(holes.h3)}" stroke-width="2"/>
        <text x="128" y="142" font-size="11" fill="#e2e8f0" font-weight="700">Lỗ 3 (Áp út trái)</text>
        <text x="128" y="182" font-size="10" fill="#94a3b8" font-weight="800">TAY PHẢI</text>
        <circle cx="98" cy="196" r="8" fill="${fill(holes.h4)}" stroke="${stroke(holes.h4)}" stroke-width="2"/>
        <text x="128" y="200" font-size="10.5" fill="#cbd5e1" font-weight="700">Lỗ 4 (Trỏ phải)</text>
        <circle cx="98" cy="220" r="8" fill="${fill(holes.h5)}" stroke="${stroke(holes.h5)}" stroke-width="2"/>
        <text x="128" y="224" font-size="10.5" fill="#cbd5e1" font-weight="700">Lỗ 5 (Giữa phải)</text>
        <circle cx="98" cy="244" r="7.5" fill="${fill(holes.h6)}" stroke="${stroke(holes.h6)}" stroke-width="2"/>
        <text x="128" y="248" font-size="10.5" fill="#cbd5e1" font-weight="700">Lỗ 6 (Áp út phải)</text>
        <circle cx="98" cy="266" r="7" fill="${fill(holes.h7)}" stroke="${stroke(holes.h7)}" stroke-width="2"/>
        <text x="128" y="270" font-size="10.5" fill="#cbd5e1" font-weight="700">Lỗ 7 (Út phải)</text>
      </svg>
    `;
  }

  function renderMiniKeyboardSVG(activeNote = '', showFingers = true) {
    const whites = [
      { note: 'C4', en: 'C', vi: 'Đô', f: '1' },
      { note: 'D4', en: 'D', vi: 'Rê', f: '2' },
      { note: 'E4', en: 'E', vi: 'Mi', f: '3' },
      { note: 'F4', en: 'F', vi: 'Pha', f: '1' },
      { note: 'G4', en: 'G', vi: 'Son', f: '2' },
      { note: 'A4', en: 'A', vi: 'La', f: '3' },
      { note: 'B4', en: 'B', vi: 'Si', f: '4' },
      { note: 'C5', en: 'C₂', vi: 'Đô₂', f: '5' },
      { note: 'D5', en: 'D₂', vi: 'Rê₂', f: '5' }
    ];
    const blacks = [
      { note: 'C#4', idx: 0 }, { note: 'D#4', idx: 1 },
      { note: 'F#4', idx: 3 }, { note: 'G#4', idx: 4 }, { note: 'A#4', idx: 5 },
      { note: 'C#5', idx: 7 }
    ];
    const kw = 46;
    const width = whites.length * kw + 12;
    let svg = `<svg viewBox="0 0 ${width} 148" width="${width}" height="148" style="max-width:100%;height:auto;" role="img" aria-label="Bàn phím Kèn phím / Piano trực quan">`;
    whites.forEach((k, i) => {
      const x = 6 + i * kw;
      const lit = activeNote === k.note;
      svg += `<g class="demo-kbd-key" data-note="${k.note}" style="cursor:pointer;">`;
      svg += `<rect x="${x}" y="6" width="${kw - 2}" height="134" rx="6" fill="${lit ? '#38bdf8' : '#f8fafc'}" stroke="#94a3b8" stroke-width="1.4"/>`;
      svg += `<text x="${x + kw / 2 - 1}" y="104" text-anchor="middle" font-size="12" font-weight="800" fill="${lit ? '#0f172a' : '#1e293b'}">${k.en}</text>`;
      svg += `<text x="${x + kw / 2 - 1}" y="120" text-anchor="middle" font-size="10" font-weight="700" fill="${lit ? '#0f172a' : '#475569'}">${k.vi}</text>`;
      if (showFingers) {
        svg += `<circle cx="${x + kw / 2 - 1}" cy="131" r="7.5" fill="${lit ? '#0f172a' : '#e2e8f0'}"/>`;
        svg += `<text x="${x + kw / 2 - 1}" y="134.5" text-anchor="middle" font-size="9" font-weight="800" fill="${lit ? '#ffffff' : '#334155'}">${k.f}</text>`;
      }
      svg += `</g>`;
    });
    blacks.forEach(b => {
      const x = 6 + (b.idx + 1) * kw - 14;
      const lit = activeNote === b.note;
      svg += `<rect class="demo-kbd-key" data-note="${b.note}" x="${x}" y="6" width="26" height="78" rx="4" fill="${lit ? '#0284c7' : '#0f172a'}" stroke="#020617" style="cursor:pointer;"/>`;
    });
    svg += `</svg>`;
    return svg;
  }

  function renderConductingSVG(meter = '2/4', activeBeat = 0) {
    if (meter === '2/4') {
      return `
        <svg viewBox="0 0 220 170" width="210" height="160" role="img" aria-label="Sơ đồ đánh nhịp 2/4">
          <path d="M 105 26 C 95 75, 86 112, 92 140" fill="none" stroke="${activeBeat === 1 ? '#f59e0b' : '#64748b'}" stroke-width="${activeBeat === 1 ? '4' : '2.2'}" stroke-dasharray="${activeBeat === 1 ? '' : '4 4'}"/>
          <path d="M 92 140 C 122 135, 145 85, 118 30" fill="none" stroke="${activeBeat === 2 ? '#38bdf8' : '#64748b'}" stroke-width="${activeBeat === 2 ? '4' : '2.2'}" stroke-dasharray="${activeBeat === 2 ? '' : '4 4'}"/>
          <circle cx="92" cy="140" r="${activeBeat === 1 ? '14' : '11'}" fill="${activeBeat === 1 ? '#f59e0b' : '#334155'}"/>
          <text x="92" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">1</text>
          <text x="42" y="144" font-size="11" fill="#fde68a" font-weight="700">Mạnh ↓</text>
          <circle cx="118" cy="30" r="${activeBeat === 2 ? '14' : '11'}" fill="${activeBeat === 2 ? '#38bdf8' : '#334155'}"/>
          <text x="118" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">2</text>
          <text x="140" y="34" font-size="11" fill="#bae6fd" font-weight="700">Nhẹ ↑</text>
        </svg>
      `;
    }
    if (meter === '3/4') {
      return `
        <svg viewBox="0 0 220 170" width="210" height="160" role="img" aria-label="Sơ đồ đánh nhịp 3/4">
          <line x1="110" y1="24" x2="72" y2="138" stroke="${activeBeat === 1 ? '#f59e0b' : '#64748b'}" stroke-width="${activeBeat === 1 ? '4' : '2.2'}"/>
          <line x1="72" y1="138" x2="174" y2="124" stroke="${activeBeat === 2 ? '#38bdf8' : '#64748b'}" stroke-width="${activeBeat === 2 ? '4' : '2.2'}"/>
          <line x1="174" y1="124" x2="110" y2="24" stroke="${activeBeat === 3 ? '#34d399' : '#64748b'}" stroke-width="${activeBeat === 3 ? '4' : '2.2'}"/>
          <circle cx="72" cy="138" r="${activeBeat === 1 ? '14' : '11'}" fill="${activeBeat === 1 ? '#f59e0b' : '#334155'}"/>
          <text x="72" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">1</text>
          <text x="24" y="156" font-size="10.5" fill="#fde68a" font-weight="700">Mạnh ↓</text>
          <circle cx="174" cy="124" r="${activeBeat === 2 ? '14' : '11'}" fill="${activeBeat === 2 ? '#38bdf8' : '#334155'}"/>
          <text x="174" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">2</text>
          <text x="155" y="154" font-size="10.5" fill="#bae6fd" font-weight="700">Nhẹ →</text>
          <circle cx="110" cy="24" r="${activeBeat === 3 ? '14' : '11'}" fill="${activeBeat === 3 ? '#34d399' : '#334155'}"/>
          <text x="110" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">3</text>
          <text x="130" y="28" font-size="10.5" fill="#a7f3d0" font-weight="700">Nhẹ ↑</text>
        </svg>
      `;
    }
    // 4/4 (Mạnh ↓ - Nhẹ ← - Mạnh vừa → - Nhẹ ↑)
    return `
      <svg viewBox="0 0 270 178" width="250" height="165" style="max-width:100%;height:auto;" role="img" aria-label="Sơ đồ đánh nhịp 4/4">
        <line x1="125" y1="24" x2="125" y2="142" stroke="${activeBeat === 1 ? '#f59e0b' : '#64748b'}" stroke-width="${activeBeat === 1 ? '4' : '2.2'}"/>
        <line x1="125" y1="142" x2="50" y2="100" stroke="${activeBeat === 2 ? '#38bdf8' : '#64748b'}" stroke-width="${activeBeat === 2 ? '4' : '2.2'}"/>
        <line x1="50" y1="100" x2="196" y2="100" stroke="${activeBeat === 3 ? '#fb7185' : '#64748b'}" stroke-width="${activeBeat === 3 ? '4' : '2.2'}"/>
        <line x1="196" y1="100" x2="125" y2="24" stroke="${activeBeat === 4 ? '#34d399' : '#64748b'}" stroke-width="${activeBeat === 4 ? '4' : '2.2'}"/>
        <circle cx="125" cy="142" r="${activeBeat === 1 ? '13' : '10.5'}" fill="${activeBeat === 1 ? '#f59e0b' : '#334155'}"/>
        <text x="125" y="146" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">1</text>
        <text x="100" y="168" font-size="10.5" fill="#fde68a" font-weight="700">Mạnh ↓</text>
        <circle cx="50" cy="100" r="${activeBeat === 2 ? '13' : '10.5'}" fill="${activeBeat === 2 ? '#38bdf8' : '#334155'}"/>
        <text x="50" y="104" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">2</text>
        <text x="16" y="82" font-size="10.5" fill="#bae6fd" font-weight="700">Nhẹ ←</text>
        <circle cx="196" cy="100" r="${activeBeat === 3 ? '13' : '10.5'}" fill="${activeBeat === 3 ? '#fb7185' : '#334155'}"/>
        <text x="196" y="104" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">3</text>
        <text x="170" y="82" font-size="10.5" fill="#fecdd3" font-weight="700">Mạnh vừa →</text>
        <circle cx="125" cy="24" r="${activeBeat === 4 ? '13' : '10.5'}" fill="${activeBeat === 4 ? '#34d399' : '#334155'}"/>
        <text x="125" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">4</text>
        <text x="144" y="28" font-size="10.5" fill="#a7f3d0" font-weight="700">Nhẹ ↑</text>
      </svg>
    `;
  }

  return { renderStaffSVG, renderRecorderSVG, renderMiniKeyboardSVG, renderConductingSVG, RECORDER_FINGERINGS, NOTE_VI };
})();
