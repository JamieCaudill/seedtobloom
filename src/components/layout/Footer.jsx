import { Link } from 'react-router-dom'
import { Instagram, Mail } from 'lucide-react'
import { socialLinks } from '../../data/navigation'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brown text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-heading font-semibold italic text-cream mb-2">
              Seed to Bloom Nutrition
            </h3>
            <p className="text-cream-light text-xs mb-3">
              Holistic nutritional therapy weaving together food, herbs and lifestyle
            </p>
            <div className="flex space-x-3">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream hover:text-cream-light transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={`mailto:${socialLinks.email}`}
                className="text-cream hover:text-cream-light transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="md:text-right">
            <h4 className="text-base font-heading font-semibold text-cream mb-2">
              Get in Touch
            </h4>
            <div className="space-y-2 text-cream-light text-xs">
              <p>
                <a
                  href={`mailto:${socialLinks.email}`}
                  className="hover:text-cream transition-colors"
                >
                  {socialLinks.email}
                </a>
              </p>
              <p className="mt-2">
                <Link
                  to="/contact"
                  className="inline-block bg-cream text-brown px-3 py-1.5 rounded-md hover:bg-cream-light transition-colors font-semibold text-xs"
                >
                  Contact Me
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brown-light mt-6 pt-4 text-center text-cream-light text-xs">
          <p>
            &copy; {currentYear} Seed to Bloom Nutrition. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
