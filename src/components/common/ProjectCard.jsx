import { useState } from 'react'
import { assets } from '../../data/portfolio.js'
import useScrollReveal from '../../hooks/useScrollReveal.js'

function ProjectPlaceholder({ project }) {
  const accent = project.accentHex || '#33FF57'

  return (
    <div className="w-full h-full bg-neo-black relative flex flex-col justify-between p-4 opacity-90 group-hover:opacity-100 transition-opacity select-none">
      <svg
        aria-hidden="true"
        viewBox="0 0 320 180"
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
      >
        <defs>
          <pattern id={`grid-${project.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#444" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="320" height="180" fill={`url(#grid-${project.id})`} />
        <rect x="230" y="20" width="60" height="60" fill="none" stroke={accent} strokeWidth="4" />
        <circle cx="52" cy="135" r="28" fill="none" stroke={accent} strokeWidth="4" />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-white/30 text-white bg-black">
          {project.category}
        </span>
        {project.status ? (
          <span
            className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 text-black border border-black"
            style={{ backgroundColor: accent }}
          >
            {project.status}
          </span>
        ) : null}
      </div>

      <div className="relative z-10 text-center my-auto">
        <div className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tighter text-white">
          {project.title}
        </div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mt-1">
          {project.organization ? `${project.organization} // ` : ''}
          {project.status === 'Concept' ? 'CONCEPT PREVIEW' : 'PREVIEW PENDING SCREENSHOT'}
        </p>
      </div>

      <div className="relative z-10 flex justify-between items-center font-mono text-[10px] text-gray-500">
        <span>0{project.displayOrder} // {project.image}</span>
        <span style={{ color: accent }}>[16:9]</span>
      </div>
    </div>
  )
}

export default function ProjectCard({ project, isStaggered = false }) {
  const [revealRef, isVisible] = useScrollReveal()
  const [imgError, setImgError] = useState(false)
  const [secondaryImgError, setSecondaryImgError] = useState(false)
  const [showMobilePreview, setShowMobilePreview] = useState(false)

  const assetMeta = project.assetKey ? assets.projects?.[project.assetKey] : null
  const showRealImage = Boolean(assetMeta?.available && project.image && !imgError)
  const showSecondaryImage = Boolean(
    showRealImage && project.secondaryImage && !secondaryImgError,
  )

  const primaryLink =
    project.primaryLink ||
    (project.liveUrl
      ? { type: 'live', label: 'Live Website', url: project.liveUrl, icon: 'ri-arrow-right-up-line' }
      : project.repositoryUrl
        ? { type: 'github', label: 'GitHub Repository', url: project.repositoryUrl, icon: 'ri-github-fill' }
        : project.playStoreUrl
          ? { type: 'playStore', label: 'Google Play Store', url: project.playStoreUrl, icon: 'ri-google-play-fill' }
          : null)

  const secondaryLinks = project.secondaryLinks || []

  const badgeItems =
    project.technologies?.length > 0
      ? project.technologies
      : project.plannedFeatures?.length > 0
        ? project.plannedFeatures.slice(0, 4)
        : [project.category].filter(Boolean)

  return (
    <article
      ref={revealRef}
      className={`reveal group bg-white border-4 border-black p-4 shadow-hard ${
        isStaggered ? 'mt-0 md:mt-20' : ''
      } ${isVisible ? 'active' : ''}`}
    >
      <div className="bg-black border-2 border-black aspect-video relative overflow-hidden mb-6 group-hover:shadow-none transition-all">
        {showRealImage ? (
          <>
            <picture>
              <source
                srcSet={project.image.replace(/\.(png|jpe?g)$/i, '.webp')}
                type="image/webp"
              />
              <img
                src={project.image}
                alt={project.imageAlt || `${project.title} — ${project.category}`}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                onError={() => setImgError(true)}
                className={`w-full h-full object-cover transition-opacity duration-500 ${
                  showSecondaryImage
                    ? showMobilePreview
                      ? 'opacity-0'
                      : 'opacity-90 group-hover:opacity-0 group-focus-within:opacity-0'
                    : 'opacity-80 group-hover:opacity-100'
                }`}
              />
            </picture>
            {showSecondaryImage ? (
              <>
                <img
                  src={project.secondaryImage}
                  alt={project.secondaryImageAlt || `${project.title} mobile preview`}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  onError={() => setSecondaryImgError(true)}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    showMobilePreview
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowMobilePreview((prev) => !prev)}
                  aria-pressed={showMobilePreview}
                  aria-label={`Toggle ${project.title} mobile preview`}
                  className="md:hidden absolute bottom-2 right-2 z-20 bg-neo-black/90 text-white border-2 border-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider min-h-[36px]"
                >
                  {showMobilePreview ? 'DESKTOP VIEW' : 'MOBILE VIEW'}
                </button>
              </>
            ) : null}
          </>
        ) : (
          <ProjectPlaceholder project={project} />
        )}
      </div>

      <div className="flex justify-between items-start gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {primaryLink?.url ? (
              <a href={primaryLink.url} target="_blank" rel="noopener noreferrer" className="inline-block">
                <h3
                  className={`text-3xl sm:text-4xl font-black uppercase ${project.hoverTitleColor} transition-colors glitch-hover`}
                >
                  {project.title}
                </h3>
              </a>
            ) : (
              <h3
                className={`text-3xl sm:text-4xl font-black uppercase ${project.hoverTitleColor} transition-colors glitch-hover`}
              >
                {project.title}
              </h3>
            )}
            {project.status ? (
              <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-black bg-neo-yellow text-black">
                {project.status}
              </span>
            ) : null}
          </div>

          <p className="font-mono text-sm mb-4 max-w-xs">{project.shortDescription}</p>

          <div className="flex gap-2 font-mono text-xs font-bold flex-wrap">
            {badgeItems.map((badge) => (
              <span key={badge} className="bg-neo-black text-white px-2 py-1">
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 shrink-0">
          {primaryLink?.url ? (
            <a
              href={primaryLink.url}
              target="_blank"
              rel="noopener noreferrer"
              title={primaryLink.label}
              aria-label={`${project.title} — ${primaryLink.label}`}
              className="w-12 h-12 border-2 border-black bg-neo-green flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-hover shadow-hard-sm"
            >
              <i className={`${primaryLink.icon || 'ri-arrow-right-up-line'} text-2xl`} aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              aria-disabled="true"
              title={`${project.title} link pending`}
              aria-label={`${project.title} link pending`}
              className="w-12 h-12 border-2 border-black bg-neo-green/60 flex items-center justify-center opacity-60 cursor-not-allowed shadow-hard-sm"
            >
              <i className="ri-arrow-right-up-line text-2xl" aria-hidden="true" />
            </button>
          )}

          {secondaryLinks.map((sec) => (
            <a
              key={sec.id}
              href={sec.url}
              target="_blank"
              rel="noopener noreferrer"
              title={sec.label}
              aria-label={`${project.title} — ${sec.label}`}
              className="w-12 h-10 border-2 border-black bg-neo-white flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-hover shadow-hard-sm"
            >
              <i className={`${sec.icon} text-xl`} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}
