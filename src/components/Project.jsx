const SLIDES = [
  {
    img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80',
    alt: 'Modern villa at dusk with pool and timber deck',
  },
  {
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    alt: 'Contemporary home exterior with large glass windows',
  },
  {
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
    alt: 'Minimalist house with pool reflecting the evening sky',
  },
]

import { useState } from 'react'

export default function Project() {
  const [index, setIndex] = useState(0)
  const slide = SLIDES[index]

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)
  const next = () => setIndex((i) => (i + 1) % SLIDES.length)

  return (
    <section className="bg-forest texture-dashes py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Eyebrow label="The Project" />
          <p className="max-w-xs text-right text-sm leading-relaxed text-white/70 md:text-base">
            Together, we can conquer challenges, utilize our strengths, and achieve remarkable
            success in this ambitious home project.
          </p>
        </div>

        <div className="blob-shape relative mt-10 aspect-[16/10] w-full overflow-hidden md:aspect-[16/7]">
          <img src={slide.img} alt={slide.alt} className="h-full w-full object-cover transition-opacity duration-500" />
        </div>

        <div className="mt-8 flex justify-center gap-3">
          <button
            onClick={prev}
            aria-label="Previous project image"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-forest"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M9 2 L4 7 L9 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={next}
            aria-label="Next project image"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-forest"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M5 2 L10 7 L5 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export function Eyebrow({ label, dark = false }) {
  return (
    <div className="flex items-center gap-3">
      <span className="relative flex h-9 w-9 items-center justify-center">
        <svg viewBox="0 0 36 36" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="18" cy="18" r="16" stroke={dark ? '#1D4734' : 'white'} strokeOpacity="0.5" strokeWidth="1" fill="none" />
        </svg>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
          <path d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z" fill={dark ? '#E09B6B' : 'white'} />
        </svg>
      </span>
      <span className={`font-display text-xl font-medium ${dark ? 'text-ink' : 'text-white'}`}>{label}</span>
    </div>
  )
}
