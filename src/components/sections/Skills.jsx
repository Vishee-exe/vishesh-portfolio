import { skills } from '../../data/portfolio.js'
import SkillCell from '../common/SkillCell.jsx'

export default function Skills() {
  const featuredSkills = skills
    .filter((skill) => skill.featured)
    .sort((a, b) => a.displayOrder - b.displayOrder)

  return (
    <section
      id="skills"
      className="py-20 bg-neo-black text-neo-white border-y-4 border-black relative overflow-hidden scroll-mt-20"
    >
      <div aria-hidden="true" className="bg-neo-dark-grid absolute inset-0 opacity-20" />

      <div className="max-w-[1400px] mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b-4 border-white pb-4">
          <h2 className="text-6xl md:text-8xl font-black uppercase text-white tracking-tighter">
            TECH<span className="text-neo-green">_STACK</span>
          </h2>
          <div className="flex items-center gap-2 mb-2 md:mb-4">
            <div aria-hidden="true" className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <p className="font-mono text-neo-green text-sm font-bold">/// SYSTEM_OPTIMIZED</p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center md:justify-start">
          {featuredSkills.map((skill) => (
            <SkillCell key={skill.id} skill={skill} />
          ))}
        </div>

        <div className="border-t-4 border-white mt-8 pt-4 flex justify-between font-mono text-xs text-gray-500">
          <span>TOTAL_NODES: {featuredSkills.length}</span>
          <span>MEMORY_USAGE: 128MB</span>
        </div>
      </div>
    </section>
  )
}
