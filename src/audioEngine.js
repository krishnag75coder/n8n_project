// Web Audio Synthesizer and Audio Waveform Visualizer for WhatsApp AI Agent

class AudioEngine {
  constructor() {
    this.audioCtx = null;
    this.ringInterval = null;
    this.visualizerAnimationId = null;
    this.isMuted = false;
  }

  initContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // Plays synthesized WhatsApp style phone ringtone
  startRingtone() {
    this.stopRingtone();
    this.initContext();

    const playTone = () => {
      if (!this.audioCtx) return;
      try {
        const osc1 = this.audioCtx.createOscillator();
        const osc2 = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc1.type = 'sine';
        osc2.type = 'sine';
        osc1.frequency.setValueAtTime(440, this.audioCtx.currentTime); // A4
        osc2.frequency.setValueAtTime(480, this.audioCtx.currentTime); // WhatsApp dual ring pitch

        gain.gain.setValueAtTime(0.15, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 1.8);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc1.start();
        osc2.start();
        osc1.stop(this.audioCtx.currentTime + 1.8);
        osc2.stop(this.audioCtx.currentTime + 1.8);
      } catch (e) {
        console.error('Audio ringtone error', e);
      }
    };

    playTone();
    this.ringInterval = setInterval(playTone, 3000);
  }

  stopRingtone() {
    if (this.ringInterval) {
      clearInterval(this.ringInterval);
      this.ringInterval = null;
    }
  }

  // Play call connected beep
  playConnectChime() {
    this.stopRingtone();
    this.initContext();
    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, this.audioCtx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, this.audioCtx.currentTime + 0.15); // E5

      gain.gain.setValueAtTime(0.2, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.4);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.4);
    } catch (e) {}
  }

  // Play call end beep
  playDisconnectChime() {
    this.stopRingtone();
    this.initContext();
    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, this.audioCtx.currentTime);
      osc.frequency.setValueAtTime(300, this.audioCtx.currentTime + 0.2);

      gain.gain.setValueAtTime(0.25, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.5);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.5);
    } catch (e) {}
  }

  // Start animated visualizer wave canvas
  startVisualizer(canvas, isSpeaking = false, isListening = false) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;

    const render = () => {
      canvas.width = canvas.offsetWidth || 300;
      canvas.height = canvas.offsetHeight || 80;
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      const numBars = 36;
      const barWidth = width / numBars - 4;
      const centerY = height / 2;

      for (let i = 0; i < numBars; i++) {
        let amplitude = 6;
        if (isSpeaking) {
          amplitude = Math.sin(phase + i * 0.4) * 28 + Math.cos(phase * 1.5 + i * 0.2) * 15 + 20;
        } else if (isListening) {
          amplitude = Math.sin(phase * 2 + i * 0.6) * 18 + 12;
        } else {
          amplitude = Math.sin(phase + i * 0.2) * 4 + 6;
        }

        const barHeight = Math.max(4, Math.abs(amplitude));
        const x = i * (barWidth + 4) + 2;
        const y = centerY - barHeight / 2;

        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        if (isSpeaking) {
          gradient.addColorStop(0, '#25D366');
          gradient.addColorStop(1, '#059669');
        } else if (isListening) {
          gradient.addColorStop(0, '#3B82F6');
          gradient.addColorStop(1, '#1D4ED8');
        } else {
          gradient.addColorStop(0, '#4B5563');
          gradient.addColorStop(1, '#374151');
        }

        ctx.fillStyle = gradient;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(x, y, barWidth, barHeight, 3);
        } else {
          ctx.rect(x, y, barWidth, barHeight);
        }
        ctx.fill();
      }

      phase += 0.12;
      this.visualizerAnimationId = requestAnimationFrame(render);
    };

    this.stopVisualizer();
    render();
  }

  stopVisualizer() {
    if (this.visualizerAnimationId) {
      cancelAnimationFrame(this.visualizerAnimationId);
      this.visualizerAnimationId = null;
    }
  }
}

export const audioEngine = new AudioEngine();
