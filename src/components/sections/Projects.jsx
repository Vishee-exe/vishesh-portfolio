import { codingStats, projects } from '../../data/portfolio.js'
import ProjectCard from '../common/ProjectCard.jsx'

export default function Projects() {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .sort((a, b) => a.displayOrder - b.displayOrder)

  return (
    <section
      id="projects"
      className="py-24 bg-neo-yellow border-t-4 border-black px-4 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl sm:text-6xl md:text-9xl font-black mb-16 uppercase tracking-tighter text-white drop-shadow-[4px_4px_0_rgba(0,0,0,1)] text-stroke-black">
          Selected Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              isStaggered={index % 2 === 1}
            />
          ))}
        </div>

        <div className="text-center mt-24">
          <a
            href={codingStats.githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-neo-black text-white px-8 sm:px-12 py-5 font-bold font-mono text-lg sm:text-xl hover:bg-neo-white hover:text-black border-4 border-black transition-all shadow-hard hover:shadow-none cursor-hover"
          >
            VIEW ALL REPOS ON GITHUB
          </a>
        </div>
      </div>
    </section>
  )
}
