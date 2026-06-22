import { Eyebrow } from "./Project.jsx";

const TESTIMONIALS = [
  {
    quote:
      "UK Builders found us a home in three weeks after two other agencies told us it would take months. They listened to what actually mattered to us.",
    name: "Ayesha Raza",
    role: "Homeowner, Lahore",
  },
  {
    quote:
      "As an investor, I need numbers I can trust. Their appraisals have been accurate every single time, and that reliability is rare in this market.",
    name: "Bilal Farooq",
    role: "Property Investor",
  },
  {
    quote:
      "Selling a family home is emotional. The team handled the process with patience and got us a price well above what we expected.",
    name: "Hina Sheikh",
    role: "Seller, Islamabad",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-forest texture-dashes py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Eyebrow label="What Clients Say" />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-3xl bg-white/5 p-7 backdrop-blur-sm"
            >
              <blockquote className="text-sm leading-relaxed text-white/85 md:text-base">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p className="font-display text-base font-semibold">{t.name}</p>
                <p className="text-sm text-white/60">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
