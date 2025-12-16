import { IconType } from 'react-icons'
import { FiWifi, FiCoffee, FiNavigation, FiUmbrella, FiShield, FiHeart } from 'react-icons/fi'

export interface Feature {
  icon: IconType
  title: string
  description: string
}

export const features: Feature[] = [
  {
    icon: FiWifi,
    title: 'Free WiFi',
    description: 'High-speed internet connection throughout the entire resort',
  },
  {
    icon: FiCoffee,
    title: 'Fine Dining',
    description: 'Enjoy diverse cuisine from world-class chefs',
  },
  {
    icon: FiNavigation,
    title: 'Free Parking',
    description: 'Spacious and secure parking facilities for guests',
  },
  {
    icon: FiUmbrella,
    title: 'Outdoor Pool',
    description: 'Relax at our infinity pool with stunning views',
  },
  {
    icon: FiShield,
    title: '24/7 Security',
    description: 'Modern security system ensuring absolute safety',
  },
  {
    icon: FiHeart,
    title: 'Spa Services',
    description: 'Relax with premium spa treatments and therapies',
  },
]

