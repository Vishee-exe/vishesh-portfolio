const ACCENT_STYLES = {
  green: {
    border: 'border-neo-green/30 hover:border-neo-green',
    shadow: 'shadow-[4px_4px_0_rgba(51,255,87,0.1)]',
    label: 'text-neo-green',
  },
  orange: {
    border: 'border-neo-orange/30 hover:border-neo-orange',
    shadow: 'shadow-[4px_4px_0_rgba(255,159,28,0.1)]',
    label: 'text-neo-orange',
  },
}

/**
 * Reusable 2x2 terminal metric tile for CodingStats cards.
 */
export default function StatBox({ label, value, accent = 'green', valueClassName = 'text-3xl' }) {
  const styles = ACCENT_STYLES[accent] || ACCENT_STYLES.green

  return (
    <div
      className={`border-2 ${styles.border} bg-neo-black/60 p-4 relative group overflow-hidden transition-colors ${styles.shadow}`}
    >
      <div className={`text-[9px] font-mono ${styles.label} mb-1 uppercase tracking-widest opacity-70`}>
        {label}
      </div>
      <div className={`text-white font-black tracking-tighter ${valueClassName}`}>
        {value ?? '--'}
      </div>
    </div>
  )
}
