import { useState } from 'react'

/**
 * Lightweight SVG 30-day public GitHub activity bar graph with orange terminal accents.
 */
export default function ActivityGraph({ series = [], status, error }) {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  if (status === 'loading') {
    return (
      <div className="h-32 flex items-center justify-center font-mono text-xs text-neo-orange/70">
        LOADING PUBLIC ACTIVITY...
      </div>
    )
  }

  if (status === 'error' || status === 'offline' || status === 'rate-limited') {
    return (
      <div className="h-32 flex flex-col items-center justify-center text-center px-3 font-mono text-xs text-neo-orange/80">
        <span>ACTIVITY STREAM UNAVAILABLE</span>
        <span className="text-[10px] text-gray-500 mt-1">{error || 'Unable to load public events'}</span>
      </div>
    )
  }

  const maxCount = Math.max(...series.map((d) => d.count), 1)
  const hasAnyActivity = series.some((d) => d.count > 0)

  if (status === 'empty' || !hasAnyActivity) {
    return (
      <div className="h-32 flex flex-col items-center justify-center text-center px-3 font-mono text-xs text-gray-400">
        <span>NO RECENT PUBLIC EVENTS IN SAMPLE</span>
        <span className="text-[10px] text-gray-600 mt-1">
          GitHub public events window returned 0 recent events.
        </span>
      </div>
    )
  }

  const activePoint = hoveredIndex !== null ? series[hoveredIndex] : null
  const width = 300
  const height = 96
  const barWidth = 7
  const gap = 3

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center font-mono text-[9px] text-neo-orange/80 uppercase">
        <span>RECENT 30-DAY PUBLIC ACTIVITY</span>
        <span>
          {activePoint ? `${activePoint.label}: ${activePoint.count} events` : `PEAK: ${maxCount}/DAY`}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Recent 30-day public GitHub activity bar chart"
        className="w-full h-28 overflow-visible"
      >
        {series.map((day, idx) => {
          const barHeight = day.count > 0 ? Math.max(8, Math.round((day.count / maxCount) * (height - 8))) : 3
          const x = idx * (barWidth + gap)
          const y = height - barHeight
          const isHovered = hoveredIndex === idx

          return (
            <g
              key={day.date}
              tabIndex={0}
              aria-label={`${day.label}: ${day.count} public events`}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setHoveredIndex((prev) => (prev === idx ? null : idx))}
              onFocus={() => setHoveredIndex(idx)}
              onBlur={() => setHoveredIndex(null)}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={
                  day.count === 0
                    ? '#262626'
                    : isHovered
                      ? '#FBFF48'
                      : '#FF9F1C'
                }
                opacity={day.count === 0 ? 0.8 : isHovered ? 1 : 0.85}
              >
                <title>{`${day.label} (${day.date}): ${day.count} public events`}</title>
              </rect>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
