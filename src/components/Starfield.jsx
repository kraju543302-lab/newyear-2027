import { memo, useEffect, useRef } from 'react'
import { startStarfield } from '../engine/starfield'

function Starfield({ reduced }) {
  const ref = useRef(null)
  useEffect(() => startStarfield(ref.current, { reduced }), [reduced])
  return <canvas ref={ref} className="layer starfield" aria-hidden="true" />
}
export default memo(Starfield)
