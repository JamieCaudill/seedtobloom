# Seed to Bloom Nutrition

A modern React website for Seed to Bloom Nutrition - holistic nutritional therapy services.

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Router v6
- React Hook Form + Zod
- Formspree (contact forms)
- Setmore (booking integration)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Font Setup

The project uses Google Fonts that need to be downloaded and placed in the `public/fonts/` directory:

### Cormorant Garamond
1. Visit [Google Fonts - Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond)
2. Download weights: 400 (Regular, Italic), 600 (SemiBold), 700 (Bold)
3. Convert to WOFF2 format using [transfonter.org](https://transfonter.org/)
4. Place files in `public/fonts/cormorant-garamond/`:
   - `CormorantGaramond-Regular.woff2`
   - `CormorantGaramond-Italic.woff2`
   - `CormorantGaramond-SemiBold.woff2`
   - `CormorantGaramond-Bold.woff2`

### Arimo
1. Visit [Google Fonts - Arimo](https://fonts.google.com/specimen/Arimo)
2. Download weights: 400 (Regular), 600 (SemiBold), 700 (Bold)
3. Convert to WOFF2 format
4. Place files in `public/fonts/arimo/`:
   - `Arimo-Regular.woff2`
   - `Arimo-SemiBold.woff2`
   - `Arimo-Bold.woff2`

## Project Structure

```
seedtobloom/
├── public/
│   ├── fonts/              # Web fonts
│   └── images/             # Images organized by page
├── src/
│   ├── components/
│   │   ├── layout/        # Header, Footer, Navigation, Layout
│   │   ├── common/        # Reusable components
│   │   └── forms/         # Form components
│   ├── pages/             # Page components
│   ├── data/              # Static data (services, testimonials)
│   ├── styles/            # Global styles and fonts
│   └── hooks/             # Custom React hooks
└── ...config files
```

## Development Commands

```bash
npm run dev       # Start dev server (http://localhost:5173)
npm run build     # Build for production
npm run preview   # Preview production build
```

## Design System

### Colors
- Cream: `#d2d7cc`
- Cream Light: `#e8ebe6`
- Brown: `#5f4038`
- Brown Dark: `#4a3029`
- Taupe: `#616157`

### Typography
- Headings: Cormorant Garamond (serif, italic)
- Body: Arimo (sans-serif)

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: 1024px+

## Contact Form Setup (Formspree)

1. Create account at [formspree.io](https://formspree.io/)
2. Create a new form
3. Copy the form endpoint URL
4. Add to `.env.local`:
   ```
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
   ```

## Booking Integration (Setmore)

Booking URLs and embed codes from Setmore will be integrated into consultation pages.

## Deployment

### Netlify
1. Push to GitHub
2. Connect repository to Netlify
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Vercel
1. Push to GitHub
2. Import project in Vercel
3. Framework preset: Vite
4. Build command: `npm run build`
5. Output directory: `dist`

## License

Private - All Rights Reserved
