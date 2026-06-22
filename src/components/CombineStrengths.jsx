export default function CombineStrengths() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-5xl px-6 text-center md:px-10">
        <h2 className="font-display text-3xl font-semibold uppercase leading-tight sm:text-5xl md:text-6xl">
          Let's combine our<br />
          <span className="text-white/40">strengths</span>
        </h2>

        <div className="relative mx-auto mt-10 aspect-[4/3] w-full max-w-xs">
          <div className="blob-shape h-full w-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=900&q=80"
              alt="Stone-clad house with pool under a dramatic sky"
              className="h-full w-full object-cover"
            />
          </div>
          <a
            href="#contact"
            aria-label="Get started"
            className="absolute -right-4 top-1/2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full bg-terracotta text-ink shadow-lg transition hover:scale-105 sm:h-20 sm:w-20"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M5 17 L17 5 M17 5 H7 M17 5 V15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
