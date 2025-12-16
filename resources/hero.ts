export interface HeroSlide {
  image: string
  title: string
  description: string
  primaryButton: {
    text: string
    href: string
  }
  secondaryButton: {
    text: string
    href: string
  }
}

export const heroSlides: HeroSlide[] = [
  {
    image: '/images/hero-1.jpg',
    title: 'Welcome to Vin Resort',
    description: 'Experience a luxury getaway at your perfect vacation destination',
    primaryButton: { text: 'Book Now', href: '/room' },
    secondaryButton: { text: 'Learn More', href: '/about' },
  },
  {
    image: '/images/hero-2.jpg',
    title: 'Luxury Redefined',
    description: 'Indulge in world-class amenities and exceptional service',
    primaryButton: { text: 'Explore Rooms', href: '/room' },
    secondaryButton: { text: 'View Gallery', href: '/gallery' },
  },
  {
    image: '/images/hero-3.jpg',
    title: 'Your Perfect Escape',
    description: 'Discover tranquility and relaxation in our serene environment',
    primaryButton: { text: 'Contact Us', href: '/contact' },
    secondaryButton: { text: 'Book Now', href: '/room' },
  },
]

