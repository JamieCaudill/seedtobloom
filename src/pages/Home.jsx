import { motion } from 'framer-motion'
import ServiceCard from '../components/common/ServiceCard'
import TestimonialCard from '../components/common/TestimonialCard'
import Button from '../components/common/Button'
import { consultationPackages } from '../data/services'
import { testimonials } from '../data/testimonials'

function Home() {
  const featuredServices = consultationPackages.slice(0, 3)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section - Image Left, Content Right */}
      <section className="bg-cream-light py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <img
                src="/images/about/5a4e070aa944357cca7479ecd5bfbeb9.jpg"
                alt="Isobel Spence in the garden"
                className="rounded-lg shadow-lg w-full"
              />
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2 text-center lg:text-left space-y-8">
              <h2 className="text-4xl md:text-5xl font-heading italic text-taupe font-light">
                Holistic Nutritional Therapist
              </h2>
              {/* Decorative floral graphic */}
              <div className="flex justify-center lg:justify-start">
                <img
                  src="/images/about/6c51c392-0b4b-4feb-8bbf-6e0014a18f06.png"
                  alt="Decorative floral illustration"
                  className="w-48 md:w-64 opacity-80"
                />
              </div>
            </div>
          </div>

          {/* Tagline at bottom - matching original */}
          <div className="text-center pt-8 border-t border-cream-dark max-w-4xl mx-auto">
            <p className="text-xl md:text-2xl italic font-heading text-taupe">
              ~ weaving together food, herbs and lifestyle to understand health~
            </p>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="mb-6">Welcome</h2>
          <p className="text-lg leading-relaxed mb-4">
            I'm Isobel Spence, a holistic nutritional therapist dedicated to helping you
            achieve optimal health through personalized nutrition, herbal medicine, and
            lifestyle support.
          </p>
          <p className="text-lg leading-relaxed mb-8">
            Whether you're dealing with digestive issues, hormonal imbalances, or simply
            want to optimize your wellbeing, I'm here to guide you on your journey from
            seed to bloom.
          </p>
          <Button to="/about" variant="outline">
            Learn More About Me
          </Button>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-cream py-16">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="mb-4">How I Can Help</h2>
            <p className="text-lg text-taupe max-w-2xl mx-auto">
              From one-on-one consultations to comprehensive support packages,
              find the right approach for your wellness journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>

          <div className="text-center">
            <Button to="/consultations" variant="primary">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="mb-4">What Clients Say</h2>
          <p className="text-lg text-taupe max-w-2xl mx-auto">
            Hear from people who have transformed their health through holistic nutrition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.slice(0, 4).map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-brown text-cream py-16">
        <div className="section-container text-center">
          <h2 className="text-cream mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-cream-light mb-8 max-w-2xl mx-auto">
            Book a free discovery call to discuss your health goals and see how
            holistic nutrition can support you.
          </p>
          <Button
            href="https://setmore.com/bookingpage/seedtobloomnutrition"
            variant="outline"
            className="border-cream text-cream hover:bg-cream hover:text-brown"
          >
            Book Free Discovery Call
          </Button>
        </div>
      </section>
    </motion.div>
  )
}

export default Home
