export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-24 flex-col overflow-hidden bg-forest texture-dashes text-white"
    >
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-16 pt-28 md:px-10 md:pb-20 md:pt-32">
        <div className="grid grid-cols-1 justify-items-center items-center items-end gap-10 lg:grid-cols-2">
          {/* Left: headline + copy + rotating badge */}
          <div>
            <h1 className="font-display text-[2.6rem] font-semibold uppercase leading-[1.05] tracking-tight sm:text-6xl md:text-[4.2rem] lg:text-[3.6rem] xl:text-[4rem]">
              Experience the
              <br />
              epitome of h<span className="text-white/40">o</span>
              <span className="text-white/40">me</span>
              <br />
              comfort.
            </h1>

            <p className="mt-6 mb-6 max-w-sm text-sm leading-relaxed text-white/70 md:text-base">
              Our international brand specializes in property appraisal, sales,
              purchases, and investments. Trust us to deliver exceptional
              service and help you find your perfect real estate opportunity.
            </p>
            <a
              href="#contact"
              className="rounded-full bg-terracotta px-6 py-3 text-center text-md font-semibold text-ink"
            >
              Contact Us
            </a>
            <div className="mt-10 hidden sm:block">
              <RotatingBadge />
            </div>
          </div>

          {/* Right: image blob + arrow badge */}
          <div className="relative">
            <div className="blob-shape relative aspect-[4/3] w-full overflow-hidden md:aspect-[16/11]">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
                alt="Outdoor poolside lounge with pergola, part of an UK Builders listing"
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
            <a
              href="#properties"
              aria-label="View properties"
              className="absolute -left-4 top-1/2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full bg-terracotta text-ink shadow-lg transition hover:scale-105 sm:h-20 sm:w-20"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 17 L17 5 M17 5 H7 M17 5 V15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-12 sm:hidden">
          <RotatingBadge />
        </div>
      </div>
    </section>
  );
}

function RotatingBadge() {
  return (
    <div className="relative flex h-28 w-28 items-center justify-center">
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full animate-spin-slow"
        aria-hidden="true"
      >
        <defs>
          <path
            id="badge-circle"
            d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
          />
        </defs>
        <text fill="rgba(255,255,255,0.6)" fontSize="7.2" letterSpacing="2">
          <textPath href="#badge-circle">
            THE BEST PROPERTY PLATFORM • THE BEST PROPERTY PLATFORM •
          </textPath>
        </text>
      </svg>
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z"
          fill="white"
          fillOpacity="0.8"
        />
      </svg>
    </div>
  );
}
