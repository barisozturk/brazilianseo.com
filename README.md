# Brazilian SEO Agency — brazilianseo.com

Ultra-premium static website for **Brazilian SEO Agency**, built with Astro v5+, React islands, and Tailwind CSS v4. Targets ranking for "Brazilian SEO Agency" and "Brazilian SEO" on Google Brazil and globally.

## Tech Stack

- **Framework:** Astro 7 (static output)
- **UI Islands:** React 19 + Framer Motion
- **Styling:** Tailwind CSS v4
- **Content:** MDX via Astro Content Collections
- **Icons:** Lucide React
- **SEO:** `@astrojs/sitemap`, JSON-LD structured data, hreflang tags

## Getting Started

### Prerequisites

- Node.js 22.12.0 or later
- npm

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

### Production Build

```bash
npm run build
```

Static output is generated in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Astro + React components
│   ├── Header.astro
│   ├── Footer.astro
│   ├── StatsCounter.tsx
│   ├── TestimonialCarousel.tsx
│   ├── ContactForm.tsx
│   ├── CaseStudyTimeline.tsx
│   ├── BrazilMap.tsx
│   ├── ResultsGraph.tsx
│   ├── CookieConsent.tsx
│   └── BrazilianWaveDivider.astro
├── content/
│   ├── blog/            # 12 MDX blog articles
│   └── case-studies/    # 2 MDX case studies
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── index.astro      # Homepage (H1: "Brazilian SEO Agency")
│   ├── contact.astro
│   ├── privacy.astro
│   ├── terms.astro
│   ├── cookies.astro
│   ├── blog/
│   └── case-studies/
└── styles/
    └── global.css
public/
├── logo.svg
├── logo-light.svg
├── favicon.svg
├── robots.txt
└── brands/
```

## Pages

| Page | Route |
|------|-------|
| Homepage | `/` |
| Contact | `/contact/` |
| Case Studies | `/case-studies/` |
| Blog | `/blog/` |
| Privacy Policy | `/privacy/` |
| Terms of Service | `/terms/` |
| Cookie Policy | `/cookies/` |

## Contact Form

The contact form submits to Formspree:

```
https://formspree.io/f/xqenglqv
```

## SEO Features

- Exact H1: **Brazilian SEO Agency**
- Secondary keyword targeting: **Brazilian SEO**
- JSON-LD: Organization, Service, Article, BreadcrumbList
- Sitemap auto-generated at `/sitemap-index.xml`
- `robots.txt` in `/public/`
- hreflang tags: `en`, `pt-BR`, `x-default`
- Geographic meta tags targeting Brazil (São Paulo)

## Design System

| Token | Value |
|-------|-------|
| Brazilian Green | `#009739` |
| Brazilian Yellow | `#FEDB00` |
| Brazilian Blue | `#012169` |
| Cream Background | `#FAF8F5` |
| Text Dark | `#1A1A2E` |
| Accent Red | `#D42A2A` |
| Heading Font | Playfair Display |
| Body Font | Inter |

## License

Proprietary — Brazilian SEO Agency. All rights reserved.
