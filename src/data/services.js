// Consultation packages data

export const consultationPackages = [
  {
    id: 'initial-consultation',
    title: 'Initial 1:1 Consultation',
    duration: '75 minutes',
    price: '£150',
    priceUSD: '$200',
    description: 'A deep dive into your symptoms, diet, lifestyle, habits, family and medical history, stress levels, environment, relationships, and emotional wellbeing.',
    features: [
      'Detailed personalised plan',
      'Health analysis',
      'Nutritional guidance',
      'Herbal support',
      'Supplementation recommendations',
      'Lifestyle practices',
    ],
    bookingUrl: 'https://seedtobloom.setmore.com',
  },
  {
    id: 'follow-up-consultation',
    title: 'Follow-Up Session',
    duration: '45 minutes',
    price: '£80',
    priceUSD: '$105',
    description: 'Review progress, discuss symptom changes, and adjust protocols as your body responds.',
    features: [
      'Progress review',
      'Symptom assessment',
      'Protocol adjustments',
      'Ongoing guidance',
    ],
    bookingUrl: 'https://seedtobloom.setmore.com',
  },
  {
    id: 'package-3-months',
    title: '3-Month Package',
    duration: '3 sessions',
    price: '£450',
    priceUSD: '$590',
    description: 'Comprehensive support over three months with regular check-ins and personalised resources.',
    features: [
      'Initial consultation (75 min)',
      'Two follow-up consultations (45 min each)',
      'Weekly email/WhatsApp check-ins',
      'Personalised recipes and meal ideas',
      'Lifestyle resources',
    ],
    bookingUrl: 'https://seedtobloom.setmore.com',
  },
  {
    id: 'package-6-months',
    title: '6-Month Package',
    duration: '6 sessions',
    price: '£850',
    priceUSD: '$1,120',
    description: 'Intensive support for lasting transformation with deeper accountability and adaptive pacing.',
    features: [
      'Initial consultation (75 min)',
      'Five follow-up consultations (45 min each)',
      'Ongoing weekly support between sessions',
      'Personalised meal plans and recipes',
      'Lifestyle practices',
      'Deeper accountability with adaptive pacing',
    ],
    bookingUrl: 'https://seedtobloom.setmore.com',
  },
]

// Additional services (if applicable)
export const additionalServices = {
  privateCook: {
    title: 'Private Cook Services',
    description: 'Personalised meal preparation services bringing holistic nutrition into your home.',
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
