// Courses data
// Note: Update with actual course information or set to "coming soon"

export const courses = [
  {
    id: 'nourish',
    title: 'Nourish: A Winter Wellness Retreat',
    description: 'Learn the fundamentals of holistic nutrition and how to nourish your body naturally.',
    duration: '8 weeks',
    format: 'Online',
    price: '£120 - £180',
    status: 'available',
    features: [
      'Weekly live sessions',
      'Recipe guides and meal plans',
      'Access to private community',
      'Lifetime access to materials',
    ],
    bookingUrl: '/nourish',
  }
]

export const isCourseComingSoon = courses.every(course => course.status === 'coming-soon')
