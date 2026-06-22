import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "Buy", href: "#buy", caret: true },
  { label: "Sell", href: "#sell", caret: true },
  { label: "Rent", href: "#rent", caret: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-forest/95 shadow-md backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 text-white">
          <svg
            width="28"
            height="28"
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

        {/* Desktop pill nav */}
        <nav className="hidden items-center gap-1 rounded-full bg-white/10 p-1.5 backdrop-blur-sm lg:flex">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                i === 0
                  ? "bg-white text-forest"
                  : "text-white/90 hover:bg-white/15 hover:text-white"
              }`}
            >
              {link.label}
              {link.caret && (
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 3.5 L5 6.5 L8 3.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </a>
          ))}
        </nav>

        {/* Desktop auth buttons */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href="#login"
            className="rounded-full px-4 py-2.5 text-sm font-medium text-white/90 hover:text-white"
          >
            Login
          </a>
          <a
            href="#contact"
            className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-105"
          >
            Get started
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white lg:hidden"
        >
          {open ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 2 L16 16 M16 2 L2 16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              width="18"
              height="14"
              viewBox="0 0 18 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M0 1H18M0 7H18M0 13H18"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <div className="mx-4 mb-4 rounded-3xl bg-forest/95 p-4 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-medium text-white/90 hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex gap-2 border-t border-white/10 pt-3">
            <a
              href="#login"
              className="flex-1 rounded-full px-4 py-2.5 text-center text-sm font-medium text-white/90"
            >
              Login
            </a>
            <a
              href="#contact"
              className="flex-1 rounded-full bg-terracotta px-4 py-2.5 text-center text-sm font-semibold text-ink"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
