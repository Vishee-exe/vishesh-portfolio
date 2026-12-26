export default function Marquee({
  text,
  className = 'border-b-4 border-black bg-neo-blue py-3 relative z-20',
  textClassName = 'font-mono font-bold text-2xl text-white',
}) {
  return (
    <div className={className}>
      <div className={`marquee-container ${textClassName}`}>
        <div className="marquee-content">
          <span className="shrink-0 whitespace-nowrap pr-4">{text}</span>
          <span aria-hidden="true" className="shrink-0 whitespace-nowrap pr-4">
            {text}
          </span>
        </div>
      </div>
    </div>
  )
}
