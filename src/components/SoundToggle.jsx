import { useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { setSoundEnabled, sfx } from '../engine/audio'

export default function SoundToggle() {
  const [on, setOn] = useState(false)
  const toggle = () => {
    const next = setSoundEnabled(!on)
    setOn(next)
    if (next) sfx.chime()
  }
  return (
    <button
      type="button"
      className="sound-toggle"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? 'Turn sound off' : 'Turn sound on'}
    >
      {on ? <Volume2 size={18} /> : <VolumeX size={18} />}
      <span>{on ? 'Sound on' : 'Sound off'}</span>
    </button>
  )
}
