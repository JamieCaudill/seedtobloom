import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navigationLinks } from '../../data/navigation'
import clsx from 'clsx'

function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  return (
    <>
      {/* Mobile Navigation Only */}
      <nav className="md:hidden bg-cream-light border-b border-cream-dark sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-14">
            <p className="text-xs italic font-heading text-taupe">
              ~weaving together food, herbs and lifestyle~
            </p>
            <button
              onClick={toggleMenu}
              className="p-2 rounded-md text-brown hover:bg-cream transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {isOpen && (
            <div className="py-4 border-t border-cream-dark">
              <div className="flex flex-col space-y-4">
                {navigationLinks.filter(link => !link.hidden).map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={closeMenu}
                    className={clsx(
                      'font-body text-base font-medium px-4 py-2 rounded-md transition-colors',
                      isActive(link.path)
                        ? 'text-brown bg-cream'
                        : 'text-taupe hover:bg-cream hover:text-brown'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  )
}

export default Navigation
