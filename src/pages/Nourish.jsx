import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Button from '../components/common/Button'

function Nourish() {
  const [expandedSession, setExpandedSession] = useState(null)

  const sessions = [
    {
      number: 1,
      title: 'Winter Foundations',
      subtitle: 'Nourishing body and nervous system',
      date: '5th January',
      details: [
        'How the body shifts in winter (circadian rhythm, melatonin, metabolism)',
        'Why winter naturally asks us to slow down',
        'Foods that ground, calm the nervous system, and stabilise energy',
        'Blood sugar balancing as a foundation for nervous system healing',
      ],
    },
    {
      number: 2,
      title: 'Immunity',
      subtitle: 'How to boost immunity through the Winter',
      date: '19th January',
      details: [
        'Immunity explained (innate vs adaptive)',
        'The gut-immune axis',
        'Nutrition for immune resilience',
        'Herbal allies for winter immunity',
        'The role of warmth, sleep, hydration, and daily rhythms',
      ],
    },
    {
      number: 3,
      title: 'Energy, Burnout and the Restorative Power of Winter',
      subtitle: '',
      date: '2nd February',
      details: [
        'Why do we burnout? (HPA axis, mitochondria, nervous system overload)',
        'Why burnout peaks in winter',
        'Winter as a biological opportunity for repair',
        'Foods and herbs that support adrenal and mitochondrial function',
        'The power of sleep',
      ],
    },
    {
      number: 4,
      title: 'Mood, Hormones and Winter Blues',
      subtitle: '',
      date: '16th February',
      details: [
        'How Winter affects mood (serotonin and dopamine)',
        'Female hormone cycle: why winter is a natural "reset" season',
        'Eating for balanced hormones and stable mood (blood sugar, minerals, protein)',
        'The importance of light in Winter',
      ],
    },
    {
      number: 5,
      title: 'Transition to Spring',
      subtitle: 'Re-emergence and Renewal',
      date: '2nd March',
      details: [
        'How to support your body as the seasons shift',
        'Liver health and gentle detox practises',
        'Foods and herbs for Spring "cleansing"',
      ],
    },
  ]

  const toggleSession = (sessionNumber) => {
    setExpandedSession(expandedSession === sessionNumber ? null : sessionNumber)
  }

  return (
    <div className="bg-cream-light">
      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xl text-taupe mb-4">~</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-brown mb-2">
            Nourish
          </h1>
          <p className="text-xl text-taupe mb-8">~</p>
          <p className="text-2xl md:text-3xl font-heading italic text-taupe mb-4">
            A Winter Wellness Retreat
          </p>
          <p className="text-lg text-taupe">
            (05/01/2025)
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 md:py-2">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg md:text-xl leading-relaxed text-taupe mb-6">
            Join us for a cosy online Winter Wellness Retreat running from 5th January to 2nd March.
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-taupe mb-6">
            Across five virtual sessions, we'll move through winter together as a supportive community, exploring deep yet accessible nutrition education, herbal wisdom, seasonal recipes, and gentle lifestyle practices to help you feel grounded, nourished, and restored.
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-taupe">
            This retreat is an antidote to the typical New Year pressure — no dieting, no restriction, no "new year, new you." Instead, you'll learn how to work with winter's natural rhythms, boost immunity, support your hormones and mood, replenish your energy, and care for your body in a way that feels soft, sustainable, and truly nourishing.
          </p>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-heading italic text-brown text-center mb-12">
            What's included:
          </h2>

          <ul className="space-y-6 text-taupe">
            <li className="flex items-start">
              <span className="text-brown mr-3 mt-1">•</span>
              <span>5 x 90-minute virtual retreat sessions with grounding meditation, shared reflection, and an in-depth seasonal nutrition workshop</span>
            </li>
            <li className="flex items-start">
              <span className="text-brown mr-3 mt-1">•</span>
              <span>PDF guides with 3 nourishing recipes, 1 herbal focus, and a simple winter ritual to explore between sessions</span>
            </li>
            <li className="flex items-start">
              <span className="text-brown mr-3 mt-1">•</span>
              <span>A supportive WhatsApp community to move through the season together, ask questions, and stay connected</span>
            </li>
            <li className="flex items-start">
              <span className="text-brown mr-3 mt-1">•</span>
              <span>Herbal, nutritional and lifestyle tools to support immunity, energy, hormones, mood and winter wellbeing</span>
            </li>
            <li className="flex items-start">
              <span className="text-brown mr-3 mt-1">•</span>
              <span>Soft, sustainable guidance that helps you honour the season rather than push against it</span>
            </li>
          </ul>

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

      {/* What We Will Cover */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-heading italic text-brown text-center mb-12">
            What we will cover:
          </h2>

          <div className="space-y-4">
            {sessions.map((session) => (
              <div
                key={session.number}
                className="bg-white rounded-lg shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleSession(session.number)}
                  className="w-full p-6 flex items-center gap-4 text-left hover:bg-cream-light transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-brown text-cream rounded-full flex items-center justify-center font-heading text-lg">
                    {session.number}
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-brown">
                      {session.title}
                    </h3>
                    {session.subtitle && (
                      <p className="text-taupe text-sm">{session.subtitle}</p>
                    )}
                    <p className="text-sm text-taupe mt-1">{session.date}</p>
                  </div>
                  <ChevronDown
                    className={`flex-shrink-0 w-6 h-6 text-brown transition-transform duration-300 ${
                      expandedSession === session.number ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expandedSession === session.number && (
                  <div className="px-6 pb-6 pt-2 border-t border-cream">
                    <ul className="space-y-3 ml-14">
                      {session.details.map((detail, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-brown mr-3">•</span>
                          <span className="text-taupe">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment */}
      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading italic text-brown mb-8">
            The Investment:
          </h2>

          <p className="text-taupe mb-8">
            I offer a sliding scale to keep my work inclusive:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <a
              href="https://seedtobloom.setmore.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer block"
            >
              <h3 className="text-xl font-heading italic text-brown mb-2">Seed</h3>
              <p className="text-3xl font-heading text-brown">£120</p>
            </a>
            <a
              href="https://seedtobloom.setmore.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer block"
            >
              <h3 className="text-xl font-heading italic text-brown mb-2">Bloom</h3>
              <p className="text-3xl font-heading text-brown">£150</p>
            </a>
            <a
              href="https://seedtobloom.setmore.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer block"
            >
              <h3 className="text-xl font-heading italic text-brown mb-2">Flourish</h3>
              <p className="text-3xl font-heading text-brown">£180</p>
            </a>
          </div>

          <p className="text-taupe text-sm leading-relaxed">
            On booking, you will be added to the Nourish WhatsApp group chat and emailed our first retreat session Zoom link. The meeting links to following sessions will be emailed out at later dates.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-brown text-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading italic text-cream mb-6">
            Ready to Nourish Yourself This Winter?
          </h2>
          <p className="text-xl text-cream-light mb-8">
            Join our intimate group and discover the joy of seasonal wellness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href="https://seedtobloom.setmore.com"
              variant="outline"
              className="border-cream text-cream hover:bg-cream hover:text-brown"
              size="lg"
            >
              Book Now
            </Button>
            <Button
              to="/contact"
              variant="outline"
              className="border-cream text-cream hover:bg-cream hover:text-brown"
              size="lg"
            >
              Ask a Question
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Nourish
