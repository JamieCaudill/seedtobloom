import Hero from '../components/common/Hero'
import Button from '../components/common/Button'

function About() {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Meet Isobel"
        subtitle="Holistic Nutritional Therapist"
        image="/images/about/57426eafd67cc71777bd338a06cb9abc.jpg"
        minHeight="min-h-[400px]"
      />

      {/* Biography Section */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <img
                src="/images/about/57426eafd67cc71777bd338a06cb9abc.jpg"
                alt="Isobel Spence"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <h2 className="mb-6">My Journey</h2>
              <p className="mb-4">
                Welcome! I'm Isobel Spence, a holistic nutritional therapist passionate
                about helping people discover the transformative power of whole foods,
                herbal medicine, and mindful lifestyle choices.
              </p>
              <p className="mb-4">
                My journey into holistic health began with my own health challenges,
                which led me to explore how nutrition and lifestyle could support the
                body's natural healing processes. This personal experience inspired me
                to train as a nutritional therapist so I could help others on their
                wellness journeys.
              </p>
              <p>
                I believe that true health comes from addressing the root causes of
                imbalance, not just treating symptoms. My approach weaves together
                evidence-based nutrition, traditional herbal wisdom, and practical
                lifestyle strategies tailored to your unique needs.
              </p>
            </div>
          </div>

          {/* Philosophy */}
          <div className="bg-cream rounded-lg p-8 mb-12">
            <h3 className="mb-4 text-center">My Philosophy</h3>
            <p className="text-center text-lg leading-relaxed italic">
              "I believe in the body's innate wisdom and healing capacity. By providing
              it with the right nourishment, support, and care, we can unlock vibrant
              health and vitality. My role is to guide you in discovering what works
              best for your unique body and life."
            </p>
          </div>

          {/* Qualifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="mb-6">Qualifications & Training</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-brown mr-2">•</span>
                  <span>Diploma in Nutritional Therapy</span>
                </li>
                <li className="flex items-start">
                  <span className="text-brown mr-2">•</span>
                  <span>Certificate in Herbal Medicine</span>
                </li>
                <li className="flex items-start">
                  <span className="text-brown mr-2">•</span>
                  <span>Member of professional nutrition association</span>
                </li>
                <li className="flex items-start">
                  <span className="text-brown mr-2">•</span>
                  <span>Continuing professional development in functional nutrition</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-6">Areas of Focus</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-brown mr-2">•</span>
                  <span>Digestive health and gut healing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-brown mr-2">•</span>
                  <span>Hormonal balance and women's health</span>
                </li>
                <li className="flex items-start">
                  <span className="text-brown mr-2">•</span>
                  <span>Energy and fatigue management</span>
                </li>
                <li className="flex items-start">
                  <span className="text-brown mr-2">•</span>
                  <span>Stress and nervous system support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-brown mr-2">•</span>
                  <span>Whole food nutrition and herbal medicine</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <h3 className="mb-4">Ready to Work Together?</h3>
            <p className="text-lg mb-6">
              I'd love to support you on your health journey. Book a free discovery
              call to see if we're a good fit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                href="https://setmore.com/bookingpage/seedtobloomnutrition"
                variant="primary"
              >
                Book Discovery Call
              </Button>
              <Button to="/consultations" variant="outline">
                View Services
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
