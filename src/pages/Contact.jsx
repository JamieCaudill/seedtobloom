import Hero from '../components/common/Hero'
import ContactForm from '../components/forms/ContactForm'
import { Mail, Instagram } from 'lucide-react'
import { socialLinks } from '../data/navigation'

function Contact() {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Get in Touch"
        subtitle="I'd love to hear from you and learn about your wellness goals"
        image="/images/hero/contact-hero.jpg"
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
                href="https://setmore.com/bookingpage/seedtobloomnutrition"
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
                Monday - Friday: 9:00 AM - 5:00 PM
                <br />
                Weekend appointments available by arrangement
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-cream-light py-16">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6">
                <h4 className="text-lg font-semibold text-brown mb-2">
                  How quickly will you respond to my inquiry?
                </h4>
                <p className="text-taupe">
                  I aim to respond to all inquiries within 1-2 business days. If you
                  need a quicker response, please email me directly.
                </p>
              </div>

              <div className="bg-white rounded-lg p-6">
                <h4 className="text-lg font-semibold text-brown mb-2">
                  Do you offer online consultations?
                </h4>
                <p className="text-taupe">
                  Yes! I offer consultations both in-person and online via video call,
                  making my services accessible wherever you are.
                </p>
              </div>

              <div className="bg-white rounded-lg p-6">
                <h4 className="text-lg font-semibold text-brown mb-2">
                  What should I expect from a discovery call?
                </h4>
                <p className="text-taupe">
                  A discovery call is a brief, no-obligation conversation where we
                  discuss your health goals, I explain my approach, and we determine if
                  we're a good fit to work together. There's no pressure to book.
                </p>
              </div>

              <div className="bg-white rounded-lg p-6">
                <h4 className="text-lg font-semibold text-brown mb-2">
                  Do you work with specific health conditions?
                </h4>
                <p className="text-taupe">
                  I work with a wide range of health concerns including digestive
                  issues, hormonal imbalances, fatigue, stress, and general wellbeing.
                  If you're unsure if I can help, get in touch and we can discuss.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
