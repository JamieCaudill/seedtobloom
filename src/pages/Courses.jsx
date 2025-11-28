import Hero from '../components/common/Hero'
import ServiceCard from '../components/common/ServiceCard'
import Button from '../components/common/Button'
import { courses, isCourseComingSoon } from '../data/courses'

function Courses() {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Courses & Workshops"
        subtitle="Learn to nourish yourself through holistic nutrition education"
        image="/images/hero/courses-hero.jpg"
        minHeight="min-h-[400px]"
      />

      {isCourseComingSoon ? (
        /* Coming Soon Section */
        <section className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-cream rounded-lg p-12">
              <h2 className="mb-6">Courses Coming Soon</h2>
              <p className="text-lg leading-relaxed mb-6">
                I'm currently developing educational courses and workshops to help you
                deepen your understanding of holistic nutrition and take charge of your
                own health journey.
              </p>
              <p className="text-lg leading-relaxed mb-8">
                Topics will include foundations of holistic nutrition, herbal medicine,
                gut health, hormonal balance, and more.
              </p>
              <p className="font-semibold text-brown mb-6">
                Interested in being notified when courses launch?
              </p>
              <Button to="/contact" variant="primary">
                Get in Touch
              </Button>
            </div>
          </div>
        </section>
      ) : (
        /* Courses Available Section */
        <>
          <section className="section-container">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="mb-6">Available Courses</h2>
              <p className="text-lg leading-relaxed">
                Empower yourself with knowledge and practical skills to support your
                health through holistic nutrition and natural approaches.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {courses.map((course) => (
                <ServiceCard
                  key={course.id}
                  title={course.title}
                  description={course.description}
                  price={course.price}
                  duration={`${course.duration} | ${course.format}`}
                  features={course.features}
                  bookingUrl={course.bookingUrl}
                  bookingText="Learn More"
                />
              ))}
            </div>
          </section>

          {/* Why Take a Course */}
          <section className="bg-cream-light py-16">
            <div className="section-container">
              <div className="max-w-4xl mx-auto">
                <h2 className="mb-8 text-center">Why Learn Holistic Nutrition?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <h4 className="text-lg font-semibold text-brown mb-3">
                      Empower Yourself
                    </h4>
                    <p className="text-taupe">
                      Gain the knowledge and skills to make informed decisions about
                      your health and nutrition.
                    </p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-lg font-semibold text-brown mb-3">
                      Practical Skills
                    </h4>
                    <p className="text-taupe">
                      Learn practical techniques you can apply immediately in your
                      daily life.
                    </p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-lg font-semibold text-brown mb-3">
                      Community Support
                    </h4>
                    <p className="text-taupe">
                      Connect with like-minded individuals on similar health journeys.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* CTA Section */}
      <section className="section-container">
        <div className="max-w-3xl mx-auto text-center bg-brown text-cream rounded-lg p-12">
          <h3 className="text-cream mb-4">Prefer One-on-One Support?</h3>
          <p className="text-cream-light text-lg mb-6">
            If you're looking for personalized guidance, check out my consultation
            packages or book a discovery call to discuss your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              to="/consultations"
              variant="outline"
              className="border-cream text-cream hover:bg-cream hover:text-brown"
            >
              View Consultations
            </Button>
            <Button
              href="https://setmore.com/bookingpage/seedtobloomnutrition"
              variant="outline"
              className="border-cream text-cream hover:bg-cream hover:text-brown"
            >
              Book Discovery Call
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Courses
