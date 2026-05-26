# MasterService

High-conversion service website for home appliance repair in Russia.

## Tech Stack
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS 3.4
- Prisma 5 + PostgreSQL
- Framer Motion (animations)
- React CountUp (statistics)
- React Hook Form + Zod (forms)

## Features
- Mobile-first responsive design
- Sticky CTA on mobile
- Click-to-call + WhatsApp
- Lead capture forms
- Admin dashboard
- SEO optimized (meta tags, semantic HTML)
- Schema.org ready structure
- Animated sections

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Setup database
# Copy .env.example -> .env and add DATABASE_URL
npx prisma generate
npx prisma db push

# 3. Run dev server
npm run dev
```

## Environment Variables
```
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_PHONE="+7 (999) 999-99-99"
```

## Pages
- `/` - Home (landing)
- `/uslugi` - Services list
- `/otzyvy` - Reviews
- `/faq` - FAQ
- `/admin` - Admin dashboard

## Deploy
Recommended: Vercel (https://vercel.com)
1. Push to GitHub
2. Import to Vercel
3. Add env variables
4. Deploy

## Database
Recommended: Supabase (free PostgreSQL)
```
