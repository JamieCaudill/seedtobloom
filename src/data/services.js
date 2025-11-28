// Consultation packages data
// Note: Update booking URLs with actual Setmore links

export const consultationPackages = [
  {
    id: 'initial-consultation',
    title: 'Initial Consultation',
    duration: '90 minutes',
    price: '£120',
    description: 'A comprehensive initial assessment to understand your health history, current concerns, and nutritional needs. Includes a personalized nutrition plan.',
    features: [
      'In-depth health history review',
      'Nutritional assessment and analysis',
      'Personalized nutrition plan',
      'Supplement recommendations (if needed)',
      'Follow-up email support',
    ],
    bookingUrl: 'https://setmore.com/bookingpage/seedtobloomnutrition', // Update with actual URL
  },
  {
    id: 'follow-up-consultation',
    title: 'Follow-Up Consultation',
    duration: '60 minutes',
    price: '£80',
    description: 'Review progress, adjust your nutrition plan, and address any new concerns or questions.',
    features: [
      'Progress review and assessment',
      'Plan adjustments and refinements',
      'Ongoing support and guidance',
      'Q&A session',
    ],
    bookingUrl: 'https://setmore.com/bookingpage/seedtobloomnutrition',
  },
  {
    id: 'package-3-months',
    title: '3-Month Support Package',
    duration: '4 sessions',
    price: '£360',
    description: 'Comprehensive support over three months including initial consultation and three follow-ups.',
    features: [
      '1 initial consultation (90 min)',
      '3 follow-up consultations (60 min each)',
      'Email support between sessions',
      'Recipe and meal plan guidance',
      'Progress tracking and adjustments',
    ],
    bookingUrl: 'https://setmore.com/bookingpage/seedtobloomnutrition',
  },
  {
    id: 'package-6-months',
    title: '6-Month Transformation Package',
    duration: '7 sessions',
    price: '£680',
    description: 'Intensive support for lasting transformation with regular check-ins and comprehensive guidance.',
    features: [
      '1 initial consultation (90 min)',
      '6 follow-up consultations (60 min each)',
      'Unlimited email support',
      'Customized meal plans and recipes',
      'Supplement protocol (if needed)',
      'Progress tracking and regular adjustments',
    ],
    bookingUrl: 'https://setmore.com/bookingpage/seedtobloomnutrition',
  },
]

// Additional services (if applicable)
export const additionalServices = {
  privateCook: {
    title: 'Private Cook Services',
    description: 'Personalized meal preparation services bringing holistic nutrition into your home.',
    features: [
      'Customized meal planning',
      'Fresh, wholesome ingredients',
      'Dietary restrictions accommodated',
      'Meal prep and batch cooking',
      'Special event catering',
    ],
    contactRequired: true,
  },
}
