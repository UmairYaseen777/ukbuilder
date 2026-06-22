import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <span className="font-display text-sm font-medium uppercase tracking-wide text-forest/60">
              Get in touch
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold uppercase leading-tight text-ink sm:text-4xl md:text-5xl">
              Let's find your
              <br />
              next home.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/70 md:text-base">
              Tell us what you're looking for and a member of our team will
              reach out within one business day.
            </p>

            <div className="mt-8 space-y-3 text-sm text-ink/70">
              <p>hello@ukbuilders.com</p>
              <p>+92 300 1234567</p>
              <p>Blue Area, Islamabad, Pakistan</p>
            </div>
          </div>

          <div className="rounded-blob bg-white p-8 shadow-sm sm:p-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="font-display text-xl font-semibold text-forest">
                  Message sent
                </p>
                <p className="mt-2 text-sm text-ink/60">
                  We'll be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Full name" type="text" name="name" required />
                  <Field label="Email" type="email" name="email" required />
                </div>
                <Field label="Phone" type="tel" name="phone" />
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-ink/80"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full rounded-2xl border border-ink/10 bg-mist/40 px-4 py-3 text-sm text-ink outline-none transition focus:border-forest"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, type, name, required }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-medium text-ink/80"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-2xl border border-ink/10 bg-mist/40 px-4 py-3 text-sm text-ink outline-none transition focus:border-forest"
      />
    </div>
  );
}
