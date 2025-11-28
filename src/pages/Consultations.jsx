import Hero from '../components/common/Hero'
import ServiceCard from '../components/common/ServiceCard'
import { consultationPackages } from '../data/services'

function Consultations() {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Consultations"
        subtitle="Personalized nutrition therapy to support your unique health journey"
        image="/images/hero/consultations-hero.jpg"
        minHeight="min-h-[400px]"
      />

      {/* Introduction */}
      <section className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="mb-6">How I Work</h2>
          <p className="text-lg leading-relaxed mb-4">
            My consultations take a comprehensive, personalized approach to your health.
            I take time to understand your unique health history, current concerns, and
            wellness goals.
          </p>
          <p className="text-lg leading-relaxed">
            Together, we'll develop a practical nutrition and lifestyle plan that fits
            into your life and supports your body's natural healing processes.
          </p>
        </div>

        {/* What to Expect */}
        <div className="bg-cream rounded-lg p-8 max-w-4xl mx-auto mb-16">
          <h3 className="mb-6 text-center">What to Expect</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-semibold text-brown mb-3">Initial Consultation</h4>
              <ul className="space-y-2 text-taupe">
                <li>• Comprehensive health history review</li>
                <li>• Current diet and lifestyle assessment</li>
                <li>• Goal setting and priorities</li>
                <li>• Personalized nutrition plan</li>
                <li>• Supplement recommendations (if needed)</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-brown mb-3">Follow-Up Sessions</h4>
              <ul className="space-y-2 text-taupe">
                <li>• Progress review and adjustments</li>
                <li>• Troubleshooting challenges</li>
                <li>• Ongoing support and guidance</li>
                <li>• Plan refinements</li>
                <li>• Q&A and education</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-cream-light py-16">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="mb-4">Consultation Packages</h2>
            <p className="text-lg text-taupe max-w-2xl mx-auto">
              Choose the level of support that's right for you. All packages include
              personalized nutrition plans and email support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {consultationPackages.map((pkg) => (
              <ServiceCard key={pkg.id} {...pkg} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-taupe mb-4">
              Not sure which package is right for you?
            </p>
            <a
              href="https://setmore.com/bookingpage/seedtobloomnutrition"
              className="inline-block bg-brown text-cream px-6 py-3 rounded-md hover:bg-brown-dark transition-colors font-semibold"
            >
              Book a Free Discovery Call
            </a>
          </div>
        </div>
      </section>

      {/* Conditions Supported */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-8 text-center">Conditions I Support</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-brown mb-3">Digestive Health</h4>
              <ul className="space-y-2 text-taupe">
                <li>• IBS and bloating</li>
                <li>• Food sensitivities</li>
                <li>• Gut inflammation</li>
                <li>• Reflux and indigestion</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-brown mb-3">Hormonal Balance</h4>
              <ul className="space-y-2 text-taupe">
                <li>• PMS and period problems</li>
                <li>• Perimenopause support</li>
                <li>• PCOS</li>
                <li>• Thyroid health</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-brown mb-3">Energy & Wellbeing</h4>
              <ul className="space-y-2 text-taupe">
                <li>• Chronic fatigue</li>
                <li>• Stress management</li>
                <li>• Sleep issues</li>
                <li>• General wellbeing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Consultations
