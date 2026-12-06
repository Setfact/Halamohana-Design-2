'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { NEW_ASSETS } from '@/lib/home-v1-data'

const TOP_WORD = ['H', 'a', 'l', 'l', 'a']
const BOTTOM_WORD = ['M', 'o', 'h', 'a', 'n', 'a']

export function Preloader() {
  const [done, setDone] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true)
      return
    }

    const root = rootRef.current
    if (!root) return

    const syncViewportSize = () => {
      root.style.setProperty('--hm-pre-w', `${root.clientWidth}px`)
      root.style.setProperty('--hm-pre-h', `${root.clientHeight}px`)
    }
    syncViewportSize()
    window.addEventListener('resize', syncViewportSize)

    const ctx = gsap.context(() => {
      const win = root.querySelector('.hm-preloader-window')
      const img = root.querySelector('.hm-preloader-image')
      const masks = root.querySelectorAll('.hm-preloader-char-mask')
      const chars = root.querySelectorAll('.hm-preloader-char')

      gsap.set(win, { width: '0%', height: '0%' })
      gsap.set(img, { scale: 1.32 })
      gsap.set(masks, { xPercent: -100 })
      gsap.set(chars, { xPercent: 100, opacity: 0 })

      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      })

      tl.to(masks, { xPercent: 0, duration: 0.65, stagger: 0.035, ease: 'power3.out' }, 0.05)
        .to(chars, { xPercent: 0, opacity: 1, duration: 0.65, stagger: 0.035, ease: 'power3.out' }, 0.05)
        .to(win, { width: '36%', height: '42%', duration: 0.62, ease: 'power3.inOut' }, 0.42)
        .to(img, { scale: 1.14, duration: 0.62, ease: 'power3.inOut' }, 0.42)
        .to(chars, { yPercent: -115, opacity: 0, duration: 0.42, stagger: 0.02, ease: 'power3.in' }, 1.05)
        .to(win, { width: '100%', height: '100%', duration: 0.68, ease: 'power4.inOut' }, 1.1)
        .to(img, { scale: 1, duration: 0.68, ease: 'power4.inOut' }, 1.1)
        .to(root, { autoAlpha: 0, duration: 0.34, ease: 'power2.out' }, 1.78)
    }, root)

    return () => {
      window.removeEventListener('resize', syncViewportSize)
      ctx.revert()
    }
  }, [])

  if (done) return null

  return (
    <div ref={rootRef} data-lenis-prevent="" aria-hidden="true" className="hm-preloader">
      <div className="hm-preloader-window">
        <div className="hm-preloader-media">
          <img
            src={NEW_ASSETS.mallFacade}
            loading="eager"
            width={1920}
            height={1280}
            alt=""
            className="hm-preloader-image"
          />
          <div className="hm-preloader-overlay" />
        </div>
      </div>

      <div className="hm-preloader-word is-top">
        {TOP_WORD.map((char, idx) => (
          <div key={idx} className="hm-preloader-char-mask">
            <div className="hm-preloader-char">{char}</div>
          </div>
        ))}
      </div>

      <div className="hm-preloader-word is-bottom">
        {BOTTOM_WORD.map((char, idx) => (
          <div key={idx} className="hm-preloader-char-mask">
            <div className="hm-preloader-char">{char}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
