/**
 * SVG Music Notation Renderer (Standard Treble Staff, Beamed Eighths, Accidentals,
 * 2/4 - 3/4 - 4/4 - 3/8 - 6/8 Time Signatures, Repeat Signs, Rests),
 * 8-Hole Baroque Recorder Fingering Diagram & Conducting Diagrams (2/4, 3/4, 4/4, 3/8, 6/8)
 */
window.MusicNotation = (() => {
  const LETTER_OFFSET = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
  const BASE_VI = { C: 'Đô', D: 'Rê', E: 'Mi', F: 'Pha', G: 'Son', A: 'La', B: 'Si' };

  const NOTE_VI = {
    'A3': 'La₀', 'B3': 'Si₀',
    'C4': 'Đô', 'C#4': 'Đô♯', 'Db4': 'Rê♭', 'D4': 'Rê', 'D#4': 'Rê♯', 'Eb4': 'Mi♭',
    'E4': 'Mi', 'F4': 'Pha', 'F#4': 'Pha♯', 'Gb4': 'Son♭', 'G4': 'Son', 'G#4': 'Son♯', 'Ab4': 'La♭',
    'A4': 'La', 'A#4': 'La♯', 'Bb4': 'Si♭', 'B4': 'Si',
    'C5': 'Đô₂', 'C#5': 'Đô♯₂', 'Db5': 'Rê♭₂', 'D5': 'Rê₂', 'D#5': 'Rê♯₂', 'Eb5': 'Mi♭₂',
    'E5': 'Mi₂', 'F5': 'Pha₂', 'F#5': 'Pha♯₂', 'G5': 'Son₂'
  };

  function parseNote(noteStr) {
    if (!noteStr || noteStr === 'REST') return { isRest: true };
    const m = /^([A-G])(#|b)?(\d)$/.exec(String(noteStr).trim());
    if (!m) return { isRest: false, letter: 'E', accidental: '', octave: 4, step: 0 };
    const letter = m[1];
    const accidental = m[2] || '';
    const octave = parseInt(m[3], 10);
    // Relative to E4 (bottom staff line = step 0)
    const step = (octave - 4) * 7 + (LETTER_OFFSET[letter] - 2);
    return { isRest: false, letter, accidental, octave, step };
  }

  function formatViLabel(noteStr, forcedAcc) {
    if (!noteStr || noteStr === 'REST') return 'Lặng';
    const p = parseNote(noteStr);
    const accSym = forcedAcc === 'n' ? '♮' : (p.accidental === '#' ? '♯' : p.accidental === 'b' ? '♭' : '');
    const octSuffix = p.octave >= 5 ? '₂' : (p.octave <= 3 ? '₀' : '');
    return `${BASE_VI[p.letter] || ''}${accSym}${octSuffix}`;
  }

  function formatLatinLabel(noteStr, forcedAcc) {
    if (!noteStr || noteStr === 'REST') return '—';
    const p = parseNote(noteStr);
    const accSym = forcedAcc === 'n' ? '♮' : (p.accidental === '#' ? '♯' : p.accidental === 'b' ? '♭' : '');
    return `${p.letter}${accSym}`;
  }

  function renderTrebleClefSVG(bottomLineY, lineGap) {
    // Anchor on Line 2 (G4 = bottomLineY - lineGap), scaled for lineGap = 12
    const scale = lineGap / 12;
    const gLineY = bottomLineY - lineGap;
    return `
      <g transform="translate(34, ${gLineY}) scale(${scale})" fill="none" stroke="#0f172a" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="-7" cy="22" r="2.7" fill="#0f172a" stroke="none"/>
        <path d="M -7 22 C -7 27, 1 27, 2 20 L 0 -49 C 0 -55, 7 -55, 7 -47 C 7 -37, -10 -27, -12 -9 C -13 4, -4 12, 5 10 C 12 8, 12 -4, 5 -7 C -1 -9, -5 -4, -3 2 C -2 5, 2 5, 3 2" stroke-width="2.35"/>
      </g>
    `;
  }

  function renderRestSVG(x, quarterUnits, bottomLineY, lineGap, color) {
    const midY = bottomLineY - 2 * lineGap; // Line 3
    if (quarterUnits >= 3.5) {
      // Whole rest hangs below Line 4
      return `<rect x="${x - 6}" y="${bottomLineY - 3 * lineGap}" width="12" height="5.5" fill="${color}"/>`;
    }
    if (quarterUnits >= 1.75) {
      // Half rest sits on Line 3
      return `<rect x="${x - 6}" y="${midY - 5.5}" width="12" height="5.5" fill="${color}"/>`;
    }
    if (quarterUnits >= 0.9) {
      // Quarter rest
      return `<path d="M ${x - 2} ${midY - 12} L ${x + 4} ${midY - 4} L ${x - 3} ${midY + 4} L ${x + 4} ${midY + 11} C ${x - 2} ${midY + 11}, ${x - 5} ${midY + 16}, ${x + 1} ${midY + 19}" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    // Eighth rest
    return `
      <circle cx="${x - 3}" cy="${midY - 4}" r="2.6" fill="${color}"/>
      <path d="M ${x - 2} ${midY - 4} Q ${x + 3} ${midY - 2} ${x + 5} ${midY - 7} L ${x - 1} ${midY + 13}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
    `;
  }

  function renderStaffSVG(items, options = {}) {
    const hasTimeSig = options.timeSig !== null && options.timeSig !== '';
    const timeSig = hasTimeSig ? (options.timeSig || '2/4') : '';
    const [topNum, botNum] = hasTimeSig ? timeSig.split('/').map(Number) : [0, 4];
    const beatsPerBar = topNum || 4;
    const pickupBeats = Number(options.pickupBeats) || 0;
    const repeatEnd = !!options.repeatEnd;
    const showVi = options.showVi !== false;
    const showLatin = !!options.showLatin;
    const activeIndex = typeof options.activeIndex === 'number' ? options.activeIndex : -1;
    const stepSpacing = options.spacing || 56;
    const hasChordLabels = items.some(it => !!it.chordLabel);

    const leftPad = hasTimeSig ? 94 : 68;
    const width = Math.max(500, leftPad + items.length * stepSpacing + 42);
    const lineGap = 12;
    const halfStep = lineGap / 2;
    const bottomLineY = hasChordLabels ? 94 : 84;
    const height = bottomLineY + (showVi && showLatin ? 62 : 44);

    // Precompute parsed info, quarter-note duration units, and measure positions
    let posInBar = pickupBeats > 0 ? (beatsPerBar - (pickupBeats % beatsPerBar)) % beatsPerBar : 0;
    let measureIdx = 0;

    const meta = items.map((item, idx) => {
      const parsed = parseNote(item.note);
      const beats = item.beats || 1;
      const quarterUnits = botNum === 8 ? beats * 0.5 : beats;
      const x = leftPad + idx * stepSpacing;
      const step = parsed.isRest ? 4 : parsed.step;
      const y = bottomLineY - step * halfStep;
      const startPos = posInBar;
      const beamable = !parsed.isRest && Math.abs(quarterUnits - 0.5) < 0.01;
      const beamBucket = botNum === 8 ? Math.floor(startPos / 3) : Math.floor(startPos);
      const info = {
        idx, item, parsed, beats, quarterUnits, x, step, y,
        measureIdx, startPos, beamable, beamBucket,
        stemDown: step >= 4,
        beamGroupId: -1
      };
      posInBar += beats;
      if (item.barAfter) {
        posInBar = 0;
        measureIdx++;
      }
      return info;
    });

    // Identify beam groups of consecutive beamable eighth notes within same measure & beat bucket
    const beamGroups = [];
    let i = 0;
    while (i < meta.length) {
      if (!meta[i].beamable) { i++; continue; }
      const group = [meta[i]];
      let j = i + 1;
      while (
        j < meta.length &&
        meta[j].beamable &&
        meta[j].measureIdx === meta[i].measureIdx &&
        meta[j].beamBucket === meta[i].beamBucket &&
        !meta[j - 1].item.barAfter
      ) {
        group.push(meta[j]);
        j++;
      }
      if (group.length >= 2) {
        const avgStep = group.reduce((s, n) => s + n.step, 0) / group.length;
        const stemDown = avgStep >= 4;
        const gid = beamGroups.length;
        // Calculate unified horizontal/slightly-slanted beam Y so every stem is >= 28px
        const first = group[0];
        const last = group[group.length - 1];
        const rawSlope = (last.y - first.y) / Math.max(1, last.x - first.x);
        const slope = Math.max(-0.14, Math.min(0.14, rawSlope));
        const stemDir = stemDown ? 1 : -1;
        // Pick anchor offset so min stem length across all notes in group is 30px
        let anchorY = first.y + stemDir * 30;
        group.forEach(n => {
          const beamAtN = anchorY + slope * (n.x - first.x);
          const neededY = n.y + stemDir * 30;
          if (stemDown && beamAtN < neededY) anchorY += (neededY - beamAtN);
          if (!stemDown && beamAtN > neededY) anchorY -= (beamAtN - neededY);
        });
        group.forEach(n => {
          n.beamGroupId = gid;
          n.stemDown = stemDown;
          n.beamTipY = anchorY + slope * (n.x - first.x);
        });
        beamGroups.push({ gid, group, stemDown, first, last });
      }
      i = j;
    }

    let svg = `<svg class="staff-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Khuông nhạc tương tác">`;

    // 5 staff lines
    for (let l = 0; l < 5; l++) {
      const ly = bottomLineY - l * lineGap;
      svg += `<line x1="16" y1="${ly}" x2="${width - 16}" y2="${ly}" stroke="#475569" stroke-width="1.3"/>`;
    }

    // Left closing barline + vector Treble Clef (centered on Line 2 = G4)
    svg += `<line x1="16" y1="${bottomLineY - 4 * lineGap}" x2="16" y2="${bottomLineY}" stroke="#0f172a" stroke-width="2"/>`;
    svg += renderTrebleClefSVG(bottomLineY, lineGap);

    // Time Signature (centered cleanly in top & bottom halves of staff)
    if (hasTimeSig) {
      svg += `<text x="64" y="${bottomLineY - 2 * lineGap - 4}" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a" font-family="Georgia, 'Times New Roman', serif">${topNum}</text>`;
      svg += `<text x="64" y="${bottomLineY - 4}" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a" font-family="Georgia, 'Times New Roman', serif">${botNum}</text>`;
    }

    // Render notes & rests
    meta.forEach((m) => {
      const { idx, item, parsed, quarterUnits, x, step, y, stemDown, beamGroupId } = m;
      const isActive = idx === activeIndex;
      const color = isActive ? '#d97706' : '#0f172a';
      const isWhole = Math.abs(quarterUnits - 4) < 0.01;
      const isHalf = Math.abs(quarterUnits - 2) < 0.01 || Math.abs(quarterUnits - 3) < 0.01;
      const isDotted = Math.abs(quarterUnits - 3) < 0.01 || Math.abs(quarterUnits - 1.5) < 0.01 || Math.abs(quarterUnits - 0.75) < 0.01;
      const isEighth = Math.abs(quarterUnits - 0.5) < 0.01 || Math.abs(quarterUnits - 0.75) < 0.01;
      const isSixteenth = Math.abs(quarterUnits - 0.25) < 0.01;
      const acc = item.accidental || parsed.accidental || '';

      // Optional chord symbol above the staff
      if (item.chordLabel) {
        svg += `<text x="${x}" y="${bottomLineY - 4 * lineGap - 18}" text-anchor="middle" font-size="13" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0369a1">${item.chordLabel}</text>`;
      }

      svg += `<g class="staff-note" data-idx="${idx}" style="cursor:pointer;">`;

      if (parsed.isRest) {
        if (isActive) {
          svg += `<circle cx="${x}" cy="${bottomLineY - 2 * lineGap}" r="14" fill="rgba(217, 119, 6, 0.22)"/>`;
        }
        svg += renderRestSVG(x, quarterUnits, bottomLineY, lineGap, color);
      } else {
        if (isActive) {
          svg += `<circle cx="${x}" cy="${y}" r="14" fill="rgba(217, 119, 6, 0.22)"/>`;
        }

        // Ledger lines below staff (step <= -2) and above staff (step >= 10)
        for (let ls = -2; ls >= step; ls -= 2) {
          const ly = bottomLineY - ls * halfStep;
          svg += `<line x1="${x - 13}" y1="${ly}" x2="${x + 13}" y2="${ly}" stroke="#475569" stroke-width="1.4"/>`;
        }
        for (let ls = 10; ls <= step; ls += 2) {
          const ly = bottomLineY - ls * halfStep;
          svg += `<line x1="${x - 13}" y1="${ly}" x2="${x + 13}" y2="${ly}" stroke="#475569" stroke-width="1.4"/>`;
        }

        // Accidental symbol (♯, ♭, ♮) to the left of notehead
        if (acc) {
          const accChar = acc === '#' ? '♯' : acc === 'b' ? '♭' : acc === 'n' ? '♮' : '';
          if (accChar) {
            svg += `<text x="${x - 16}" y="${y + 5}" text-anchor="middle" font-size="16" font-weight="700" fill="${color}" font-family="Georgia, serif">${accChar}</text>`;
          }
        }

        // Notehead: Whole vs Half vs Filled
        if (isWhole) {
          svg += `<ellipse cx="${x}" cy="${y}" rx="8.4" ry="5.5" fill="#fffdf8" stroke="${color}" stroke-width="2.4"/>`;
        } else if (isHalf) {
          svg += `<ellipse cx="${x}" cy="${y}" rx="7.2" ry="5.2" transform="rotate(-18 ${x} ${y})" fill="#fffdf8" stroke="${color}" stroke-width="2.2"/>`;
        } else {
          svg += `<ellipse cx="${x}" cy="${y}" rx="7.2" ry="5.2" transform="rotate(-18 ${x} ${y})" fill="${color}"/>`;
        }

        // Augmentation dot: if note is ON a line (even step), shift dot into the space above
        if (isDotted) {
          const dotY = (step % 2 === 0) ? (y - halfStep + 1) : y;
          svg += `<circle cx="${x + 12.5}" cy="${dotY}" r="2.4" fill="${color}"/>`;
        }

        // Stem & Flags (no stem for whole notes!)
        if (!isWhole) {
          const stemX = stemDown ? (x - 6.3) : (x + 6.3);
          const stemStartY = stemDown ? (y + 1.5) : (y - 1.5);
          const stemEndY = beamGroupId >= 0 ? m.beamTipY : (stemDown ? (y + 32) : (y - 32));
          svg += `<line x1="${stemX}" y1="${stemStartY}" x2="${stemX}" y2="${stemEndY}" stroke="${color}" stroke-width="1.8"/>`;

          // Standalone flag(s) if NOT part of a beam group
          if (beamGroupId < 0 && (isEighth || isSixteenth)) {
            if (stemDown) {
              svg += `<path d="M ${stemX} ${stemEndY} C ${stemX + 8} ${stemEndY - 5}, ${stemX + 11} ${stemEndY - 12}, ${stemX + 7} ${stemEndY - 19}" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round"/>`;
              if (isSixteenth) {
                svg += `<path d="M ${stemX} ${stemEndY - 6} C ${stemX + 8} ${stemEndY - 11}, ${stemX + 11} ${stemEndY - 18}, ${stemX + 7} ${stemEndY - 24}" fill="none" stroke="${color}" stroke-width="2.1" stroke-linecap="round"/>`;
              }
            } else {
              svg += `<path d="M ${stemX} ${stemEndY} C ${stemX + 8} ${stemEndY + 5}, ${stemX + 11} ${stemEndY + 12}, ${stemX + 7} ${stemEndY + 19}" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round"/>`;
              if (isSixteenth) {
                svg += `<path d="M ${stemX} ${stemEndY + 6} C ${stemX + 8} ${stemEndY + 11}, ${stemX + 11} ${stemEndY + 18}, ${stemX + 7} ${stemEndY + 24}" fill="none" stroke="${color}" stroke-width="2.1" stroke-linecap="round"/>`;
              }
            }
          }
        }
      }

      // Labels below staff
      const baseLabelY = bottomLineY + 32;
      if (showVi) {
        const vi = item.label || formatViLabel(item.note, item.accidental);
        svg += `<text x="${x}" y="${baseLabelY}" text-anchor="middle" font-size="12" font-weight="${isActive ? '700' : '600'}" fill="${isActive ? '#b45309' : '#334155'}">${vi}</text>`;
      }
      if (showLatin) {
        const lat = item.latin || formatLatinLabel(item.note, item.accidental);
        const ly = showVi ? baseLabelY + 17 : baseLabelY;
        svg += `<text x="${x}" y="${ly}" text-anchor="middle" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0f766e">${lat}</text>`;
      }
      svg += `</g>`;

      // Optional tie arc to next note
      if (item.tieToNext && idx < meta.length - 1) {
        const next = meta[idx + 1];
        const curveDir = stemDown ? -12 : 12;
        const startTieY = y + (stemDown ? -7 : 7);
        svg += `<path d="M ${x + 6} ${startTieY} Q ${(x + next.x) / 2} ${startTieY + curveDir} ${next.x - 6} ${startTieY}" fill="none" stroke="#0f172a" stroke-width="1.6"/>`;
      }

      // Measure barline
      if (item.barAfter && idx < items.length - 1) {
        const bx = x + stepSpacing * 0.5;
        svg += `<line x1="${bx}" y1="${bottomLineY - 4 * lineGap}" x2="${bx}" y2="${bottomLineY}" stroke="#475569" stroke-width="1.5"/>`;
      }
    });

    // Draw beams connecting beamed eighth-note groups
    beamGroups.forEach(({ first, last, stemDown }) => {
      const x1 = stemDown ? (first.x - 6.3) : (first.x + 6.3);
      const x2 = stemDown ? (last.x - 6.3) : (last.x + 6.3);
      const y1 = first.beamTipY;
      const y2 = last.beamTipY;
      svg += `<line x1="${x1 - 0.8}" y1="${y1}" x2="${x2 + 0.8}" y2="${y2}" stroke="#0f172a" stroke-width="4.4" stroke-linecap="butt"/>`;
    });

    // Optional repeat dots (:||) in space 2 & space 3
    if (repeatEnd) {
      svg += `<circle cx="${width - 28}" cy="${bottomLineY - 2.5 * lineGap}" r="2.5" fill="#0f172a"/>`;
      svg += `<circle cx="${width - 28}" cy="${bottomLineY - 1.5 * lineGap}" r="2.5" fill="#0f172a"/>`;
    }

    // Final double barline
    svg += `<line x1="${width - 21}" y1="${bottomLineY - 4 * lineGap}" x2="${width - 21}" y2="${bottomLineY}" stroke="#0f172a" stroke-width="1.4"/>`;
    svg += `<line x1="${width - 16}" y1="${bottomLineY - 4 * lineGap}" x2="${width - 16}" y2="${bottomLineY}" stroke="#0f172a" stroke-width="3.2"/>`;
    svg += `</svg>`;
    return svg;
  }

  // Thế bấm Sáo Recorder Soprano Baroque chuẩn SGK Âm nhạc 6-7-8-9 (KNTT)
  const RECORDER_FINGERINGS = {
    'C4':  { vi: 'Đô₁ (C4)',  desc: 'Bịt kín cả 8 lỗ: lỗ 0 (ngón cái) + lỗ 1–3 tay trái + lỗ 4–7 tay phải. Thổi thật êm hơi.', holes: { thumb: true,  h1: true,  h2: true,  h3: true,  h4: true,  h5: true,  h6: true,  h7: true  } },
    'D4':  { vi: 'Rê₁ (D4)',  desc: 'Bịt lỗ 0–6 (mở lỗ 7 ngón út phải). Thổi nhẹ hơi để nốt trầm tròn tiếng.', holes: { thumb: true,  h1: true,  h2: true,  h3: true,  h4: true,  h5: true,  h6: true,  h7: false } },
    'E4':  { vi: 'Mi₁ (E4)',  desc: 'Bịt lỗ 0–5 (mở lỗ 6, 7 tay phải). Luồng hơi nhẹ và đều.', holes: { thumb: true,  h1: true,  h2: true,  h3: true,  h4: true,  h5: true,  h6: false, h7: false } },
    'F4':  { vi: 'Pha₁ (F4)', desc: 'Thế bấm chéo Baroque: bịt lỗ 0–4, MỞ lỗ 5, bịt lỗ 6–7.', holes: { thumb: true,  h1: true,  h2: true,  h3: true,  h4: true,  h5: false, h6: true,  h7: true  } },
    'F#4': { vi: 'Pha♯₁ (F#4)', desc: 'Bịt lỗ 0–3, MỞ lỗ 4, bịt lỗ 5–6, mở lỗ 7 (chuẩn Baroque).', holes: { thumb: true,  h1: true,  h2: true,  h3: true,  h4: false, h5: true,  h6: true,  h7: false } },
    'G4':  { vi: 'Son (G4)',  desc: 'Ngón cái bịt lỗ 0 + ba ngón trỏ, giữa, áp út tay trái bịt lỗ 1–2–3.', holes: { thumb: true,  h1: true,  h2: true,  h3: true,  h4: false, h5: false, h6: false, h7: false } },
    'A4':  { vi: 'La (A4)',   desc: 'Ngón cái bịt lỗ 0 + ngón trỏ lỗ 1 + ngón giữa lỗ 2 tay trái.', holes: { thumb: true,  h1: true,  h2: true,  h3: false, h4: false, h5: false, h6: false, h7: false } },
    'Bb4': { vi: 'Si♭ (Bb4)', desc: 'Bịt lỗ 0, lỗ 1, MỞ lỗ 2, bịt lỗ 3 và lỗ 4 (chuẩn Baroque).', holes: { thumb: true,  h1: true,  h2: false, h3: true,  h4: true,  h5: false, h6: false, h7: false } },
    'B4':  { vi: 'Si (B4)',   desc: 'Ngón cái tay trái bịt lỗ 0 phía sau + ngón trỏ trái bịt lỗ 1 phía trước.', holes: { thumb: true,  h1: true,  h2: false, h3: false, h4: false, h5: false, h6: false, h7: false } },
    'C5':  { vi: 'Đô₂ (C5)',  desc: 'Ngón cái bịt lỗ 0 phía sau + ngón giữa tay trái bịt lỗ 2 (mở lỗ 1).', holes: { thumb: true,  h1: false, h2: true,  h3: false, h4: false, h5: false, h6: false, h7: false } },
    'D5':  { vi: 'Rê₂ (D5)',  desc: 'Mở hoàn toàn lỗ 0 phía sau, chỉ bịt duy nhất lỗ 2 bằng ngón giữa tay trái.', holes: { thumb: false, h1: false, h2: true,  h3: false, h4: false, h5: false, h6: false, h7: false } }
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
      { note: 'C5', en: 'C5', vi: 'Đô₂', f: '5' },
      { note: 'D5', en: 'D5', vi: 'Rê₂', f: '5' }
    ];
    const blacks = [
      { note: 'C#4', alt: 'Db4', idx: 0 }, { note: 'D#4', alt: 'Eb4', idx: 1 },
      { note: 'F#4', alt: 'Gb4', idx: 3 }, { note: 'G#4', alt: 'Ab4', idx: 4 }, { note: 'A#4', alt: 'Bb4', idx: 5 },
      { note: 'C#5', alt: 'Db5', idx: 7 }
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
      const lit = activeNote === b.note || activeNote === b.alt;
      svg += `<rect class="demo-kbd-key" data-note="${b.note}" x="${x}" y="6" width="26" height="78" rx="4" fill="${lit ? '#0284c7' : '#0f172a'}" stroke="#020617" style="cursor:pointer;"/>`;
    });
    svg += `</svg>`;
    return svg;
  }

  function arrowHead(x, y, angleDeg, color) {
    return `<polygon points="0,-4.5 9,0 0,4.5" fill="${color}" transform="translate(${x},${y}) rotate(${angleDeg})"/>`;
  }

  function renderConductingSVG(meter = '2/4', activeBeat = 0) {
    if (meter === '2/4') {
      const c1 = activeBeat === 1 ? '#f59e0b' : '#64748b';
      const c2 = activeBeat === 2 ? '#38bdf8' : '#64748b';
      return `
        <svg viewBox="0 0 220 172" width="210" height="162" role="img" aria-label="Sơ đồ đánh nhịp 2/4">
          <path d="M 105 26 C 95 75, 86 112, 92 140" fill="none" stroke="${c1}" stroke-width="${activeBeat === 1 ? '4' : '2.2'}" stroke-dasharray="${activeBeat === 1 ? '' : '4 4'}"/>
          ${arrowHead(90, 92, 95, c1)}
          <path d="M 92 140 C 122 135, 145 85, 118 30" fill="none" stroke="${c2}" stroke-width="${activeBeat === 2 ? '4' : '2.2'}" stroke-dasharray="${activeBeat === 2 ? '' : '4 4'}"/>
          ${arrowHead(132, 84, -95, c2)}
          <circle cx="92" cy="140" r="${activeBeat === 1 ? '14' : '11'}" fill="${activeBeat === 1 ? '#f59e0b' : '#334155'}"/>
          <text x="92" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">1</text>
          <text x="38" y="144" font-size="11" fill="#fde68a" font-weight="700">Mạnh ↓</text>
          <circle cx="118" cy="30" r="${activeBeat === 2 ? '14' : '11'}" fill="${activeBeat === 2 ? '#38bdf8' : '#334155'}"/>
          <text x="118" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">2</text>
          <text x="138" y="34" font-size="11" fill="#bae6fd" font-weight="700">Nhẹ ↑</text>
        </svg>
      `;
    }
    if (meter === '3/4' || meter === '3/8') {
      const c1 = activeBeat === 1 ? '#f59e0b' : '#64748b';
      const c2 = activeBeat === 2 ? '#38bdf8' : '#64748b';
      const c3 = activeBeat === 3 ? '#34d399' : '#64748b';
      return `
        <svg viewBox="0 0 230 174" width="220" height="164" role="img" aria-label="Sơ đồ đánh nhịp ${meter}">
          <line x1="110" y1="24" x2="72" y2="138" stroke="${c1}" stroke-width="${activeBeat === 1 ? '4' : '2.2'}"/>
          ${arrowHead(91, 81, 108, c1)}
          <line x1="72" y1="138" x2="174" y2="124" stroke="${c2}" stroke-width="${activeBeat === 2 ? '4' : '2.2'}"/>
          ${arrowHead(125, 131, -8, c2)}
          <line x1="174" y1="124" x2="110" y2="24" stroke="${c3}" stroke-width="${activeBeat === 3 ? '4' : '2.2'}"/>
          ${arrowHead(142, 74, -123, c3)}
          <circle cx="72" cy="138" r="${activeBeat === 1 ? '14' : '11'}" fill="${activeBeat === 1 ? '#f59e0b' : '#334155'}"/>
          <text x="72" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">1</text>
          <text x="20" y="158" font-size="10.5" fill="#fde68a" font-weight="700">Mạnh ↓</text>
          <circle cx="174" cy="124" r="${activeBeat === 2 ? '14' : '11'}" fill="${activeBeat === 2 ? '#38bdf8' : '#334155'}"/>
          <text x="174" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">2</text>
          <text x="155" y="154" font-size="10.5" fill="#bae6fd" font-weight="700">Nhẹ →</text>
          <circle cx="110" cy="24" r="${activeBeat === 3 ? '14' : '11'}" fill="${activeBeat === 3 ? '#34d399' : '#334155'}"/>
          <text x="110" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">3</text>
          <text x="130" y="28" font-size="10.5" fill="#a7f3d0" font-weight="700">Nhẹ ↑</text>
          ${meter === '3/8' ? `<text x="115" y="170" text-anchor="middle" font-size="9.5" fill="#94a3b8" font-weight="700">Đơn vị phách: móc đơn (♪)</text>` : ''}
        </svg>
      `;
    }
    if (meter === '6/8') {
      const c1 = activeBeat === 1 ? '#f59e0b' : '#64748b';
      const c2 = activeBeat === 2 ? '#38bdf8' : '#64748b';
      const c3 = activeBeat === 3 ? '#38bdf8' : '#64748b';
      const c4 = activeBeat === 4 ? '#fb7185' : '#64748b';
      const c5 = activeBeat === 5 ? '#34d399' : '#64748b';
      const c6 = activeBeat === 6 ? '#34d399' : '#64748b';
      return `
        <svg viewBox="0 0 280 184" width="265" height="174" style="max-width:100%;height:auto;" role="img" aria-label="Sơ đồ đánh nhịp 6/8">
          <line x1="138" y1="22" x2="138" y2="142" stroke="${c1}" stroke-width="${activeBeat === 1 ? '4' : '2.2'}"/>
          ${arrowHead(138, 84, 90, c1)}
          <line x1="138" y1="142" x2="88" y2="122" stroke="${c2}" stroke-width="${activeBeat === 2 ? '4' : '2.2'}"/>
          <line x1="88" y1="122" x2="40" y2="100" stroke="${c3}" stroke-width="${activeBeat === 3 ? '4' : '2.2'}"/>
          <line x1="40" y1="100" x2="210" y2="100" stroke="${c4}" stroke-width="${activeBeat === 4 ? '4' : '2.2'}"/>
          ${arrowHead(174, 100, 0, c4)}
          <line x1="210" y1="100" x2="242" y2="66" stroke="${c5}" stroke-width="${activeBeat === 5 ? '4' : '2.2'}"/>
          <line x1="242" y1="66" x2="138" y2="22" stroke="${c6}" stroke-width="${activeBeat === 6 ? '4' : '2.2'}"/>

          <circle cx="138" cy="142" r="${activeBeat === 1 ? '12.5' : '10'}" fill="${activeBeat === 1 ? '#f59e0b' : '#334155'}"/>
          <text x="138" y="146" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">1</text>
          <text x="138" y="167" text-anchor="middle" font-size="10" fill="#fde68a" font-weight="700">1: Mạnh ↓</text>

          <circle cx="88" cy="122" r="${activeBeat === 2 ? '12' : '9.5'}" fill="${activeBeat === 2 ? '#38bdf8' : '#334155'}"/>
          <text x="88" y="126" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">2</text>

          <circle cx="40" cy="100" r="${activeBeat === 3 ? '12' : '9.5'}" fill="${activeBeat === 3 ? '#38bdf8' : '#334155'}"/>
          <text x="40" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">3</text>
          <text x="16" y="82" font-size="9.5" fill="#bae6fd" font-weight="700">2–3: Nhẹ ←</text>

          <circle cx="210" cy="100" r="${activeBeat === 4 ? '12.5' : '10'}" fill="${activeBeat === 4 ? '#fb7185' : '#334155'}"/>
          <text x="210" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">4</text>
          <text x="210" y="124" text-anchor="middle" font-size="10" fill="#fecdd3" font-weight="700">4: Mạnh vừa →</text>

          <circle cx="242" cy="66" r="${activeBeat === 5 ? '12' : '9.5'}" fill="${activeBeat === 5 ? '#34d399' : '#334155'}"/>
          <text x="242" y="70" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">5</text>

          <circle cx="138" cy="22" r="${activeBeat === 6 ? '12' : '9.5'}" fill="${activeBeat === 6 ? '#34d399' : '#334155'}"/>
          <text x="138" y="26" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">6</text>
          <text x="158" y="26" font-size="9.5" fill="#a7f3d0" font-weight="700">5–6: Nhẹ ↑</text>
          <text x="140" y="181" text-anchor="middle" font-size="9.5" fill="#94a3b8" font-weight="700">6 phách móc đơn (2 nhóm 3)</text>
        </svg>
      `;
    }
    // 4/4 (Mạnh ↓ - Nhẹ ← - Mạnh vừa → - Nhẹ ↑)
    const c1 = activeBeat === 1 ? '#f59e0b' : '#64748b';
    const c2 = activeBeat === 2 ? '#38bdf8' : '#64748b';
    const c3 = activeBeat === 3 ? '#fb7185' : '#64748b';
    const c4 = activeBeat === 4 ? '#34d399' : '#64748b';
    return `
      <svg viewBox="0 0 270 178" width="250" height="165" style="max-width:100%;height:auto;" role="img" aria-label="Sơ đồ đánh nhịp 4/4">
        <line x1="125" y1="24" x2="125" y2="142" stroke="${c1}" stroke-width="${activeBeat === 1 ? '4' : '2.2'}"/>
        ${arrowHead(125, 84, 90, c1)}
        <line x1="125" y1="142" x2="50" y2="100" stroke="${c2}" stroke-width="${activeBeat === 2 ? '4' : '2.2'}"/>
        ${arrowHead(86, 120, -150, c2)}
        <line x1="50" y1="100" x2="196" y2="100" stroke="${c3}" stroke-width="${activeBeat === 3 ? '4' : '2.2'}"/>
        ${arrowHead(158, 100, 0, c3)}
        <line x1="196" y1="100" x2="125" y2="24" stroke="${c4}" stroke-width="${activeBeat === 4 ? '4' : '2.2'}"/>
        ${arrowHead(161, 62, -133, c4)}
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

  // =========================================================================
  // CHUẨN HÓA KÍ HIỆU NHẠC LÝ TRONG VĂN BẢN (Không ghi 4/4, 2/4 có gạch chéo)
  // =========================================================================
  const MUSIC_SYM_RE = /(\b(?:2\/4|3\/4|4\/4|3\/8|6\/8)\b|:\|\|)/g;
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'SVG', 'INPUT', 'TEXTAREA', 'CODE', 'PRE', 'OPTION']);

  function createTimeSigNode(top, bot) {
    const wrap = document.createElement('span');
    wrap.className = 'm-ts';
    wrap.setAttribute('aria-label', `nhịp ${top} ${bot}`);
    wrap.title = `Nhịp ${top} ${bot}`;
    const t = document.createElement('span');
    t.textContent = top;
    const b = document.createElement('span');
    b.textContent = bot;
    wrap.appendChild(t);
    wrap.appendChild(b);
    return wrap;
  }

  function createRepeatSignNode() {
    const wrap = document.createElement('span');
    wrap.className = 'm-repeat';
    wrap.setAttribute('aria-label', 'dấu nhắc lại');
    wrap.title = 'Dấu nhắc lại';
    wrap.innerHTML = `<svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true"><circle cx="3.5" cy="6.5" r="1.6" fill="currentColor"/><circle cx="3.5" cy="11.5" r="1.6" fill="currentColor"/><line x1="9" y1="2" x2="9" y2="16" stroke="currentColor" stroke-width="1.5"/><line x1="14" y1="2" x2="14" y2="16" stroke="currentColor" stroke-width="3.4"/></svg>`;
    return wrap;
  }

  function upgradeMusicSymbols(root) {
    if (typeof document === 'undefined' || !root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !MUSIC_SYM_RE.test(node.nodeValue)) {
          MUSIC_SYM_RE.lastIndex = 0;
          return NodeFilter.FILTER_REJECT;
        }
        MUSIC_SYM_RE.lastIndex = 0;
        let p = node.parentNode;
        while (p && p !== root) {
          if (SKIP_TAGS.has(p.tagName) || p.classList?.contains('m-ts') || p.classList?.contains('m-repeat')) {
            return NodeFilter.FILTER_REJECT;
          }
          p = p.parentNode;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const targets = [];
    let cur;
    while ((cur = walker.nextNode())) targets.push(cur);

    targets.forEach(textNode => {
      const text = textNode.nodeValue;
      MUSIC_SYM_RE.lastIndex = 0;
      let lastIdx = 0;
      let match;
      const frag = document.createDocumentFragment();
      while ((match = MUSIC_SYM_RE.exec(text)) !== null) {
        if (match.index > lastIdx) {
          frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
        }
        const token = match[0];
        if (token === ':||') {
          frag.appendChild(createRepeatSignNode());
        } else {
          const [top, bot] = token.split('/');
          frag.appendChild(createTimeSigNode(top, bot));
        }
        lastIdx = match.index + token.length;
      }
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      textNode.parentNode?.replaceChild(frag, textNode);
    });
  }

  if (typeof document !== 'undefined' && typeof MutationObserver !== 'undefined') {
    let scheduled = false;
    const scheduleUpgrade = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        upgradeMusicSymbols(document.body);
      });
    };
    const startObserver = () => {
      upgradeMusicSymbols(document.body);
      const observer = new MutationObserver(scheduleUpgrade);
      observer.observe(document.body, { childList: true, subtree: true });
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startObserver);
    } else {
      startObserver();
    }
  }

  return {
    renderStaffSVG,
    renderRecorderSVG,
    renderMiniKeyboardSVG,
    renderConductingSVG,
    upgradeMusicSymbols,
    RECORDER_FINGERINGS,
    NOTE_VI,
    formatViLabel,
    formatLatinLabel
  };
})();
