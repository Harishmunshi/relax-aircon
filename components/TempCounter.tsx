'use client'
import { useEffect, useState } from 'react'

/** The AC display counts down from 32 to 18 degrees when the page loads. */
export default function TempCounter() {
  const [t, setT] = useState(18)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const from = 32, to = 18, dur = 2600
    const start = performance.now()
    let raf = 0
    setT(from)
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur)
      setT(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <div className="ac-temp">{t}°C</div>
}
