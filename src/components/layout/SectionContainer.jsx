/**
 * Reusable Layout Container for portfolio sections
 */
export default function SectionContainer({
  id,
  as = 'section',
  className = '',
  containerClassName = '',
  children,
  ...props
}) {
  const Tag = as

  return (
    <Tag id={id} className={className} {...props}>
      <div className={`neo-section-container ${containerClassName}`.trim()}>{children}</div>
    </Tag>
  )
}
