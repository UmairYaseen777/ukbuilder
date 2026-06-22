import { Eyebrow } from './Project.jsx'

export default function Quality() {
  return (
    <section className="bg-forest texture-dashes py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow label="Our Quality" />
            <h2 className="mt-6 font-display text-3xl font-semibold uppercase leading-tight sm:text-4xl md:text-5xl">
              Design a <span className="text-white/40">cozy</span><br />
              and fresh interior.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70 md:text-base">
              Crafting an inviting haven: unveiling the art of designing a cozy and fresh interior
              for unmatched comfort and serenity.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-block rounded-full bg-terracotta px-7 py-3 text-sm font-semibold text-ink transition hover:brightness-105"
            >
              Get started
            </a>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 rounded-full bg-white/5" />
            <div className="absolute inset-4 overflow-hidden rounded-full sm:inset-6">
              <img
                src="https://images.unsplash.com/photo-1556909114-44e3e70034e2?auto=format&fit=crop&w=900&q=80"
                alt="Cozy modern kitchen and dining interior with warm pendant lighting"
                className="h-full w-full object-cover"
              />
            </div>
            <a
              href="#contact"
              aria-label="Get started"
              className="absolute bottom-2 right-2 flex h-16 w-16 items-center justify-center rounded-full bg-terracotta text-ink shadow-lg transition hover:scale-105 sm:bottom-4 sm:right-4 sm:h-20 sm:w-20"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M5 17 L17 5 M17 5 H7 M17 5 V15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
