import useScrollReveal from '../../hooks/useScrollReveal.js'

function formatExperienceDate(item) {
  if (item.displayDate) return item.displayDate
  if (item.startDate && item.current) return `${item.startDate} – Present`
  if (item.startDate && item.endDate) return `${item.startDate} – ${item.endDate}`
  return item.startDate || 'DATE PENDING'
}

/**
 * Single Neo-Brutalist timeline card for Experience_Log
 */
export default function ExperienceCard({ item, linkedProjects = [], colorScheme }) {
  const [revealRef, isVisible] = useScrollReveal()
  const dateLabel = formatExperienceDate(item)
  const accentColor = colorScheme?.bg || item.accentColor
  const orgTextColor = colorScheme?.text || item.orgTextColor
  const needsDarkHighlight =
    orgTextColor === 'text-neo-yellow' || orgTextColor === 'text-neo-green'

  const metadataParts = [
    item.employmentType,
    item.workMode,
    ...linkedProjects.map((proj) => `Project: ${proj.title}`),
  ].filter(Boolean)

  return (
    <div ref={revealRef} className={`reveal relative pl-8 md:pl-16 ${isVisible ? 'active' : ''}`}>
      <div
        aria-hidden="true"
        className={`absolute -left-[14px] top-2 w-6 h-6 ${accentColor} border-4 border-black`}
      />

      <div className="bg-white border-4 border-black p-6 shadow-hard hover:shadow-hard-xl transition-all">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b-2 border-dashed border-gray-300 pb-4 mb-4">
          <h3 className="text-2xl sm:text-3xl font-black uppercase">{item.role}</h3>
          <span className="font-mono font-bold bg-neo-black text-white px-2 py-1 text-sm shrink-0">
            {dateLabel}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
          <p
            className={`font-mono text-xl ${orgTextColor} font-bold ${
              needsDarkHighlight ? 'bg-neo-black px-2 py-0.5 inline-block' : ''
            }`.trim()}
          >
            @ {item.organization.toUpperCase()}
          </p>
          {metadataParts.length > 0 ? (
            <span className="font-mono text-xs font-bold text-gray-600 uppercase">
              [{metadataParts.join(' • ')}]
            </span>
          ) : null}
        </div>

        {item.description ? (
          <p className="font-mono text-gray-700">{item.description}</p>
        ) : null}

        {item.responsibilities?.length > 0 ? (
          <ul className="list-disc list-inside font-mono text-gray-700 space-y-1">
            {item.responsibilities.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  )
}
