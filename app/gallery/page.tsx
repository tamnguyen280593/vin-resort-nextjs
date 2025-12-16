import { Metadata } from 'next'
import GalleryClient from './GalleryClient'
import { galleryImages } from '@/resources/gallery'

export const metadata: Metadata = {
  title: 'Gallery - Vin Resort',
  description: 'Discover the beauty of Vin Resort through our photo collection',
}

export default function GalleryPage() {
  return <GalleryClient images={galleryImages} />
}

