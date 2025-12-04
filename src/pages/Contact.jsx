import Hero from '../components/common/Hero'
import ContactForm from '../components/forms/ContactForm'
import { Mail, Instagram } from 'lucide-react'
import { socialLinks } from '../data/navigation'

function Contact() {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        image="/images/about/d818175b2014f41e7383baa3c28bb048.jpg"
        minHeight="min-h-[400px]"
      />

      {/* Contact Section */}
      <section className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div>
            <h2 className="mb-6">Send Me a Message</h2>
            <p className="text-taupe mb-8">
              Fill out the form below and I'll get back to you within 1-2 business
              days. For urgent inquiries, please email me directly.
            </p>
            <ContactForm />
          </div>

          {/* Contact Information */}
          <div>
            <h2 className="mb-6">Contact Information</h2>

            {/* Email */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-brown mb-3 flex items-center">
                <Mail className="mr-2" size={24} />
                Email
              </h3>
              <p className="text-taupe mb-2">
                For general inquiries, bookings, or questions:
              </p>
              <a
                href={`mailto:${socialLinks.email}`}
                className="text-brown hover:text-brown-dark font-semibold text-lg"
              >
                {socialLinks.email}
              </a>
            </div>

            {/* Social Media */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-brown mb-3 flex items-center">
                <Instagram className="mr-2" size={24} />
                Instagram
              </h3>
              <p className="text-taupe mb-2">
                Follow for nutrition tips, recipes, and wellness inspiration:
              </p>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brown hover:text-brown-dark font-semibold text-lg"
              >
                @seedtobloomnutrition
              </a>
            </div>

            {/* Book Discovery Call */}
            <div className="bg-cream rounded-lg p-6">
              <h3 className="text-xl font-semibold text-brown mb-3">
                Book a Free Discovery Call
              </h3>
              <p className="text-taupe mb-4">
                Not sure where to start? Book a free 15-minute discovery call to
                discuss your health goals and see if we're a good fit to work together.
              </p>
              <a
                href="https://seedtobloom.setmore.com"
                className="inline-block bg-brown text-cream px-6 py-3 rounded-md hover:bg-brown-dark transition-colors font-semibold"
              >
                Book Discovery Call
              </a>
            </div>

            {/* Office Hours */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-brown mb-3">
                Consultation Hours
              </h3>
              <p className="text-taupe">
                Monday - Sunday, 11am - 3pm GMT
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
