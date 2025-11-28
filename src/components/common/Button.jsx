import { Link } from 'react-router-dom'
import clsx from 'clsx'

function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  onClick,
  className,
  type = 'button',
  ...props
}) {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-body font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2'

  const variantClasses = {
    primary: 'bg-brown text-cream hover:bg-brown-dark focus:ring-brown',
    secondary: 'bg-taupe text-cream hover:opacity-90 focus:ring-taupe',
    outline: 'border-2 border-brown text-brown hover:bg-brown hover:text-cream focus:ring-brown',
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const classes = clsx(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  )

  // External link
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    )
  }

  // Internal link (React Router)
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  // Regular button
  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
