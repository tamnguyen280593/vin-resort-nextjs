import type { Room } from '@/types'

export const rooms: Room[] = [
  {
    id: '1',
    name: 'Deluxe Room',
    description: 'Spacious room with beautiful views, fully equipped with modern amenities for a comfortable stay.',
    price: 100,
    image: '/images/room-deluxe.jpg',
    amenities: ['WiFi', 'TV', 'Minibar', 'Bathroom'],
    capacity: 2,
  },
  {
    id: '2',
    name: 'Suite Room',
    description: 'Premium suite with spacious layout, perfect for families or groups of friends.',
    price: 180,
    image: '/images/room-suite.jpg',
    amenities: ['WiFi', 'TV', 'Minibar', 'Bathroom', 'Living Room', 'Balcony'],
    capacity: 4,
  },
  {
    id: '3',
    name: 'Presidential Suite',
    description: 'The most luxurious presidential suite with premium amenities and butler service.',
    price: 350,
    image: '/images/room-presidential.jpg',
    amenities: ['WiFi', 'TV', 'Minibar', 'Bathroom', 'Living Room', 'Balcony', 'Kitchen', 'Butler Service'],
    capacity: 6,
  },
]

export interface RoomPreview {
  id: number
  image: string
  title: string
  price: number
}

export const roomPreviews: RoomPreview[] = [
  {
    id: 1,
    image: '/images/room-deluxe.jpg',
    title: 'Deluxe Room',
    price: 100,
  },
  {
    id: 2,
    image: '/images/room-suite.jpg',
    title: 'Suite Room',
    price: 180,
  },
  {
    id: 3,
    image: '/images/room-presidential.jpg',
    title: 'Presidential Suite',
    price: 350,
  },
]

