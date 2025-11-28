import { Link } from 'react-router-dom'
import { Instagram, Mail } from 'lucide-react'
import { navigationLinks, socialLinks } from '../../data/navigation'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brown text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-semibold italic text-cream mb-4">
              Seed to Bloom Nutrition
            </h3>
            <p className="text-cream-light text-sm mb-4">
              Holistic nutritional therapy weaving together food, herbs and lifestyle
            </p>
            <div className="flex space-x-4">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream hover:text-cream-light transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href={`mailto:${socialLinks.email}`}
                className="text-cream hover:text-cream-light transition-colors"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-cream mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navigationLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-cream-light hover:text-cream transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-cream mb-4">
              Get in Touch
            </h4>
            <div className="space-y-2 text-cream-light text-sm">
              <p>
                <a
                  href={`mailto:${socialLinks.email}`}
                  className="hover:text-cream transition-colors"
                >
                  {socialLinks.email}
                </a>
              </p>
              <p className="mt-4">
                <Link
                  to="/contact"
                  className="inline-block bg-cream text-brown px-4 py-2 rounded-md hover:bg-cream-light transition-colors font-semibold"
                >
                  Contact Me
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brown-light mt-8 pt-8 text-center text-cream-light text-sm">
          <p>
            &copy; {currentYear} Seed to Bloom Nutrition. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
