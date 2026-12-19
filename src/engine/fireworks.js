// Mobile-friendly fireworks + golden confetti on a single canvas.
// Particle count is capped and scaled by screen size; loop idles (stops drawing) when nothing is alive.

const GOLDS = ['#ffd978', '#ffc247', '#fff1c1', '#f5a623', '#ffe9a8']
const COLORS = ['#ffd978', '#ff8fb1', '#8fd3ff', '#b69cff', '#fff1c1', '#ffb36b', '#9dffcf']

export function createFireworks(canvas, { reduced = false, onSound } = {}) {
  const ctx = canvas.getContext('2d')
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  let w = 0, h = 0, raf = 0, running = false, last = 0
  let rockets = [], sparks = [], confetti = []
  let autoTimer = 0

  const small = () => w < 640
  const MAX_SPARKS = () => (small() ? 450 : 900)

  function resize() {
    w = window.innerWidth
    h = window.innerHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = w + 'px'
    canvas.style.height = h + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function launch(x, targetY) {
    rockets.push({
      x: x ?? w * (0.15 + Math.random() * 0.7),
      y: h + 10,
      ty: targetY ?? h * (0.15 + Math.random() * 0.35),
      vy: -(h * 0.0011 + Math.random() * 2) - 7,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      trail: [],
    })
    onSound?.('launch')
    kick()
  }

  function burst(x, y, color) {
    const n = small() ? 36 : 60
    const gold = Math.random() < 0.4
    const ring = Math.random() < 0.35
    for (let i = 0; i < n; i++) {
      if (sparks.length > MAX_SPARKS()) break
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.1
      const sp = ring ? 4.2 : Math.random() * 4.5 + 1.2
      sparks.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 1,
        decay: Math.random() * 0.012 + 0.012,
        color: gold ? GOLDS[(Math.random() * GOLDS.length) | 0] : color,
        size: Math.random() * 1.6 + 0.8,
      })
    }
    onSound?.('boom')
  }

  function confettiRain(count = 90) {
    const n = small() ? Math.floor(count * 0.6) : count
    for (let i = 0; i < n; i++) {
      confetti.push({
        x: Math.random() * w,
        y: -20 - Math.random() * h * 0.5,
        vx: (Math.random() - 0.5) * 1.5,
        vy: Math.random() * 2 + 1.5,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.2,
        sw: Math.random() * 6 + 4,
        sh: Math.random() * 3 + 2,
        color: GOLDS[(Math.random() * GOLDS.length) | 0],
        phase: Math.random() * Math.PI * 2,
      })
    }
    kick()
  }

  function step(dt) {
    // rockets
    for (const r of rockets) {
      r.y += r.vy * dt
      r.vy *= 0.985
      r.trail.push({ x: r.x, y: r.y })
      if (r.trail.length > 8) r.trail.shift()
      if (r.y <= r.ty || r.vy > -1.5) { r.done = true; burst(r.x, r.y, r.color) }
    }
    rockets = rockets.filter((r) => !r.done)
    // sparks
    for (const s of sparks) {
      s.x += s.vx * dt
      s.y += s.vy * dt
      s.vx *= 0.97
      s.vy = s.vy * 0.97 + 0.045 * dt
      s.life -= s.decay * dt
    }
    sparks = sparks.filter((s) => s.life > 0)
    // confetti
    for (const c of confetti) {
      c.phase += 0.05 * dt
      c.x += (c.vx + Math.sin(c.phase) * 0.8) * dt
      c.y += c.vy * dt
      c.rot += c.vr * dt
    }
    confetti = confetti.filter((c) => c.y < h + 30)
  }

  function draw() {
    // translucent fill creates glowing trails
    ctx.globalCompositeOperation = 'destination-out'
    ctx.fillStyle = 'rgba(0,0,0,0.22)'
    ctx.fillRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'lighter'
    for (const r of rockets) {
      ctx.beginPath()
      ctx.strokeStyle = r.color
      ctx.lineWidth = 2
      r.trail.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)))
      ctx.stroke()
    }
    for (const s of sparks) {
      ctx.globalAlpha = Math.max(s.life, 0)
      ctx.fillStyle = s.color
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
    for (const c of confetti) {
      ctx.save()
      ctx.translate(c.x, c.y)
      ctx.rotate(c.rot)
      ctx.scale(Math.cos(c.phase), 1) // flutter
      ctx.fillStyle = c.color
      ctx.fillRect(-c.sw / 2, -c.sh / 2, c.sw, c.sh)
      ctx.restore()
    }
  }

  function frame(now) {
    if (!running) return
    const dt = Math.min((now - last) / 16.67, 3)
    last = now
    step(dt)
    draw()
    if (!rockets.length && !sparks.length && !confetti.length) {
      ctx.clearRect(0, 0, w, h)
      running = false
      return
    }
    raf = requestAnimationFrame(frame)
  }

  function kick() {
    if (running) return
    running = true
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }

  // Public: a choreographed show.
  function show({ rocketsCount = 8, withConfetti = true } = {}) {
    if (reduced) {
      // Gentle fallback: a few static-ish bursts, no confetti rain.
      burst(w * 0.3, h * 0.3, COLORS[0]); burst(w * 0.7, h * 0.35, COLORS[2])
      kick()
      return
    }
    const count = small() ? Math.min(rocketsCount, 6) : rocketsCount
    for (let i = 0; i < count; i++) setTimeout(() => launch(), i * 350 + Math.random() * 150)
    if (withConfetti) confettiRain(110)
  }

  function startAuto(interval = 2400) {
    stopAuto()
    if (reduced) return
    autoTimer = window.setInterval(() => launch(), interval)
  }
  function stopAuto() {
    clearInterval(autoTimer)
  }

  function destroy() {
    stopAuto()
    running = false
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
  }

  resize()
  window.addEventListener('resize', resize)

  return { show, launch, burst, confettiRain, startAuto, stopAuto, destroy }
}
