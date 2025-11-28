import Hero from '../components/common/Hero'
import ServiceCard from '../components/common/ServiceCard'
import TestimonialCard from '../components/common/TestimonialCard'
import Button from '../components/common/Button'
import { consultationPackages } from '../data/services'
import { testimonials } from '../data/testimonials'

function Home() {
  const featuredServices = consultationPackages.slice(0, 3)

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Seed to Bloom Nutrition"
        subtitle="Weaving together food, herbs and lifestyle for holistic wellness"
        image="/images/hero/home-hero.jpg"
        cta={{
          text: 'Book Free Discovery Call',
          href: 'https://setmore.com/bookingpage/seedtobloomnutrition',
        }}
        minHeight="min-h-[500px] md:min-h-[600px]"
      />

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
    </div>
  )
}

export default Home
