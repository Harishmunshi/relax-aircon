'use client'
import { useEffect, useRef } from 'react'

/** Tilts the hero AC in 3D to follow the cursor. Off on touch screens and with reduced motion. */
export default function AcTilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return
    let raf = 0
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth
        const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight
        el.style.setProperty('--ry', `${(x * 16).toFixed(2)}deg`)
        el.style.setProperty('--rx', `${(-y * 12).toFixed(2)}deg`)
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move) }
  }, [])

  return <div ref={ref} className="ac-tilt">{children}</div>
}
