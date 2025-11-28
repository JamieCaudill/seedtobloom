# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Seed to Bloom Nutrition website - a modern React application for holistic nutritional therapy services by Isobel Spence.

## Tech Stack

- **Framework**: React 18 with Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS with custom design system
- **Forms**: React Hook Form + Zod validation
- **Form Submission**: Formspree
- **Booking**: Setmore integration
- **SEO**: React Helmet Async

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Architecture

### Design System
- **Colors**: Cream (#d2d7cc), Brown (#5f4038), Taupe (#616157)
- **Typography**: Cormorant Garamond (headings), Arimo (body)
- **Breakpoints**: Mobile (<640px), Tablet (640-1024px), Desktop (>1024px)

### Component Structure

**Layout Components** (`src/components/layout/`)
- `Layout.jsx` - Main wrapper with scroll restoration, wraps all pages
- `Header.jsx` - Top header with email, tagline, and social links
- `Navigation.jsx` - Sticky navigation with mobile menu
- `Footer.jsx` - Footer with links, contact info, and social media

**Common Components** (`src/components/common/`)
- `Button.jsx` - Reusable button (primary, secondary, outline variants)
- `Hero.jsx` - Page hero sections with title, subtitle, image, CTA
- `ServiceCard.jsx` - Service/package display cards
- `TestimonialCard.jsx` - Client testimonial display

**Form Components** (`src/components/forms/`)
- `ContactForm.jsx` - Contact form with Formspree integration and validation

**Pages** (`src/pages/`)
- All 6 pages: Home, About, Consultations, Courses, PrivateCook, Contact

**Data** (`src/data/`)
- `navigation.js` - Menu links and social links
- `services.js` - Consultation packages and services
- `testimonials.js` - Client testimonials
- `courses.js` - Course information

### Key Features

1. **Responsive Design**: Mobile-first approach with Tailwind breakpoints
2. **Client-side Routing**: React Router with scroll-to-top on navigation
3. **Contact Form**: Formspree integration with validation (requires VITE_FORMSPREE_ENDPOINT env var)
4. **Booking Integration**: Setmore links throughout (update URLs in data files)
5. **SEO Ready**: React Helmet Async for meta tags (needs to be added to pages)

## Configuration

### Environment Variables
Create `.env.local` file:
```
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
```

### Fonts
Download and place web fonts in `public/fonts/`:
- Cormorant Garamond: Regular, Italic, SemiBold, Bold (WOFF2)
- Arimo: Regular, SemiBold, Bold (WOFF2)

See README.md for detailed font setup instructions.

### Images
Place images in `public/images/` organized by page:
- `hero/` - Hero images for each page
- `about/` - Isobel's portraits
- `consultations/`, `courses/`, `private-cook/` - Page-specific images
- `common/` - Shared images

## Deployment

### Netlify
1. Push to GitHub
2. Connect repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variable: `VITE_FORMSPREE_ENDPOINT`

### Vercel
1. Push to GitHub
2. Import project in Vercel
3. Framework preset: Vite
4. Add environment variable: `VITE_FORMSPREE_ENDPOINT`

Configuration files included: `netlify.toml` and `vercel.json`

## Next Steps for Content

1. **Fonts**: Download and add web fonts to `public/fonts/`
2. **Images**: Collect and optimize images from original site
3. **Content**: Update data files with actual content from seedtobloomnutrition.com
4. **Setmore**: Replace placeholder booking URLs with actual Setmore links
5. **Formspree**: Set up Formspree account and add endpoint to .env.local
6. **SEO**: Add React Helmet meta tags to each page component
7. **Testing**: Test all pages, forms, and responsive behavior

## Important Notes

- All Setmore booking URLs currently point to placeholder - update in `src/data/services.js`
- Testimonials in `src/data/testimonials.js` are placeholders - replace with real ones
- Images paths reference files that need to be added to `public/images/`
- Formspree endpoint needs to be configured before contact form works
