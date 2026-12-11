
# Alexandru Grama — Author Website

An interactive literary website designed and developed for Romanian author Alexandru Grama and his book *Curva de pe Biruinței*.

The project combines editorial design, interactive storytelling and modern frontend architecture to create a digital experience that reflects the author's literary identity.

## Project Status

Currently in active development.

## Tech Stack

- React
- TypeScript
- Vite
- GSAP & ScrollTrigger
- CSS3
- Vercel Serverless Functions
- Git & GitHub

## Features

- Interactive 3D book with animated opening
- Scroll-driven horizontal literary fragments
- Responsive navigation
- Book presentation and synopsis
- Expandable literary journal
- Type-safe article data
- Book ordering form
- Back-to-top navigation
- Reduced-motion support for the fragments section

## Design Approach

The visual identity is inspired by literary publications and traditional print design.

The interface combines warm paper tones, deep burgundy accents, expressive serif typography and minimalist editorial layouts.

Typography:
- Cormorant Garamond — literary and editorial content
- Inter — navigation and interface elements

## Project Architecture

```text
src/
├── components/
├── sections/
├── data/
├── styles/
├── App.tsx
└── main.tsx

api/
└── order.js

public/
```

The application follows a component-based architecture with a separation between content, presentation and interaction logic.

Reusable design tokens provide visual consistency across sections, while TypeScript interfaces define structured journal content.

## Animation Strategy

GSAP is used to create interactive and scroll-driven experiences.

The literary fragments section uses ScrollTrigger with responsive animation conditions and a vertical layout fallback for smaller screens and reduced-motion preferences.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/emiliagrama/alexandru-grama-book-site.git
cd alexandru-grama-book-site
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Deployment

The project uses Vercel for hosting and serverless functionality.

Server-side credentials must be configured through environment variables and must not be committed to the repository.

## Developer

**Emilia Grama — Web Developer**

- Portfolio: https://emiliagrama.com
- GitHub: https://github.com/emiliagrama

## Copyright

Literary texts, book excerpts and book artwork remain the property of their respective rights holders.

Public access to this repository does not grant permission to reproduce or redistribute copyrighted literary content.
