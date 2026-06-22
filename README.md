# UK Builders — Real Estate Website

A fully responsive React site built with Vite + Tailwind CSS, based on the SK Builders Figma design.

## Color palette

- Forest green `#1D4734`
- Taupe `#D4C4BA`
- Dusty rose `#CAA9A3`
- Slate blue `#849FA8`
- Terracotta `#E09B6B`
- Mist (off-white) `#E4E8E3`

## Fonts

- **Clash Display** (headings) — loaded from Fontshare in `index.html`. Clash Display is a free font but check Fontshare's license for your use case. If you'd rather self-host it, download the font files and add an `@font-face` rule in `src/index.css`, then remove the Fontshare `<link>` in `index.html`.
- **Inter** (body) — loaded from Google Fonts.

## Setup

This project couldn't be built/tested in this sandbox because it has no internet access for `npm install`. Run it locally:

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  components/
    Navbar.jsx          pill nav, mobile menu
    Hero.jsx             headline, rotating badge, image blob + arrow CTA
    Project.jsx          "The Project" carousel section (also exports <Eyebrow>)
    Properties.jsx       featured listings grid
    About.jsx             stats + story
    Quality.jsx           "Our Quality" circular image section
    CombineStrengths.jsx  black CTA band
    Testimonials.jsx      client quotes
    Contact.jsx            contact form
    Footer.jsx              logo, socials, nav links
  App.jsx
  index.css
  main.jsx
```

## Notes / things to personalize for your portfolio

- Images are placeholder Unsplash photos — swap in real listing photos or your own renders.
- Copy (about text, stats, testimonials, property names) is placeholder — edit freely.
- Contact form is front-end only (no backend) — wire it up to Formspree, EmailJS, or your own API for a working submission.
- All sections are responsive from mobile (375px) up through large desktop, using Tailwind's `sm/md/lg/xl` breakpoints.
