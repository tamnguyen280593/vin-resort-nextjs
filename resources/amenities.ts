import { FiUsers, FiWifi, FiCoffee, FiDroplet, FiTv, FiWind } from 'react-icons/fi'
import { ComponentType } from 'react'

export const amenityIcons: Record<string, ComponentType<{ className?: string }>> = {
  WiFi: FiWifi,
  TV: FiTv,
  Minibar: FiCoffee,
  Bathroom: FiDroplet,
  'Living Room': FiUsers,
  Balcony: FiWind,
  Kitchen: FiCoffee,
  'Butler Service': FiUsers,
}

