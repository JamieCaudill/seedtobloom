import { Check } from 'lucide-react'
import Button from './Button'
import clsx from 'clsx'

function ServiceCard({
  title,
  description,
  price,
  duration,
  features = [],
  bookingUrl,
  bookingText = 'Book Now',
  className,
}) {
  return (
    <div className={clsx('card flex flex-col h-full', className)}>
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-2xl font-heading font-semibold text-brown mb-2">
          {title}
        </h3>
        {duration && (
          <p className="text-sm text-taupe italic">{duration}</p>
        )}
      </div>

      {/* Price */}
      {price && (
        <div className="mb-4">
          <p className="text-3xl font-heading font-bold text-brown">
            {price}
          </p>
        </div>
      )}

      {/* Description */}
      {description && (
        <p className="text-taupe mb-6 leading-relaxed">
          {description}
        </p>
      )}

      {/* Features */}
      {features.length > 0 && (
        <ul className="space-y-3 mb-6 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <Check className="text-brown mr-2 flex-shrink-0 mt-1" size={20} />
              <span className="text-taupe">{feature}</span>
            </li>
          ))}
        </ul>
      )}

      {/* CTA */}
      {bookingUrl && (
        <Button
          variant="primary"
          href={bookingUrl}
          className="w-full"
        >
          {bookingText}
        </Button>
      )}
    </div>
  )
}

export default ServiceCard
