const PROPERTIES = [
  {
    name: 'Marina Heights Villa',
    location: 'Clifton, Karachi',
    price: '$680,000',
    beds: 4,
    baths: 3,
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'The Linden Residence',
    location: 'DHA Phase 6, Lahore',
    price: '$425,000',
    beds: 3,
    baths: 2,
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Orchard Park Estate',
    location: 'F-7, Islamabad',
    price: '$890,000',
    beds: 5,
    baths: 4,
    img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80',
  },
]

export default function Properties() {
  return (
    <section id="properties" className="scroll-mt-24 bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-display text-sm font-medium uppercase tracking-wide text-forest/60">
              Featured listings
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold uppercase leading-tight text-ink sm:text-4xl md:text-5xl">
              Properties worth<br className="hidden sm:block" /> a closer look.
            </h2>
          </div>
          <a
            href="#contact"
            className="rounded-full border border-forest/20 px-6 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white"
          >
            View all properties
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROPERTIES.map((p) => (
            <article
              key={p.name}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={`${p.name} in ${p.location}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-ink">{p.name}</h3>
                  <span className="shrink-0 rounded-full bg-terracotta/15 px-3 py-1 text-xs font-semibold text-terracotta">
                    {p.price}
                  </span>
                </div>
                <p className="mt-1 text-sm text-ink/60">{p.location}</p>
                <div className="mt-4 flex items-center gap-4 text-sm text-ink/70">
                  <span>{p.beds} beds</span>
                  <span className="h-1 w-1 rounded-full bg-ink/30" />
                  <span>{p.baths} baths</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
