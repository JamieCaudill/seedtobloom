import { Instagram, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { socialLinks } from '../../data/navigation'

function Header() {
  return (
    <header className="bg-cream-light py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          {/* Email and Social in top right */}
          <div className="absolute top-4 right-4 sm:right-8 flex items-center space-x-4">
            <a
              href={`mailto:${socialLinks.email}`}
              className="text-sm text-taupe hover:text-brown transition-colors hidden sm:inline"
            >
              {socialLinks.email}
            </a>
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

          {/* Main Branding */}
          <Link to="/" className="text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-normal italic text-brown mb-2">
              Isobel Spence
            </h1>
            <div className="w-full max-w-md mx-auto border-t border-brown my-4"></div>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
