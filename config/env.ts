/**
 * Environment Configuration
 * 
 * Next.js automatically loads environment variables from:
 * 1. .env.local (highest priority, not committed to git)
 * 2. .env.development / .env.production (based on NODE_ENV)
 * 3. .env (lowest priority)
 * 
 * IMPORTANT: 
 * - Variables with NEXT_PUBLIC_ prefix are exposed to the browser
 * - Variables without prefix are server-only
 * - You MUST restart the dev server after changing .env.local
 */

export const env = {
  // App Info
  appName: process.env.NEXT_PUBLIC_APP_NAME || 'Vin Resort',
  appDescription: process.env.NEXT_PUBLIC_APP_DESCRIPTION || 'Experience luxury and tranquility at Vin Resort, where world-class amenities meet breathtaking views. Your perfect escape awaits.',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',

  // API
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  // Server-side only (no NEXT_PUBLIC_ prefix)
  serverApiUrl: process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',

  // Social Media
  social: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://facebook.com/vinresort',
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com/vinresort',
    twitter: process.env.NEXT_PUBLIC_TWITTER_URL || 'https://twitter.com/vinresort',
  },

  // Contact
  contact: {
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+84 123 456 789',
    phoneAlt: process.env.NEXT_PUBLIC_CONTACT_PHONE_ALT || '+84 987 654 321',
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@vinresort.com',
    emailBooking: process.env.NEXT_PUBLIC_CONTACT_EMAIL_BOOKING || 'booking@vinresort.com',
    address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || '123 Resort Avenue, District 1, Ho Chi Minh City, Vietnam',
    mapEmbedUrl: process.env.NEXT_PUBLIC_CONTACT_MAP_EMBED_URL || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.1234567890!2d106.6297!3d10.8231!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ5JzIzLjIiTiAxMDbCsDM3JzQ2LjkiRQ!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus',
  },
} as const

