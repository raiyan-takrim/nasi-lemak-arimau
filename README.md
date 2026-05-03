# Arimau Nasi Lemak Berlauk

An interactive Malaysian heritage food experience for **Arimau Nasi Lemak Berlauk**. This project turns a restaurant menu into a learning journey by pairing every dish with its story, cultural background, and modern-day relevance.

Built as a student project for **Thinking and Communication Skills**, the site shows how technology can preserve tradition instead of replacing it. Visitors do not just browse food and prices; they explore the history behind familiar Malaysian dishes and share that knowledge with friends and family through direct links and QR codes.

## Project Story

Malaysian food is more than a menu. It is a record of migration, adaptation, family memory, and shared identity. This website was designed for a real Malaysian restaurant to modernize the dining experience while keeping its cultural identity intact.

Each menu item includes:

- a short description of the dish,
- its historical or cultural context,
- recommended add-ons,
- and a dedicated detail page that can be shared instantly.

The result is a menu that doubles as a heritage archive and conversation starter.

## Key Features

- Heritage-first hero section that introduces the project and its purpose.
- Cultural storytelling section explaining why the food matters in the Malaysian context.
- Structured menu categories with responsive food cards.
- Dedicated detail pages for every menu item.
- SEO-friendly metadata, static routes, and structured data for shareable food pages.
- QR code generation for each item so customers can scan and learn instantly.
- Native share support with clipboard fallback for easy link sharing.
- Contact, location, and Google Maps integration for the restaurant.
- Light and dark theme support.

## Why This Project Stands Out

This is not a generic restaurant site. It is a digital storytelling platform built around cultural preservation, user education, and accessible sharing.

For recruiters, the project demonstrates:

- product thinking and user empathy,
- responsive front-end development,
- dynamic routing and metadata handling in Next.js,
- attention to content design and information hierarchy,
- and a clear understanding of how to use technology for social and cultural value.

## Tech Stack

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide Icons](https://lucide.dev/)
- [next-themes](https://github.com/pacocoursey/next-themes)
- [react-qr-code](https://github.com/rosskhanas/react-qr-code)

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project Structure

- `src/app` - App Router pages, metadata, sitemap, and robots configuration.
- `src/components` - Hero, heritage, menu, navigation, sharing, and UI components.
- `src/data` - Menu data and navigation data.
- `public/menu` - Menu images used across cards and detail pages.

## What the Site Does

- The homepage introduces the restaurant and the heritage message.
- The menu page presents categories such as snacks, roti, satay, chops, pasta, and mee/nasi goreng.
- Each menu item opens a dedicated page with image, description, historical context, add-ons, QR download, and share link.
- The footer provides the restaurant address, phone number, social link, and embedded map.

## Design Intent

The visual language aims to feel warm, modern, and distinctly Malaysian. Serif and sans-serif typography are combined with soft spacing, rich imagery, and a calm editorial layout so the food stories feel as important as the dishes themselves.

## Deployment Notes

The app is ready for static and SEO-friendly deployment on platforms such as Vercel. Set `NEXT_PUBLIC_SITE_URL` in production so generated metadata, QR links, sitemap URLs, and social previews point to the correct domain.

## Closing Idea

Arimau Nasi Lemak Berlauk shows that a modern web experience can strengthen cultural identity. Instead of treating food as a transaction, this project turns every order into a small lesson about Malaysian heritage.
