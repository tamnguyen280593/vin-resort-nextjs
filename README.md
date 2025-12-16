# Vin Resort - Next.js Website

![Full Screen Preview](./full-screen.png)

A luxury resort website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- ⚡️ Next.js 14 with App Router
- 🔷 Full TypeScript support
- 🎨 Tailwind CSS for responsive design
- 🚀 Performance optimized
- 📱 Fully responsive
- 🧩 Clear component structure
- 🔧 Environment configuration

## Installation

```bash
npm install
# or
yarn install
```

## Development

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the result.

## Build for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## Project Structure

```
├── app/              # App Router pages
├── components/       # Reusable components
│   ├── ui/          # UI components
│   ├── layout/      # Layout components
│   └── sections/    # Page sections
├── config/          # Configuration files
│   └── env.ts       # Environment variables wrapper
├── resources/       # Data resources (fake data)
│   ├── hero.ts      # Hero slides data
│   ├── features.ts # Features/Amenities data
│   ├── rooms.ts     # Rooms data
│   ├── gallery.ts   # Gallery images data
│   ├── testimonials.ts # Testimonials data
│   ├── team.ts      # Team members data
│   ├── navigation.ts # Navigation items
│   ├── amenities.ts # Amenity icons mapping
│   └── values.ts    # Core values data
├── public/          # Static assets
│   └── images/      # Local images
└── types/           # TypeScript types
```

## Environment Variables

Next.js automatically loads environment variables from `.env.local` file.

### Setup

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Edit `.env.local` with your values

3. **IMPORTANT**: Restart the dev server after modifying `.env.local`

### Usage

All environment variables are accessed through `config/env.ts`:

```typescript
import { env } from '@/config/env'

// Access app name
const appName = env.appName

// Access API URL
const apiUrl = env.apiUrl

// Access social media links
const facebookUrl = env.social.facebook

// Access contact information
const phone = env.contact.phone
```

### Important Notes

- Variables with `NEXT_PUBLIC_` prefix are exposed to the browser
- Variables without prefix are server-only
- You MUST restart the dev server after changing `.env.local`
- File `.env.local` is gitignored and should not be committed

## Data Management

### Current Status: Using Fake Data

**⚠️ Note**: This project is currently using **fake/mock data** because the backend API is not yet available. All data is stored in the `resources/` folder as TypeScript files.

### Data Sources

All fake data is organized in the `resources/` directory:
- `resources/hero.ts` - Hero slider slides
- `resources/features.ts` - Features/Amenities list
- `resources/rooms.ts` - Room listings and previews
- `resources/gallery.ts` - Gallery images
- `resources/testimonials.ts` - Customer testimonials
- `resources/team.ts` - Team members
- `resources/navigation.ts` - Navigation menu items
- `resources/amenities.ts` - Amenity icons mapping
- `resources/values.ts` - Core values

### Future API Integration

When the backend API is ready, you can:
1. Replace data imports from `resources/` with API calls
2. Use `env.apiUrl` for API endpoints
3. Implement data fetching with Next.js Server Components or API routes
4. Keep `resources/` folder for fallback/default data if needed
