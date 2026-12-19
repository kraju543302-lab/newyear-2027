import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { createFireworks } from '../engine/fireworks'
import { sfx } from '../engine/audio'

// Exposes show() / startAuto() / stopAuto() to parents via ref.
const FireworksLayer = forwardRef(function FireworksLayer({ reduced }, ref) {
  const canvasRef = useRef(null)
  const engine = useRef(null)

  useEffect(() => {
    engine.current = createFireworks(canvasRef.current, {
      reduced,
      onSound: (k) => sfx[k]?.(),
    })
    return () => engine.current?.destroy()
  }, [reduced])

  useImperativeHandle(ref, () => ({
    show: (o) => engine.current?.show(o),
    startAuto: (n) => engine.current?.startAuto(n),
    stopAuto: () => engine.current?.stopAuto(),
  }), [])

  return <canvas ref={canvasRef} className="layer fireworks" aria-hidden="true" />
})
export default FireworksLayer
