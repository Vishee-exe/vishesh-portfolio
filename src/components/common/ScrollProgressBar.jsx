import { useRef } from 'react'
import useScrollProgress from '../../hooks/useScrollProgress.js'

export default function ScrollProgressBar() {
  const barRef = useRef(null)
  useScrollProgress(barRef)

  return (
    <div
      id="progressBar"
      ref={barRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-full h-2 bg-neo-green z-[60] border-b-2 border-black origin-left pointer-events-none"
      style={{ transform: 'scaleX(0)' }}
    />
  )
}
