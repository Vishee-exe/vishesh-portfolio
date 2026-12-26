const VARIANT_CLASSES = {
  primary: 'bg-black text-white hover:bg-neo-green hover:text-black',
  secondary: 'bg-neo-white text-black hover:bg-neo-pink hover:text-black',
  accent: 'bg-neo-yellow text-black hover:bg-neo-blue hover:text-white',
  blue: 'bg-neo-blue text-white hover:bg-neo-black hover:text-white',
  green: 'bg-neo-green text-black hover:bg-black hover:text-white',
}

/**
 * Reusable Neo-Brutalist Button / Link
 * Automatically renders <a> when `href` is provided and not disabled;
 * otherwise renders a native <button> (or disabled state).
 */
export default function NeoButton({
  children,
  variant = 'primary',
  href,
  disabled = false,
  type = 'button',
  target,
  rel,
  className = '',
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  const disabledClass = disabled
    ? 'opacity-50 cursor-not-allowed pointer-events-none shadow-none'
    : 'cursor-hover'
  const baseClass = `neo-btn inline-flex items-center justify-center gap-2 px-6 py-3 ${variantClass} ${disabledClass} ${className}`.trim()

  if (href && !disabled) {
    const safeRel = target === '_blank' ? rel || 'noopener noreferrer' : rel
    return (
      <a href={href} target={target} rel={safeRel} className={baseClass} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} disabled={disabled} aria-disabled={disabled || undefined} className={baseClass} {...props}>
      {children}
    </button>
  )
}
