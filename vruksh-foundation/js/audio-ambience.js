/**
 * VRUKSH FOUNDATION - NATURE SOUNDSCAPE SYNTHESIZER
 * Built with pure Web Audio API (100% self-contained, no external mp3 files required)
 * Generates realistic forest breeze, intermittent singing birds, and peaceful stream chimes.
 */

class NatureSoundscape {
  constructor() {
    this.audioCtx = null;
    this.isPlaying = false;
    this.masterGain = null;
    this.windGain = null;
    this.birdTimer = null;
    this.chimeTimer = null;
    this.isMuted = false;
  }

  init() {
    if (this.audioCtx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.audioCtx = new AudioContext();

    this.masterGain = this.audioCtx.createGain();
    this.masterGain.gain.setValueAtTime(0.4, this.audioCtx.currentTime);
    this.masterGain.connect(this.audioCtx.destination);
  }

  start() {
    this.init();
    if (!this.audioCtx) return;
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    this.startWind();
    this.scheduleBirds();
    this.scheduleChimes();
    this.isPlaying = true;
    this.updateUI(true);
  }

  stop() {
    if (!this.isPlaying) return;
    if (this.audioCtx) {
      if (this.windGain) {
        this.windGain.gain.linearRampToValueAtTime(0.001, this.audioCtx.currentTime + 1);
      }
    }
    clearTimeout(this.birdTimer);
    clearTimeout(this.chimeTimer);
    this.isPlaying = false;
    this.updateUI(false);
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
  }

  startWind() {
    if (!this.audioCtx) return;
    // Generate pink noise buffer for realistic organic breeze
    const bufferSize = this.audioCtx.sampleRate * 3;
    const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    const whiteNoise = this.audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter for deep forest rustle
    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, this.audioCtx.currentTime);

    // LFO to simulate gentle gusting wind
    const lfo = this.audioCtx.createOscillator();
    lfo.frequency.setValueAtTime(0.18, this.audioCtx.currentTime);
    const lfoGain = this.audioCtx.createGain();
    lfoGain.gain.setValueAtTime(140, this.audioCtx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    this.windGain = this.audioCtx.createGain();
    this.windGain.gain.setValueAtTime(0.001, this.audioCtx.currentTime);
    this.windGain.gain.linearRampToValueAtTime(0.22, this.audioCtx.currentTime + 2);

    whiteNoise.connect(filter);
    filter.connect(this.windGain);
    this.windGain.connect(this.masterGain);
    whiteNoise.start();
  }

  playSingleBirdChirp(baseFreq = 2600 + Math.random() * 1200) {
    if (!this.audioCtx || !this.isPlaying) return;
    const now = this.audioCtx.currentTime;

    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sine';
    // Natural bird chirp frequency sweep
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * (1.3 + Math.random() * 0.4), now + 0.05);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.9, now + 0.12);
    if (Math.random() > 0.4) {
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.4, now + 0.18);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.85, now + 0.25);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08 + Math.random() * 0.05, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.28);
  }

  playBirdSongSequence() {
    if (!this.audioCtx || !this.isPlaying) return;
    const chirps = 2 + Math.floor(Math.random() * 4);
    const baseFreq = 2400 + Math.random() * 1400;

    for (let i = 0; i < chirps; i++) {
      setTimeout(() => {
        if (this.isPlaying) {
          this.playSingleBirdChirp(baseFreq + (Math.random() * 200 - 100));
        }
      }, i * (140 + Math.random() * 80));
    }
  }

  scheduleBirds() {
    const nextInterval = 2500 + Math.random() * 4500;
    this.birdTimer = setTimeout(() => {
      if (this.isPlaying) {
        this.playBirdSongSequence();
        this.scheduleBirds();
      }
    }, nextInterval);
  }

  playSoftChime() {
    if (!this.audioCtx || !this.isPlaying) return;
    const now = this.audioCtx.currentTime;
    const freqs = [528, 660, 792, 1056, 1320]; // Solfeggio / harmonic peaceful tones
    const freq = freqs[Math.floor(Math.random() * freqs.length)];

    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 3.3);
  }

  scheduleChimes() {
    const nextInterval = 7000 + Math.random() * 8000;
    this.chimeTimer = setTimeout(() => {
      if (this.isPlaying) {
        this.playSoftChime();
        this.scheduleChimes();
      }
    }, nextInterval);
  }

  updateUI(playing) {
    const btn = document.getElementById('audioToggleBtn');
    if (!btn) return;
    const bars = btn.querySelectorAll('.audio-bar');
    const label = btn.querySelector('.audio-label');
    if (playing) {
      btn.classList.add('playing');
      btn.setAttribute('aria-pressed', 'true');
      if (label) label.textContent = 'Sanctuary Sounds: ON';
      bars.forEach(bar => bar.classList.add('animate'));
    } else {
      btn.classList.remove('playing');
      btn.setAttribute('aria-pressed', 'false');
      if (label) label.textContent = 'Sanctuary Sounds: OFF';
      bars.forEach(bar => bar.classList.remove('animate'));
    }
  }
}

window.vrukshAudio = new NatureSoundscape();
