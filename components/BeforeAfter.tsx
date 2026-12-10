'use client'
import { useState } from 'react'

/** Drag-to-compare for a photo that holds a "before" half and an "after" half side by side. */
export default function BeforeAfter({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [pos, setPos] = useState(50)
  return (
    <figure className="photo ba">
      <div className="ba-frame" style={{ ['--pos' as string]: `${pos}%` }} role="img" aria-label={alt}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="ba-img ba-before" src={src} alt="" loading="lazy" decoding="async" />
        <div className="ba-after-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ba-img ba-after" src={src} alt="" loading="lazy" decoding="async" />
        </div>
        <span className="ba-tag ba-tag-l">Before</span>
        <span className="ba-tag ba-tag-r">After</span>
        <div className="ba-handle" aria-hidden="true"><span /></div>
        <input type="range" min={0} max={100} value={pos} onChange={e => setPos(Number(e.target.value))} aria-label="Slide to compare before and after" />
      </div>
      <figcaption>{caption}. Drag to compare.</figcaption>
    </figure>
  )
}
