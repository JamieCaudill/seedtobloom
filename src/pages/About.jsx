import Hero from '../components/common/Hero'
import Button from '../components/common/Button'

function About() {
  return (
    <div>
      

      {/* Biography Section */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div className="rounded-lg shadow-lg overflow-hidden">
              <img
                src="/images/about/57426eafd67cc71777bd338a06cb9abc.jpg"
                alt="Isobel Spence"
                className="w-full -mt-[70px]"
              />
            </div>
            <div>
              <h2 className="mb-6 font-heading italic">Hello, I'm Isobel</h2>
              <p className="text-lg text-taupe mb-4">
                Holistic Nutritional Therapist and founder of Seed To Bloom
              </p>
              <p className="mb-4">
                I am a registered Nutritional Therapist with several years of experience in herbal medicine. Alongside my training as a Yoga Teacher and background in alternative healing practices, my work weaves together nutrition, lifestyle and herbs to support the whole person - not just the symptoms.
              </p>
              <p>
                Through 1:1 consultations, we look beneath the surface to understand what's driving imbalance and co-create a personalised plan to support energy, digestion, hormonal health and nervous system regulation.
              </p>
            </div>
          </div>

          {/* Philosophy */}
          <div className="bg-cream rounded-lg p-8 mb-12">
            <p className="text-center text-lg leading-relaxed italic">
              My practice offers a space for deep listening, gentle transformation and sustainable nourishment, helping you feel more grounded, balanced and at home in your body.
            </p>
          </div>

          {/* Qualifications */}
          <div className="mb-12">
            <h3 className="mb-6 text-center">Qualifications</h3>
            <div className="max-w-2xl mx-auto">
              <p className="text-center text-taupe">
                I hold a Nutritional Therapist (NTDip) certification with The School of Health and I am registered with The Federation of Nutritional Therapy Practitioners. I have several years experience working with Herbs and practising Herbalists. I am a qualified yoga teacher.
              </p>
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
                href="https://seedtobloom.setmore.com"
                variant="primary"
              >
                Book Discovery Call
              </Button>
              <Button to="/consultations" variant="outline">
                Work Together
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
