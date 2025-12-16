export interface NavItem {
  href: string
  label: string
}

export const navItems: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/room', label: 'Rooms' },
  { href: '/contact', label: 'Contact' },
]

