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

  function renderRecorderSVG(noteInfo) {
    const holes = noteInfo.holes || { thumb: true, h1: false, h2: false, h3: false };
    const fill = (closed) => (closed ? '#0f172a' : '#f8fafc');
    return `
      <svg viewBox="0 0 245 260" width="235" height="248" style="max-width:100%;height:auto;" role="img" aria-label="Sơ đồ thế bấm Sáo Recorder nốt ${noteInfo.vi}">
        <rect x="80" y="14" width="32" height="232" rx="14" fill="#f5e6cc" stroke="#92400e" stroke-width="2"/>
        <rect x="76" y="54" width="40" height="8" rx="3" fill="#d97706"/>
        <rect x="76" y="176" width="40" height="8" rx="3" fill="#d97706"/>
        <circle cx="42" cy="88" r="10" fill="${fill(holes.thumb)}" stroke="#0f172a" stroke-width="2"/>
        <text x="42" y="112" text-anchor="middle" font-size="10.5" fill="#cbd5e1" font-weight="700">Lỗ 0 (Cái)</text>
        <circle cx="96" cy="88" r="9.5" fill="${fill(holes.h1)}" stroke="#0f172a" stroke-width="2"/>
        <text x="126" y="92" font-size="11.5" fill="#e2e8f0" font-weight="700">Lỗ 1 (Trỏ)</text>
        <circle cx="96" cy="118" r="9.5" fill="${fill(holes.h2)}" stroke="#0f172a" stroke-width="2"/>
        <text x="126" y="122" font-size="11.5" fill="#e2e8f0" font-weight="700">Lỗ 2 (Giữa)</text>
        <circle cx="96" cy="148" r="9.5" fill="${fill(holes.h3)}" stroke="#0f172a" stroke-width="2"/>
        <text x="126" y="152" font-size="11.5" fill="#e2e8f0" font-weight="700">Lỗ 3 (Áp út)</text>
        <circle cx="96" cy="198" r="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="96" cy="218" r="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
      </svg>
    `;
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

  return { renderStaffSVG, renderRecorderSVG, renderConductingSVG, NOTE_VI };
})();
