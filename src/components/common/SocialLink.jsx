/**
 * Reusable Social Icon Link with graceful fallback when `href` is missing/disabled
 */
export default function SocialLink({
  name,
  href,
  icon,
  hoverColor = 'hover:text-neo-yellow',
  disabled = false,
  className = '',
  ...props
}) {
  const isDisabled = disabled || !href

  if (isDisabled) {
    return (
      <span
        aria-disabled="true"
        title={`${name} link pending`}
        className={`inline-flex items-center justify-center text-2xl opacity-50 cursor-not-allowed ${className}`.trim()}
        {...props}
      >
        <i className={icon} aria-hidden="true" />
        <span className="sr-only">{name} (unavailable)</span>
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      className={`inline-flex items-center justify-center text-2xl transition-colors cursor-hover ${hoverColor} ${className}`.trim()}
      {...props}
    >
      <i className={icon} aria-hidden="true" />
    </a>
  )
}
