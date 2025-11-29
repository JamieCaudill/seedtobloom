import { motion } from 'framer-motion'
import Button from '../components/common/Button'

function Landing() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/images/about/d818175b2014f41e7383baa3c28bb048.jpg"
          alt="Beautiful garden flowers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
      >
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white mb-6 drop-shadow-lg">
          Seed to Bloom Nutrition
        </h1>
        <p className="text-2xl md:text-3xl font-heading italic text-white mb-12 drop-shadow-lg">
          Weaving together food, herbs and lifestyle for holistic wellness
        </p>
        <Button
          to="/home"
          variant="primary"
          size="lg"
          className="shadow-xl hover:shadow-2xl"
        >
          Learn More
        </Button>
      </motion.div>
    </div>
  )
}

export default Landing
