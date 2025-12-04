import { Instagram } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { navigationLinks, socialLinks } from '../../data/navigation'
import clsx from 'clsx'

function Header() {
  const location = useLocation()
  const isActive = (path) => location.pathname === path

  return (
    <header className="bg-cream-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Navigation Bar */}
        <div className="flex justify-between items-center py-4">
          {/* Email - left side */}
          <a
            href={`mailto:${socialLinks.email}`}
            className="text-sm text-taupe hover:text-brown transition-colors hidden sm:inline"
          >
            {socialLinks.email}
          </a>

          {/* Tagline - center on larger screens */}
          <p className="hidden lg:block text-sm italic font-heading text-taupe">
            ~weaving together food, herbs and lifestyle~
          </p>

          {/* Navigation and Instagram - right side */}
          <div className="flex items-center space-x-6">
            <nav className="hidden md:flex items-center space-x-6">
              {navigationLinks.filter(link => !link.hidden).map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={clsx(
                    'font-body text-sm font-normal transition-colors',
                    isActive(link.path)
                      ? 'text-brown'
                      : 'text-taupe hover:text-brown'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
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

        {/* Main Branding - Centered */}
        <div className="flex flex-col items-center py-8 md:py-12">
          <Link to="/home" className="text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-normal italic text-brown mb-2">
              Isobel Spence
            </h1>
            <div className="w-full max-w-md mx-auto border-t border-brown mt-4"></div>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
