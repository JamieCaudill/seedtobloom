import Hero from '../components/common/Hero'
import Button from '../components/common/Button'

function Consultations() {
  return (
    <div className="bg-cream-light">
      {/* Hero Section with flower image */}
      <Hero
        title="Consultations"
        subtitle="The Digital Clinic"
        image="/images/about/d818175b2014f41e7383baa3c28bb048.jpg"
        minHeight="min-h-[400px]"
      />

      {/* Info Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-taupe">
            Monday - Sunday, 11am - 3pm GMT
          </p>
          <p className="text-taupe mb-8">
            Sessions offered digitally via Teams
          </p>
          <Button
            href="https://seedtobloom.setmore.com"
            variant="primary"
          >
            Book Free Discovery Call
          </Button>
        </div>
      </section>

      {/* Consultation Packages */}
      <section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Initial Consultation */}
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl md:text-3xl font-heading italic text-brown mb-2">
                  Initial 1:1 Consultation
                </h2>
                <p className="text-3xl font-heading text-brown">£150</p>
              </div>
              <p className="text-taupe leading-relaxed text-center">
                The initial consultation is primarily listening and information gathering. This is a deep dive into your symptoms, diet, lifestyle, habits, family and medical history, stress levels, environment, relationships, and emotional wellbeing. You will then receive a detailed personalised plan, including health analysis, nutritional guidance, herbal support, supplementation, and lifestyle practices.
              </p>
            </div>

            {/* Follow-ups */}
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl md:text-3xl font-heading italic text-brown mb-2">
                  Follow-ups
                </h2>
                <p className="text-3xl font-heading text-brown">£80</p>
                <p className="text-taupe">45 minutes</p>
              </div>
              <p className="text-taupe leading-relaxed text-center">
                Follow-up sessions are an opportunity to review progress, discuss symptom changes, and adjust protocols as your body responds.
              </p>
            </div>

            {/* 3-Month Package */}
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl md:text-3xl font-heading italic text-brown mb-2">
                  3-Month Package
                </h2>
                <p className="text-3xl font-heading text-brown">£450</p>
              </div>
              <div className="text-center text-taupe leading-relaxed">
                <p className="mb-4">Includes:</p>
                <ul className="space-y-2">
                  <li>Initial consultation (75 minutes)</li>
                  <li>Two follow-up consultations (45 minutes each)</li>
                  <li>Weekly email/WhatsApp check-ins</li>
                  <li>Personalised recipes, meal ideas, and lifestyle resources</li>
                </ul>
              </div>
            </div>

            {/* 6-Month Package */}
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl md:text-3xl font-heading italic text-brown mb-2">
                  6-Month Package
                </h2>
                <p className="text-3xl font-heading text-brown">£850</p>
              </div>
              <div className="text-center text-taupe leading-relaxed">
                <p className="mb-4">Includes:</p>
                <ul className="space-y-2">
                  <li>Initial consultation (75 minutes)</li>
                  <li>Five follow-up consultations (45 minutes each)</li>
                  <li>Ongoing weekly support between sessions</li>
                  <li>Personalised meal plans, recipes, and lifestyle practices</li>
                  <li>Deeper accountability with adaptive pacing</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Button
              href="https://seedtobloom.setmore.com"
              variant="primary"
              size="lg"
            >
              Book Now
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-brown text-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading italic text-cream mb-6">
            Ready to Begin?
          </h2>
          <p className="text-xl text-cream-light mb-8">
            Book a free discovery call to discuss your health goals and see if we're a good fit.
          </p>
          <Button
            href="https://seedtobloom.setmore.com"
            variant="outline"
            className="border-cream text-cream hover:bg-cream hover:text-brown"
            size="lg"
          >
            Book Free Discovery Call
          </Button>
        </div>
      </section>
    </div>
  )
}

export default Consultations
