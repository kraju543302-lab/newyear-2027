// Audio engine. Sound effects are synthesized with WebAudio (no assets required).
// Background music: drop a royalty-free file at public/audio/celebration.mp3 and it is used automatically.
// If the file is missing, a soft generative ambient pad plays instead, so sound always "just works".

let ctx = null
let master = null
let enabled = false
let musicEl = null
let padNodes = null
let musicMode = 'none' // 'file' | 'pad' | 'none'

const MUSIC_URL = `${import.meta.env.BASE_URL}audio/celebration.mp3`

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0.9
    master.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
  return ctx
}

export function isSoundEnabled() {
  return enabled
}

function tone({ freq, type = 'sine', dur = 0.3, vol = 0.15, delay = 0, slideTo }) {
  const c = ensureCtx()
  if (!c || !enabled) return
  const t = c.currentTime + delay
  const osc = c.createOscillator()
  const g = c.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  osc.connect(g).connect(master)
  osc.start(t)
  osc.stop(t + dur + 0.05)
}

function noiseBurst({ dur = 0.4, vol = 0.2, delay = 0, hp = 800 }) {
  const c = ensureCtx()
  if (!c || !enabled) return
  const t = c.currentTime + delay
  const len = Math.floor(c.sampleRate * dur)
  const buf = c.createBuffer(1, len, c.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len)
  const src = c.createBufferSource()
  src.buffer = buf
  const f = c.createBiquadFilter()
  f.type = 'highpass'
  f.frequency.value = hp
  const g = c.createGain()
  g.gain.value = vol
  src.connect(f).connect(g).connect(master)
  src.start(t)
}

export const sfx = {
  click() {
    tone({ freq: 660, type: 'triangle', dur: 0.18, vol: 0.12 })
    tone({ freq: 990, type: 'sine', dur: 0.25, vol: 0.08, delay: 0.05 })
  },
  whoosh() {
    tone({ freq: 160, slideTo: 900, type: 'sawtooth', dur: 0.9, vol: 0.05 })
    noiseBurst({ dur: 0.9, vol: 0.06, hp: 1500 })
  },
  chime() {
    ;[523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
      tone({ freq: f, type: 'sine', dur: 1.2, vol: 0.09, delay: i * 0.12 })
    )
  },
  launch() {
    tone({ freq: 300, slideTo: 1200, type: 'sine', dur: 0.5, vol: 0.05 })
  },
  boom() {
    tone({ freq: 120, slideTo: 40, type: 'sine', dur: 0.5, vol: 0.18 })
    noiseBurst({ dur: 0.5, vol: 0.12, hp: 600 })
  },
  sparkle() {
    ;[1318, 1568, 2093].forEach((f, i) => tone({ freq: f, dur: 0.35, vol: 0.05, delay: i * 0.07 }))
  },
}

function startPad() {
  const c = ensureCtx()
  if (!c || padNodes) return
  const g = c.createGain()
  g.gain.value = 0
  g.gain.linearRampToValueAtTime(0.05, c.currentTime + 3)
  g.connect(master)
  const oscs = [196, 246.94, 293.66, 392].map((f, i) => {
    const o = c.createOscillator()
    o.type = i % 2 ? 'sine' : 'triangle'
    o.frequency.value = f
    o.detune.value = (i - 1.5) * 6
    o.connect(g)
    o.start()
    return o
  })
  padNodes = { g, oscs }
}

function stopPad() {
  if (!padNodes || !ctx) return
  const { g, oscs } = padNodes
  g.gain.cancelScheduledValues(ctx.currentTime)
  g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5)
  setTimeout(() => oscs.forEach((o) => { try { o.stop() } catch { /* already stopped */ } }), 600)
  padNodes = null
}

function startMusic() {
  if (musicMode === 'file' && musicEl) {
    musicEl.play().catch(() => {})
    return
  }
  if (musicMode === 'pad') {
    startPad()
    return
  }
  // First time: probe for a local music file.
  const el = new Audio(MUSIC_URL)
  el.loop = true
  el.volume = 0.45
  el.addEventListener('canplaythrough', () => {
    if (musicMode !== 'none') return
    musicMode = 'file'
    musicEl = el
    if (enabled) el.play().catch(() => {})
  }, { once: true })
  el.addEventListener('error', () => {
    if (musicMode !== 'none') return
    musicMode = 'pad'
    if (enabled) startPad()
  }, { once: true })
  el.load()
  // Safari may never fire either event for a missing file quickly; fall back to the pad.
  setTimeout(() => {
    if (musicMode === 'none') {
      musicMode = 'pad'
      if (enabled) startPad()
    }
  }, 2500)
}

function stopMusic() {
  if (musicEl) musicEl.pause()
  stopPad()
}

// Must be called from a user gesture (click/tap).
export function setSoundEnabled(on) {
  enabled = on
  if (on) {
    ensureCtx()
    startMusic()
  } else {
    stopMusic()
  }
  return enabled
}
