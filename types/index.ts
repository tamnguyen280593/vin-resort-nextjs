export interface Room {
  id: string
  name: string
  description: string
  price: number
  image: string
  amenities: string[]
  capacity: number
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: 'resort' | 'room' | 'restaurant' | 'spa'
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

