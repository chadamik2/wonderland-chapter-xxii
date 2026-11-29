type Cue = 'page' | 'tick' | 'lock' | 'door' | 'seal' | 'final';

class Sound {
  private context?: AudioContext;
  private volume?: GainNode;
  private timer?: number;
  enabled = false;

  async toggle() {
    if (this.enabled) {
      this.enabled = false;
      window.clearInterval(this.timer);
      const context = this.context;
      const volume = this.volume;
      if (context && volume) volume.gain.setTargetAtTime(0, context.currentTime, .035);
      return false;
    }

    const Audio = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Audio) return false;

    try {
      if (!this.context) {
        this.context = new Audio();
        this.volume = this.context.createGain();
        this.volume.gain.value = 0;
        this.volume.connect(this.context.destination);
      }
      await this.context.resume();
      this.enabled = true;
      this.volume?.gain.setTargetAtTime(.54, this.context.currentTime, .08);
      this.phrase();
      this.timer = window.setInterval(() => this.phrase(), 9700);
    } catch {
      this.enabled = false;
    }
    return this.enabled;
  }

  private note(midi: number, delay: number, duration: number, level: number, type: OscillatorType = 'sine') {
    const context = this.context;
    if (!this.enabled || !context || !this.volume) return;
    const start = context.currentTime + delay;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    envelope.gain.setValueAtTime(.0001, start);
    envelope.gain.exponentialRampToValueAtTime(level, start + .018);
    envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
    oscillator.connect(envelope).connect(this.volume);
    oscillator.start(start);
    oscillator.stop(start + duration + .02);
  }

  private rustle(duration: number, frequency: number, level: number) {
    const context = this.context;
    if (!this.enabled || !context || !this.volume) return;
    const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const progress = i / data.length;
      data[i] = (Math.random() * 2 - 1) * Math.sin(progress * Math.PI) ** 2;
    }
    const noise = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const amplitude = context.createGain();
    noise.buffer = buffer;
    filter.type = 'bandpass';
    filter.frequency.value = frequency;
    amplitude.gain.value = level;
    noise.connect(filter).connect(amplitude).connect(this.volume);
    noise.start();
  }

  private phrase() {
    [57, 64, 69, 72, 71, 64, 55, 62, 67, 69, 64].forEach((pitch, i) => {
      this.note(pitch, .5 + i * .71, 1.6, .021);
      this.note(pitch + 12, .5 + i * .71, .52, .005);
    });
  }

  play(cue: Cue) {
    switch (cue) {
      case 'page': this.rustle(.44, 1060, .11); break;
      case 'tick':
        this.note(91, 0, .06, .043, 'triangle');
        this.note(86, .5, .055, .034, 'triangle');
        break;
      case 'lock':
        this.rustle(.13, 2700, .12);
        this.note(85, .07, .35, .06, 'triangle');
        break;
      case 'door':
        this.rustle(.69, 218, .22);
        this.note(41, 0, .57, .043, 'triangle');
        this.note(61, .18, .85, .046);
        break;
      case 'seal':
        this.rustle(.26, 1710, .17);
        this.note(65, 0, .12, .068, 'triangle');
        break;
      case 'final':
        [64, 69, 72, 76, 81, 84].forEach((pitch, i) => {
          this.note(pitch, i * .16, 1.75, .105);
          this.note(pitch + 12, i * .16, .53, .019);
        });
        break;
    }
  }
}

export const sound = new Sound();

