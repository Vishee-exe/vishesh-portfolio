const HEADING_VARIANTS = {
  default: 'text-5xl md:text-6xl font-black uppercase tracking-tighter text-neo-black',
  dark: 'text-5xl md:text-8xl font-black uppercase tracking-tighter text-white',
  stroke:
    'text-6xl md:text-9xl font-black uppercase tracking-tighter text-white text-stroke-black drop-shadow-[4px_4px_0_rgba(0,0,0,1)]',
}

/**
 * Reusable Section Heading with optional colored accent suffix
 */
export default function SectionHeading({
  title,
  accent,
  accentClassName = 'text-neo-green',
  variant = 'default',
  className = '',
  ...props
}) {
  const variantClass = HEADING_VARIANTS[variant] || HEADING_VARIANTS.default

  return (
    <h2 className={`${variantClass} ${className}`.trim()} {...props}>
      {title}
      {accent ? <span className={accentClassName}>{accent}</span> : null}
    </h2>
  )
}
