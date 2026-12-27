/**
 * Web Audio API Multi-Timbre Music Engine — amnhac-npt (6-7-8-9)
 * Zero external CDN dependencies — runs reliably offline & on Zalo WebView.
 */
window.MusicAudio = (() => {
  const NOTE_FREQS = {
    'C3': 130.81, 'C#3': 138.59, 'Db3': 138.59, 'D3': 146.83, 'D#3': 155.56, 'Eb3': 155.56,
    'E3': 164.81, 'F3': 174.61, 'F#3': 185.00, 'Gb3': 185.00,
    'G3': 196.00, 'G#3': 207.65, 'Ab3': 207.65, 'A3': 220.00, 'A#3': 233.08, 'Bb3': 233.08, 'B3': 246.94,
    'C4': 261.63, 'C#4': 277.18, 'Db4': 277.18, 'D4': 293.66, 'D#4': 311.13, 'Eb4': 311.13,
    'E4': 329.63, 'F4': 349.23, 'F#4': 369.99, 'Gb4': 369.99, 'G4': 392.00,
    'G#4': 415.30, 'Ab4': 415.30, 'A4': 440.00, 'A#4': 466.16, 'Bb4': 466.16, 'B4': 493.88,
    'C5': 523.25, 'C#5': 554.37, 'Db5': 554.37, 'D5': 587.33, 'D#5': 622.25, 'Eb5': 622.25,
    'E5': 659.25, 'F5': 698.46, 'F#5': 739.99, 'Gb5': 739.99, 'G5': 783.99,
    'G#5': 830.61, 'Ab5': 830.61, 'A5': 880.00, 'A#5': 932.33, 'Bb5': 932.33, 'B5': 987.77, 'C6': 1046.50
  };

  let ctx = null;
  let masterGain = null;
  let analyser = null;
  const activeVoices = new Map();
  const playingVoices = new Set();
  let scheduledTimers = [];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.ratio.value = 4;

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.85;

      analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;

      masterGain.connect(compressor);
      compressor.connect(analyser);
      analyser.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  function getAnalyser() {
    ensureContext();
    return analyser;
  }

  function createVoice(freq, timbre = 'piano', volume = 0.36) {
    const audio = ensureContext();
    const now = audio.currentTime;
    const out = audio.createGain();
    const oscs = [];

    if (timbre === 'piano') {
      const o1 = audio.createOscillator();
      const o2 = audio.createOscillator();
      const g2 = audio.createGain();
      o1.type = 'triangle';
      o2.type = 'sine';
      o1.frequency.setValueAtTime(freq, now);
      o2.frequency.setValueAtTime(freq * 2, now);
      g2.gain.value = 0.22;

      o1.connect(out);
      o2.connect(g2);
      g2.connect(out);
      oscs.push(o1, o2);

      out.gain.setValueAtTime(0.0001, now);
      out.gain.linearRampToValueAtTime(volume, now + 0.012);
      out.gain.exponentialRampToValueAtTime(Math.max(0.001, volume * 0.28), now + 0.38);
    } else if (timbre === 'soft') {
      const o1 = audio.createOscillator();
      o1.type = 'sine';
      o1.frequency.setValueAtTime(freq, now);
      o1.connect(out);
      oscs.push(o1);

      out.gain.setValueAtTime(0.0001, now);
      out.gain.linearRampToValueAtTime(volume * 0.9, now + 0.04);
      out.gain.exponentialRampToValueAtTime(Math.max(0.001, volume * 0.42), now + 0.32);
    } else if (timbre === 'recorder') {
      const o1 = audio.createOscillator();
      const o2 = audio.createOscillator();
      const g2 = audio.createGain();
      const filter = audio.createBiquadFilter();
      o1.type = 'sine';
      o2.type = 'triangle';
      o1.frequency.setValueAtTime(freq, now);
      o2.frequency.setValueAtTime(freq * 2, now);
      g2.gain.value = 0.08;
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now);

      o1.connect(filter);
      o2.connect(g2);
      g2.connect(filter);
      filter.connect(out);
      oscs.push(o1, o2);

      out.gain.setValueAtTime(0.0001, now);
      out.gain.linearRampToValueAtTime(volume * 0.85, now + 0.045);
    } else if (timbre === 'melodica') {
      const o1 = audio.createOscillator();
      const o2 = audio.createOscillator();
      const filter = audio.createBiquadFilter();
      o1.type = 'sawtooth';
      o2.type = 'triangle';
      o1.frequency.setValueAtTime(freq, now);
      o2.frequency.setValueAtTime(freq * 1.002, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);

      o1.connect(filter);
      o2.connect(filter);
      filter.connect(out);
      oscs.push(o1, o2);

      out.gain.setValueAtTime(0.0001, now);
      out.gain.linearRampToValueAtTime(volume * 0.52, now + 0.03);
    } else {
      const o1 = audio.createOscillator();
      const o2 = audio.createOscillator();
      const filter = audio.createBiquadFilter();
      o1.type = 'sawtooth';
      o2.type = 'sawtooth';
      o1.frequency.setValueAtTime(freq * 0.997, now);
      o2.frequency.setValueAtTime(freq * 1.003, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1850, now);

      o1.connect(filter);
      o2.connect(filter);
      filter.connect(out);
      oscs.push(o1, o2);

      out.gain.setValueAtTime(0.0001, now);
      out.gain.linearRampToValueAtTime(volume * 0.42, now + 0.08);
    }

    out.connect(masterGain);
    oscs.forEach(o => o.start(now));

    let stopped = false;
    const voice = {
      stop(releaseSec = 0.25) {
        if (stopped) return;
        stopped = true;
        playingVoices.delete(voice);
        const t = audio.currentTime;
        try {
          out.gain.cancelScheduledValues(t);
          out.gain.setValueAtTime(Math.max(0.0001, out.gain.value), t);
          out.gain.exponentialRampToValueAtTime(0.0001, t + releaseSec);
          oscs.forEach(o => o.stop(t + releaseSec + 0.03));
        } catch (_) {}
      }
    };
    playingVoices.add(voice);
    return voice;
  }

  function startNote(noteKey, timbre = 'piano', volume = 0.36) {
    const freq = NOTE_FREQS[noteKey];
    if (!freq) return;
    stopNote(noteKey, 0.05);
    const voice = createVoice(freq, timbre, volume);
    activeVoices.set(noteKey, voice);
  }

  function stopNote(noteKey, releaseSec = 0.28) {
    const voice = activeVoices.get(noteKey);
    if (voice) {
      voice.stop(releaseSec);
      activeVoices.delete(noteKey);
    }
  }

  function playNoteOnce(noteKey, durationSec = 0.45, timbre = 'piano', volume = 0.36) {
    const freq = NOTE_FREQS[noteKey];
    if (!freq) return;
    const voice = createVoice(freq, timbre, volume);
    const timer = setTimeout(() => voice.stop(0.22), Math.max(80, durationSec * 1000));
    scheduledTimers.push(timer);
  }

  function playChord(notes, durationSec = 1.0, timbre = 'piano', volume = 0.26) {
    notes.forEach(n => playNoteOnce(n, durationSec, timbre, volume));
  }

  function playPercussion(kind = 'woodblock', accent = false) {
    const audio = ensureContext();
    const now = audio.currentTime;
    const vol = accent ? 0.55 : 0.34;

    if (kind === 'drum') {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(accent ? 175 : 135, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.18);
    } else if (kind === 'woodblock') {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(accent ? 1050 : 760, now);
      gain.gain.setValueAtTime(vol * 0.85, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (kind === 'clap' || kind === 'pat') {
      const bufferSize = Math.floor(audio.sampleRate * (kind === 'clap' ? 0.11 : 0.08));
      const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }
      const noise = audio.createBufferSource();
      noise.buffer = buffer;
      const filter = audio.createBiquadFilter();
      filter.type = kind === 'clap' ? 'bandpass' : 'lowpass';
      filter.frequency.value = kind === 'clap' ? 1400 : 420;
      const gain = audio.createGain();
      gain.gain.setValueAtTime(vol * 0.9, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      noise.start(now);
    }
  }

  function stopAllScheduled() {
    scheduledTimers.forEach(t => clearTimeout(t));
    scheduledTimers = [];
    activeVoices.forEach(v => v.stop(0.03));
    activeVoices.clear();
    Array.from(playingVoices).forEach(v => v.stop(0.03));
    playingVoices.clear();
  }

  function getMeterBeatCount(meter = '2/4') {
    const parts = String(meter).split('/');
    const top = parseInt(parts[0], 10);
    return Number.isFinite(top) && top > 0 ? top : 2;
  }

  function playMetronomeBeat(meter = '2/4', beatInBar = 1) {
    const isStrong = beatInBar === 1;
    const isMed = (meter === '4/4' && beatInBar === 3) || (meter === '6/8' && beatInBar === 4);
    playPercussion(isStrong ? 'drum' : 'woodblock', isStrong || isMed);
  }

  function playSequence(items, bpm = 96, timbre = 'piano', onStep, onDone, options = {}) {
    stopAllScheduled();
    const beatMs = (60 / bpm) * 1000;
    let offsetMs = 0;
    let totalBeats = 0;

    items.forEach((item, idx) => {
      const durBeats = item.beats || 1;
      const durMs = durBeats * beatMs;
      const timer = setTimeout(() => {
        if (onStep) onStep(idx, item);
        if (item.note && item.note !== 'REST') {
          playNoteOnce(item.note, Math.max(0.14, (durMs / 1000) * 0.88), item.timbre || timbre, item.volume || 0.36);
        }
        if (item.chord) {
          item.chord.forEach(n => playNoteOnce(n, (durMs / 1000) * 0.88, item.timbre || timbre, 0.22));
        }
        if (item.perc) {
          playPercussion(item.perc, !!item.accent);
        }
      }, offsetMs);
      scheduledTimers.push(timer);
      offsetMs += durMs;
      totalBeats += durBeats;
    });

    // Independent steady beat-aligned metronome (handles long notes, pickup bars, syncopation, 3/8, 6/8)
    if (options && options.metronome) {
      const meter = options.metronome.meter || '2/4';
      const beatsPerBar = getMeterBeatCount(meter);
      const pickupBeats = Number(options.metronome.pickupBeats) || 0;
      const startOffset = pickupBeats > 0 ? (beatsPerBar - (pickupBeats % beatsPerBar)) % beatsPerBar : 0;
      const beatCount = Math.floor(totalBeats - 1e-6) + 1;
      for (let b = 0; b < beatCount; b++) {
        const beatInBar = ((b + startOffset) % beatsPerBar) + 1;
        const mTimer = setTimeout(() => {
          playMetronomeBeat(meter, beatInBar);
        }, b * beatMs);
        scheduledTimers.push(mTimer);
      }
    }

    const endTimer = setTimeout(() => {
      if (onDone) onDone();
    }, offsetMs + 120);
    scheduledTimers.push(endTimer);
  }

  return {
    NOTE_FREQS,
    ensureContext,
    getAnalyser,
    startNote,
    stopNote,
    playNoteOnce,
    playChord,
    playPercussion,
    playMetronomeBeat,
    playSequence,
    stopAllScheduled
  };
})();
