# Film & Digital Editor Portfolio

A cinematic dark-luxury portfolio built with **Next.js App Router**, **Tailwind CSS**, and **shadcn/ui**-style accessible primitives (`@radix-ui/react-dialog`, `@radix-ui/react-label`, `@radix-ui/react-separator`, `@radix-ui/react-slot`).

## Architecture & Content Management

All portfolio copy, projects, credits, collaborators, showreel metadata, and links live in a single typed module so you can update content without touching layout components:

- **Portfolio Data**: [`src/data/portfolio.ts`](./src/data/portfolio.ts)
- **Visual Assets**: `public/images/` (16:9 widescreen stills + 3:4 suite portrait)
- **Showreel Media**: `public/media/showreel-preview.mp4` + `public/media/showreel-captions.vtt`
- **GitHub Pages CI/CD**: [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) (automatically exports and publishes on every push to `main`)
- **Contact Form**: [`src/components/contact-form.tsx`](./src/components/contact-form.tsx) (works out of the box with pre-filled `mailto:` fallback, or set `NEXT_PUBLIC_INQUIRY_ENDPOINT` to a Formspree/Web3Forms URL for direct form delivery)

> **Sample Content Notice:** All projects, collaborator slots, and credit rows ship as clearly marked sample entries. No real-world clients, awards, or testimonials have been fabricated. Replace values in `src/data/portfolio.ts` before publishing.

## Design System

- **Five-Color Palette**:
  - Obsidian background: `#09090B`
  - Charcoal layered surface: `#131317`
  - Ivory primary text: `#F4F1EA`
  - Stone muted secondary text: `#9A968E`
  - Warm amber-gold accent: `#C8A258`
- **Two Font Families**:
  - Editorial Serif: `Newsreader` (headlines, project titles, quotes)
  - Modern Sans-Serif: `Inter` (body copy, metadata, controls)

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification Commands

```bash
npm run typecheck
npm run build
npm run start
```
