// Système de sons satisfaisants avec Web Audio API
class SoundSystem {
  private audioContext: AudioContext | null = null

  private initAudioContext() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
    return this.audioContext
  }

  // Click léger et satisfaisant
  playClick() {
    try { this._playClick() } catch { /* audio unavailable */ }
  }

  private _playClick() {
    const ctx = this.initAudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.frequency.setValueAtTime(600, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.1)

    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1)

    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.1)
  }

  // Whoosh de navigation
  playNavigate() {
    try { this._playNavigate() } catch { /* audio unavailable */ }
  }

  private _playNavigate() {
    const ctx = this.initAudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.frequency.setValueAtTime(1200, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.2)

    gain.gain.setValueAtTime(0.2, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0, ctx.currentTime + 0.2)

    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.2)
  }

  // Pop satisfaisant (succès, puzzle résolu)
  playSuccess() {
    try { this._playSuccess() } catch { /* audio unavailable */ }
  }

  private _playSuccess() {
    const ctx = this.initAudioContext()

    // Deux notes pour un effet pop
    for (let i = 0; i < 2; i++) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.connect(gain)
      gain.connect(ctx.destination)

      const startFreq = 800 + i * 300
      const endFreq = 1200 + i * 300

      osc.frequency.setValueAtTime(startFreq, ctx.currentTime + i * 0.05)
      osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + 0.15 + i * 0.05)

      gain.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.05)
      gain.gain.exponentialRampToValueAtTime(0, ctx.currentTime + 0.2 + i * 0.05)

      osc.start(ctx.currentTime + i * 0.05)
      osc.stop(ctx.currentTime + 0.2 + i * 0.05)
    }
  }

  // Coin drop (pièce d'échecs)
  playPieceDrop() {
    try { this._playPieceDrop() } catch { /* audio unavailable */ }
  }

  private _playPieceDrop() {
    const ctx = this.initAudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.frequency.setValueAtTime(400, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15)

    gain.gain.setValueAtTime(0.2, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15)

    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.15)
  }

  // Ding (notification, puzzle résolu)
  playDing() {
    try { this._playDing() } catch { /* audio unavailable */ }
  }

  private _playDing() {
    const ctx = this.initAudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.frequency.setValueAtTime(1500, ctx.currentTime)
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0, ctx.currentTime + 0.4)

    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.4)
  }

  // Buzz d'erreur
  playError() {
    try { this._playError() } catch { /* audio unavailable */ }
  }

  private _playError() {
    const ctx = this.initAudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.frequency.setValueAtTime(300, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.2)

    gain.gain.setValueAtTime(0.2, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0, ctx.currentTime + 0.2)

    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.2)
  }
}

export const sounds = new SoundSystem()
