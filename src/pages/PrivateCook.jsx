import Hero from '../components/common/Hero'
import Button from '../components/common/Button'
import { additionalServices } from '../data/services'

function PrivateCook() {
  const { privateCook } = additionalServices

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Private Cook Services"
        subtitle="Nourishing, wholesome meals prepared in your home"
        image="/images/about/d818175b2014f41e7383baa3c28bb048.jpg"
        minHeight="min-h-[400px]"
      />

      {/* Introduction */}
      <section className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="mb-6">Holistic Nutrition, Delivered</h2>
          <p className="text-lg leading-relaxed mb-4">
            Bring the principles of holistic nutrition into your daily life with
            personalised private cook services. I prepare fresh, nourishing meals
            tailored to your dietary needs and health goals.
          </p>
          <p className="text-lg leading-relaxed">
            Whether you need weekly meal prep, support during a health challenge, or
            catering for a special event, I create delicious, healing food that makes
            healthy eating effortless.
          </p>
        </div>
      </section>

      {/* Services Offered */}
      <section className="bg-cream-light py-16">
        <div className="section-container">
          <h2 className="mb-12 text-center">What I Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="card">
              <h3 className="text-xl font-semibold text-brown mb-4">
                Weekly Meal Prep
              </h3>
              <p className="text-taupe mb-4">
                I come to your home and prepare a week's worth of nutritious,
                delicious meals tailored to your needs.
              </p>
              <ul className="space-y-2 text-taupe text-sm">
                <li>• Customized meal plans</li>
                <li>• Fresh, seasonal ingredients</li>
                <li>• Batch cooking and portioning</li>
                <li>• Fridge/freezer organization</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-brown mb-4">
                Therapeutic Meal Support
              </h3>
              <p className="text-taupe mb-4">
                Specialized meal preparation for specific health conditions or
                protocols.
              </p>
              <ul className="space-y-2 text-taupe text-sm">
                <li>• Anti-inflammatory diets</li>
                <li>• Gut healing protocols</li>
                <li>• Elimination diets</li>
                <li>• Post-surgery recovery</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-brown mb-4">
                Event Catering
              </h3>
              <p className="text-taupe mb-4">
                Wholesome, beautiful food for your special occasions and gatherings.
              </p>
              <ul className="space-y-2 text-taupe text-sm">
                <li>• Dinner parties</li>
                <li>• Wellness retreats</li>
                <li>• Small events and celebrations</li>
                <li>• Custom menus</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes It Special */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-8 text-center">What Makes It Special</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-cream rounded-lg p-6">
              <h4 className="text-lg font-semibold text-brown mb-3">
                Nutritional Therapy Expertise
              </h4>
              <p className="text-taupe">
                Every meal is designed with your health goals in mind, using
                principles of holistic nutrition and food as medicine.
              </p>
            </div>

            <div className="bg-cream rounded-lg p-6">
              <h4 className="text-lg font-semibold text-brown mb-3">
                Whole, Real Foods
              </h4>
              <p className="text-taupe">
                I use fresh, seasonal, and where possible, organic ingredients to
                create nourishing meals that taste amazing.
              </p>
            </div>

            <div className="bg-cream rounded-lg p-6">
              <h4 className="text-lg font-semibold text-brown mb-3">
                Dietary Flexibility
              </h4>
              <p className="text-taupe">
                Whether you're gluten-free, dairy-free, vegan, paleo, or following
                a specific protocol, I accommodate all dietary needs.
              </p>
            </div>

            <div className="bg-cream rounded-lg p-6">
              <h4 className="text-lg font-semibold text-brown mb-3">
                Delicious & Practical
              </h4>
              <p className="text-taupe">
                Healthy eating should be enjoyable! I create meals that are both
                therapeutic and delicious, making wellness sustainable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Booking */}
      <section className="bg-brown text-cream py-16">
        <div className="section-container text-center">
          <h2 className="text-cream mb-6">Interested in Private Cook Services?</h2>
          <p className="text-xl text-cream-light mb-8 max-w-2xl mx-auto">
            Pricing varies based on your needs, location, and frequency of service.
            Get in touch for a personalised quote and to discuss your requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              to="/contact"
              variant="outline"
              className="border-cream text-cream hover:bg-cream hover:text-brown"
            >
              Get in Touch
            </Button>
            <Button
              href="mailto:isobel.spence@outlook.com"
              variant="outline"
              className="border-cream text-cream hover:bg-cream hover:text-brown"
            >
              Email Me
            </Button>
          </div>
        </div>
      </section>

      {/* Combine with Consultations */}
      <section className="section-container">
        <div className="max-w-3xl mx-auto text-center bg-cream-light rounded-lg p-8">
          <h3 className="mb-4">Combine with Nutrition Consultations</h3>
          <p className="text-lg text-taupe mb-6">
            For the most comprehensive support, consider combining private cook
            services with nutrition consultations. This holistic approach provides
            both the guidance and practical support to transform your health.
          </p>
          <Button to="/consultations" variant="outline">
            View Consultation Packages
          </Button>
        </div>
      </section>
    </div>
  )
}

export default PrivateCook
