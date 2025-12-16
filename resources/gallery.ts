export type GalleryCategory = 'resort' | 'room' | 'restaurant' | 'spa'

export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: GalleryCategory
}

export const galleryImages: GalleryImage[] = [
  { id: '1', src: '/images/gallery-resort-exterior.jpg', alt: 'Resort exterior', category: 'resort' },
  { id: '2', src: '/images/gallery-lobby.jpg', alt: 'Lobby', category: 'resort' },
  { id: '3', src: '/images/room-deluxe.jpg', alt: 'Deluxe room', category: 'room' },
  { id: '4', src: '/images/room-presidential.jpg', alt: 'Suite room', category: 'room' },
  { id: '5', src: '/images/gallery-restaurant.jpg', alt: 'Restaurant', category: 'restaurant' },
  { id: '6', src: '/images/gallery-spa.jpg', alt: 'Spa area', category: 'spa' },
  { id: '7', src: '/images/hero-3.jpg', alt: 'Pool area', category: 'resort' },
  { id: '8', src: '/images/gallery-beach.jpg', alt: 'Beach view', category: 'resort' },
  { id: '9', src: '/images/gallery-dining.jpg', alt: 'Dining area', category: 'restaurant' },
  { id: '10', src: '/images/gallery-spa-treatment.jpg', alt: 'Spa treatment', category: 'spa' },
  { id: '11', src: '/images/room-suite.jpg', alt: 'Luxury suite', category: 'room' },
  { id: '12', src: '/images/gallery-garden.jpg', alt: 'Resort garden', category: 'resort' },
]

