// Courses data
// Note: Update with actual course information or set to "coming soon"

export const courses = [
  {
    id: 'foundations-of-nutrition',
    title: 'Foundations of Holistic Nutrition',
    description: 'Learn the fundamentals of holistic nutrition and how to nourish your body naturally.',
    duration: '8 weeks',
    format: 'Online',
    price: 'Coming Soon',
    status: 'coming-soon',
    features: [
      'Weekly live sessions',
      'Recipe guides and meal plans',
      'Access to private community',
      'Lifetime access to materials',
    ],
    bookingUrl: null,
  },
  {
    id: 'herbal-medicine',
    title: 'Introduction to Herbal Medicine',
    description: 'Discover the power of herbs for health and wellness in everyday life.',
    duration: '6 weeks',
    format: 'Online',
    price: 'Coming Soon',
    status: 'coming-soon',
    features: [
      'Herb identification and uses',
      'DIY herbal preparations',
      'Safety and contraindications',
      'Practical applications',
    ],
    bookingUrl: null,
  },
]

export const isCourseComingSoon = courses.every(course => course.status === 'coming-soon')
