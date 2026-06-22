const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Properties", href: "#properties" },
  { label: "Blog", href: "#blog" },
  { label: "Pricing", href: "#pricing" },
];

const SOCIALS = [
  {
    label: "Facebook",
    href: "#",
    path: "M14 9h2V6h-2c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2.2l.8-3H14V9z",
  },
  {
    label: "Twitter",
    href: "#",
    path: "M20 5.9c-.6.3-1.3.5-2 .6.7-.4 1.3-1.1 1.6-2-.7.4-1.5.7-2.3.9-.7-.7-1.6-1.1-2.6-1.1-2 0-3.6 1.6-3.6 3.6 0 .3 0 .5.1.8C8.9 8.5 6.7 7.3 5 5.5c-.3.5-.5 1.1-.5 1.7 0 1.2.6 2.3 1.6 2.9-.6 0-1.1-.2-1.6-.4 0 1.7 1.2 3.2 2.8 3.5-.3.1-.6.1-1 .1-.2 0-.5 0-.7-.1.5 1.4 1.8 2.5 3.4 2.5-1.3 1-2.9 1.6-4.6 1.6-.3 0-.6 0-.9-.1C5 18.5 6.9 19 9 19c7.2 0 11.1-6 11.1-11.2v-.5c.7-.5 1.4-1.2 1.9-2z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8zm0 5.6a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4zM16.9 8.4a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0zM20 7.8c-.1-1-.3-1.7-.6-2.3a3.6 3.6 0 0 0-2.1-2.1c-.6-.3-1.3-.5-2.3-.6C13.9 2.7 13.6 2.7 12 2.7s-1.9 0-3 .1c-1 .1-1.7.3-2.3.6a3.6 3.6 0 0 0-2.1 2.1c-.3.6-.5 1.3-.6 2.3C3.9 9.1 3.9 9.4 3.9 12s0 1.9.1 3c.1 1 .3 1.7.6 2.3a3.6 3.6 0 0 0 2.1 2.1c.6.3 1.3.5 2.3.6 1.1.1 1.4.1 3 .1s1.9 0 3-.1c1-.1 1.7-.3 2.3-.6a3.6 3.6 0 0 0 2.1-2.1c.3-.6.5-1.3.6-2.3.1-1.1.1-1.4.1-3s0-1.9-.1-3zm-1.4 8.7c-.1.6-.3 1-.5 1.4-.3.6-.6.9-1.2 1.2-.4.2-.8.4-1.4.5-1 .1-1.3.1-3.5.1s-2.5 0-3.5-.1c-.6-.1-1-.3-1.4-.5-.6-.3-.9-.6-1.2-1.2-.2-.4-.4-.8-.5-1.4-.1-1-.1-1.3-.1-3.5s0-2.5.1-3.5c.1-.6.3-1 .5-1.4.3-.6.6-.9 1.2-1.2.4-.2.8-.4 1.4-.5 1-.1 1.3-.1 3.5-.1s2.5 0 3.5.1c.6.1 1 .3 1.4.5.6.3.9.6 1.2 1.2.2.4.4.8.5 1.4.1 1 .1 1.3.1 3.5s0 2.5-.1 3.5z",
  },
  {
    label: "LinkedIn",
    href: "#",
    path: "M6.9 8.4H4V19h2.9V8.4zm-1.5-4.7A1.7 1.7 0 1 0 5.4 7.1a1.7 1.7 0 0 0 0-3.4zM20 19h-2.9v-5.3c0-1.3-.5-2.2-1.6-2.2-.9 0-1.4.6-1.6 1.2-.1.2-.1.5-.1.8V19H11s0-9.9 0-10.6h2.9v1.5c.4-.6 1.1-1.5 2.7-1.5 2 0 3.4 1.3 3.4 4V19z",
  },
];

export default function Footer() {
  return (
    <footer className="bg-forest pb-8 pt-16 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col items-center text-center">
          <a href="#home" className="flex items-center gap-2">
            <svg
              width="22"
              height="22"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 3 L25 13 H21 V24 H16 V17 H12 V24 H7 V13 H3 Z"
                fill="currentColor"
              />
            </svg>
            <span className="font-display text-sm font-semibold tracking-wide">
              UK BUILDERS
            </span>
          </a>

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            We take great pride in ensuring the satisfaction of our customers,
            from the first viewing to the day they get the keys.
          </p>

          <div className="mt-6 flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-forest"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/80">
            {LINKS.map((l, i) => (
              <span key={l.label} className="flex items-center gap-6">
                <a href={l.href} className="hover:text-white">
                  {l.label.toUpperCase()}
                </a>
                {i < LINKS.length - 1 && (
                  <span className="hidden h-3 w-px bg-white/20 sm:block" />
                )}
              </span>
            ))}
          </nav>
        </div>

        <p className="mt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} UK Builders. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
