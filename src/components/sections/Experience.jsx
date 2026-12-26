import { experience, projects } from '../../data/portfolio.js'
import ExperienceCard from '../common/ExperienceCard.jsx'

const TIMELINE_COLORS = [
  { bg: 'bg-neo-yellow', text: 'text-neo-yellow' },
  { bg: 'bg-neo-red', text: 'text-neo-red' },
  { bg: 'bg-neo-green', text: 'text-neo-green' },
  { bg: 'bg-neo-blue', text: 'text-neo-blue' },
  { bg: 'bg-neo-pink', text: 'text-neo-pink' },
  { bg: 'bg-neo-purple', text: 'text-neo-purple' },
]

export default function Experience() {
  const orderedExperience = [...experience].sort((a, b) => a.displayOrder - b.displayOrder)

  return (
    <section id="experience" className="py-24 px-4 max-w-7xl mx-auto scroll-mt-20">
      <h2 className="text-3xl sm:text-5xl md:text-8xl font-black uppercase mb-12 tracking-tighter text-center">
        Experience<span className="text-neo-red">_Log</span>
      </h2>

      <div className="relative border-l-4 border-black ml-4 md:ml-10 space-y-12">
        {orderedExperience.map((item, index) => {
          const linkedProjects = (item.associatedProjectIds || [])
            .map((id) => projects.find((proj) => proj.id === id))
            .filter(Boolean)

          return (
            <ExperienceCard
              key={item.id}
              item={item}
              linkedProjects={linkedProjects}
              colorScheme={TIMELINE_COLORS[index % TIMELINE_COLORS.length]}
            />
          )
        })}
      </div>
    </section>
  )
}
