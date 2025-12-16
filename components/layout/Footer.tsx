import Link from 'next/link'
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import { env } from '@/config/env'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">{env.appName}</h3>
            <p className="text-sm leading-relaxed">
              {env.appDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-primary-400 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-primary-400 transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/room" className="hover:text-primary-400 transition-colors">
                  Rooms
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Information</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <FiMapPin className="flex-shrink-0" />
                <span>{env.contact.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <FiPhone className="flex-shrink-0" />
                <a href={`tel:${env.contact.phone.replace(/\s/g, '')}`} className="hover:text-primary-400 transition-colors">
                  {env.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FiMail className="flex-shrink-0" />
                <a href={`mailto:${env.contact.email}`} className="hover:text-primary-400 transition-colors">
                  {env.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-white font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a
                href={env.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-primary-600 transition-colors"
                aria-label="Facebook"
              >
                <FiFacebook />
              </a>
              <a
                href={env.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-primary-600 transition-colors"
                aria-label="Instagram"
              >
                <FiInstagram />
              </a>
              <a
                href={env.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-primary-600 transition-colors"
                aria-label="Twitter"
              >
                <FiTwitter />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; 2023 {env.appName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

