import clsx from 'clsx'

function TestimonialCard({ quote, author, location, image, className }) {
  return (
    <div className={clsx('card', className)}>
      {/* Quote */}
      <blockquote className="mb-4">
        <p className="text-lg italic text-taupe leading-relaxed">
          "{quote}"
        </p>
      </blockquote>

      {/* Author */}
      <div className="flex items-center">
        {image && (
          <img
            src={image}
            alt={author}
            className="w-12 h-12 rounded-full object-cover mr-4"
          />
        )}
        <div>
          <p className="font-semibold text-brown">{author}</p>
          {location && (
            <p className="text-sm text-taupe">{location}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default TestimonialCard
