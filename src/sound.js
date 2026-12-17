// Tiny Web Audio helpers: no audio files needed.
import { store } from './store'

let ctx = null
function ac() {
  if (!store.state.settings.sound) return null
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()
    if (ctx.state === 'suspended') ctx.resume()
    return ctx
  } catch (e) { return null }
}

function tone(freq, start, dur, type = 'sine', vol = 0.15) {
  const a = ac(); if (!a) return
  const o = a.createOscillator(); const g = a.createGain()
  o.type = type; o.frequency.value = freq
  g.gain.setValueAtTime(0, a.currentTime + start)
  g.gain.linearRampToValueAtTime(vol, a.currentTime + start + 0.02)
  g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + start + dur)
  o.connect(g).connect(a.destination)
  o.start(a.currentTime + start); o.stop(a.currentTime + start + dur + 0.05)
}

export const sfx = {
  tap() { tone(660, 0, 0.08, 'triangle', 0.08) },
  pop() { tone(520, 0, 0.06, 'sine', 0.15); tone(880, 0.04, 0.1, 'sine', 0.12) },
  wrong() { tone(220, 0, 0.15, 'triangle', 0.1) },
  chime() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.4, 'sine', 0.12)) },
  sparkle() { [1319, 1568, 2093].forEach((f, i) => tone(f, i * 0.07, 0.25, 'sine', 0.06)) },

  // Short burst of filtered noise: used for peel crackle and scrubbing. `amount` 0..1
  texture(kind = 'peel', amount = 0.5) {
    const a = ac(); if (!a) return
    const dur = kind === 'peel' ? 0.05 : 0.08
    const buf = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) {
      const crackle = kind === 'peel' ? (Math.random() < 0.08 ? 1 : 0.25) : 1
      d[i] = (Math.random() * 2 - 1) * crackle * (1 - i / d.length)
    }
    const src = a.createBufferSource(); src.buffer = buf
    const f = a.createBiquadFilter()
    f.type = 'bandpass'
    f.frequency.value = kind === 'peel' ? 3200 + Math.random() * 1500 : 900 + Math.random() * 500
    f.Q.value = kind === 'peel' ? 1.2 : 0.8
    const g = a.createGain(); g.gain.value = 0.05 + amount * 0.12
    src.connect(f).connect(g).connect(a.destination)
    src.start()
  }
}

export function buzz(ms = 8) { try { navigator.vibrate && navigator.vibrate(ms) } catch (e) { /* no-op */ } }
