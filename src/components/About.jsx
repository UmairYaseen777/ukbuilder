import { Eyebrow } from "./Project.jsx";

const STATS = [
  { value: "12+", label: "Years in real estate" },
  { value: "480+", label: "Properties delivered" },
  { value: "96%", label: "Client satisfaction" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-blob">
              <img
                src="https://images.unsplash.com/photo-1599423300746-b62533397364?auto=format&fit=crop&w=1100&q=80"
                alt="UK Builders team reviewing a property blueprint together"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <Eyebrow label="About Us" dark />
            <h2 className="mt-6 font-display text-3xl font-semibold uppercase leading-tight text-ink sm:text-4xl md:text-5xl">
              Built on trust,
              <br />
              <span className="text-forest/40">backed by results.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/70 md:text-base">
              UK Builders started as a small appraisal practice and grew into a
              full-service real estate partner. Every appraisal, sale, and
              investment we handle is guided by the same idea: a home should fit
              the life you actually want to live.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-8">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-ink/60 sm:text-sm">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
