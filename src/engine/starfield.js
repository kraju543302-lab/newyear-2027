// Lightweight ambient starfield + drifting golden dust. Returns a stop() cleanup function.
export function startStarfield(canvas, { reduced = false } = {}) {
  const ctx = canvas.getContext('2d')
  let w = 0, h = 0, raf = 0, running = true
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  let stars = []

  function resize() {
    w = window.innerWidth
    h = window.innerHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = w + 'px'
    canvas.style.height = h + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const count = Math.min(140, Math.floor((w * h) / 9000))
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.3 + 0.2,
      tw: Math.random() * Math.PI * 2,
      sp: Math.random() * 0.02 + 0.005,
      vy: -(Math.random() * 0.12 + 0.02),
      gold: Math.random() < 0.3,
    }))
  }

  function frame() {
    if (!running) return
    ctx.clearRect(0, 0, w, h)
    for (const s of stars) {
      s.tw += s.sp
      if (!reduced) {
        s.y += s.vy
        if (s.y < -4) { s.y = h + 4; s.x = Math.random() * w }
      }
      const a = 0.35 + Math.sin(s.tw) * 0.35
      ctx.beginPath()
      ctx.fillStyle = s.gold ? `rgba(255,214,130,${a})` : `rgba(190,205,255,${a})`
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
      ctx.fill()
    }
    raf = requestAnimationFrame(frame)
  }

  const onVis = () => {
    if (document.hidden) { running = false; cancelAnimationFrame(raf) }
    else if (!running) { running = true; raf = requestAnimationFrame(frame) }
  }

  resize()
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', onVis)
  raf = requestAnimationFrame(frame)

  return () => {
    running = false
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    document.removeEventListener('visibilitychange', onVis)
  }
}
