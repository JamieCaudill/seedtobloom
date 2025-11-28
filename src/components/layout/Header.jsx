import { Instagram, Mail } from 'lucide-react'
import { socialLinks } from '../../data/navigation'

function Header() {
  return (
    <header className="bg-cream py-3 border-b border-cream-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          {/* Contact Info */}
          <div className="flex items-center space-x-4">
            <a
              href={`mailto:${socialLinks.email}`}
              className="flex items-center space-x-2 text-sm text-taupe hover:text-brown transition-colors"
            >
              <Mail size={16} />
              <span className="hidden sm:inline">{socialLinks.email}</span>
            </a>
          </div>

          {/* Tagline */}
          <p className="text-sm italic font-heading text-brown text-center">
            ~weaving together food, herbs and lifestyle~
          </p>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-taupe hover:text-brown transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
