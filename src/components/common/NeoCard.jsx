const CARD_VARIANTS = {
  default: 'neo-card',
  interactive: 'neo-card-interactive',
  dark: 'bg-black border-4 border-white/20 text-white shadow-[8px_8px_0_rgba(0,0,0,1)]',
}

/**
 * Reusable Neo-Brutalist Card Container
 */
export default function NeoCard({
  children,
  variant = 'default',
  as = 'div',
  className = '',
  ...props
}) {
  const Tag = as
  const variantClass = CARD_VARIANTS[variant] || CARD_VARIANTS.default

  return (
    <Tag className={`${variantClass} ${className}`.trim()} {...props}>
      {children}
    </Tag>
  )
}
