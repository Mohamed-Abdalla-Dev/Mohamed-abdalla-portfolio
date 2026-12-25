# Mohamed.Dev — Next.js 16 & TypeScript Portfolio

A bilingual (`EN` / `AR` with full RTL support) full-stack developer portfolio built with **Next.js 16 App Router**, **TypeScript**, **Tailwind CSS v4**, **next-intl**, **Framer Motion**, and **Zod**.

## Highlights

- **Next.js 16 App Router + TypeScript** with Server Components, static generation (`generateStaticParams`), and `next/image` (AVIF/WebP optimization)
- **Full Bilingual i18n (`next-intl`)** with localized `/en` and `/ar` routes, native SSR `dir="rtl"` / `dir="ltr"`, and SEO `hreflang` alternates
- **Deep Project Case Studies (`/projects/[slug]`)** detailing problem, solution, architecture, capabilities, and engineering challenges
- **Filterable & Searchable Projects Gallery (`/projects`)**
- **Validated Contact Form** with Zod schema validation, honeypot spam protection, EmailJS delivery, inline status feedback, and one-click email copy
- **Built-in SEO**: Dynamic Open Graph image (`opengraph-image.tsx`), `sitemap.ts`, `robots.ts`, and `Person` JSON-LD structured data

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Configure environment variables in `.env.local` (see `.env.example`):
   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   ```

3. Start the development server:
   ```bash
   pnpm dev
   ```

4. Production build & lint:
   ```bash
   pnpm lint
   pnpm build
   ```
