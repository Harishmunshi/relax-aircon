'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Elements that fade and rise into view as the visitor scrolls to them.
const REVEAL = [
  '.section .wrap > .eyebrow', '.section .wrap > h2', '.section .wrap > .lead', '.section .wrap > p',
  '.rating-line', '.service', '.photo', '.review', '.work-video', '.steps li', '.trust-strip li',
  '.faq details', '.two-col > div', '.contact-card', '.cta-band .wrap > *', '.footer-grid > div',
  '.price-table', '.tag-list', '.guide-card',
].join(',')

/** Scroll reveals, card spotlight and header state. Content stays fully visible without JavaScript. */
export default function MotionInit() {
  const pathname = usePathname()

  // Reveal-on-scroll, re-scanned after every page change. Two triggers (an observer and a scroll check)
  // so an element can never stay hidden.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let pending: HTMLElement[] = []
    let raf = 0
    let io: IntersectionObserver | undefined

    const show = (el: Element) => {
      el.setAttribute('data-in', '')
      io?.unobserve(el)
    }
    const check = () => {
      raf = 0
      const limit = window.innerHeight * 0.92
      pending = pending.filter(el => {
        if (el.getBoundingClientRect().top < limit) { show(el); return false }
        return true
      })
    }
    const schedule = () => { if (!raf && pending.length) raf = requestAnimationFrame(check) }

    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(entries => {
        for (const e of entries) if (e.isIntersecting) show(e.target)
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    }

    const timers: number[] = []
    timers.push(window.setTimeout(() => {
      const limit = window.innerHeight * 0.92
      const add = (el: HTMLElement, hide: boolean) => {
        if (el.getBoundingClientRect().top < limit) { if (!hide) show(el); return } // already on screen
        if (hide) {
          const idx = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el)
          el.style.setProperty('--rd', `${Math.min(idx, 6) * 70}ms`)
          el.setAttribute('data-reveal', '')
        }
        pending.push(el)
        io?.observe(el)
      }
      document.querySelectorAll<HTMLElement>(REVEAL).forEach(el => {
        if (el.closest('.hero') || el.parentElement?.closest('[data-reveal]')) return
        add(el, true)
      })
      document.querySelectorAll<HTMLElement>('.steps').forEach(el => add(el, false))

      // A page too short to scroll would never trigger the reveals, so show everything.
      timers.push(window.setTimeout(() => {
        if (document.documentElement.scrollHeight <= window.innerHeight + 1) {
          pending.forEach(show)
          pending = []
        }
      }, 400))
    }, 60))

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      timers.forEach(window.clearTimeout)
      cancelAnimationFrame(raf)
      io?.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname])

  // Cursor spotlight on cards, and a compact header once the page is scrolled.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.('.service, .photo, .panel') as HTMLElement | null
      if (!card) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      })
    }
    const onScroll = () => {
      document.querySelector('.site-header')?.toggleAttribute('data-scrolled', window.scrollY > 8)
    }
    onScroll()
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return null
}
