import { Link } from 'react-router-dom'
import ServiceCard from '../components/common/ServiceCard'
import Button from '../components/common/Button'
import { courses, isCourseComingSoon } from '../data/courses'

function Courses() {
  return (
    <div>
      {/* Header Section */}
      <section className="py-6 md:py-6 bg-cream-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading italic text-brown mb-4">
            Courses & Workshops
          </h1>
        </div>
      </section>

      {!isCourseComingSoon ? (
        /* Nourish Course Section */
        <section className="section-container">
          <div className="flex justify-center items-center">
            <Link
              to="/nourish"
              className="relative rounded-lg p-16 md:p-24 text-center hover:shadow-xl transition-shadow duration-300 cursor-pointer block overflow-hidden min-w-[300px] md:min-w-[500px]"
              style={{
                backgroundImage: 'url(/images/about/nourish-berries.PNG)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-brown/40"></div>
              <div className="relative z-10">
                <h2 className="mb-4 font-heading italic text-cream text-4xl md:text-5xl">Nourish</h2>
                <p className="text-cream mb-8 text-lg md:text-xl">A Winter Wellness Retreat</p>
                <span className="inline-flex items-center justify-center rounded-md font-body font-semibold transition-all duration-300 bg-cream text-brown hover:bg-cream-light px-8 py-4 text-lg">
                  View Details
                </span>
              </div>
            </Link>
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

    
    </div>
  )
}

export default Courses
