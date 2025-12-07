import Button from './Button'
import clsx from 'clsx'

function Hero({
  title,
  subtitle,
  image,
  cta,
  overlay = true,
  minHeight = 'min-h-[400px] md:min-h-[500px]',
  className,
  contentPosition = 'center',
}) {
  return (
    <div className={clsx('relative', minHeight, className)}>
      {/* Background Image */}
      {image && (
        <div className="absolute inset-0 z-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          {overlay && (
            <div className="absolute inset-0 bg-black bg-opacity-30"></div>
          )}
        </div>
      )}

      {/* Content */}
      <div className={clsx(
        'absolute inset-0 z-10 flex justify-center',
        contentPosition === 'center' && 'items-center',
        contentPosition === 'bottom' && 'items-end pb-12'
      )}>
        <div className="text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          {title && (
            <h1
              className={clsx(
                'mb-4 font-heading font-semibold italic',
                image ? 'text-white' : 'text-brown'
              )}
            >
              {title}
            </h1>
          )}

          {subtitle && (
            <p
              className={clsx(
                'text-lg md:text-xl lg:text-2xl mb-8 leading-relaxed',
                image ? 'text-white' : 'text-taupe'
              )}
            >
              {subtitle}
            </p>
          )}

          {cta && (
            <Button
              variant={cta.variant || 'primary'}
              size="lg"
              href={cta.href}
              to={cta.to}
            >
              {cta.text}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Hero
