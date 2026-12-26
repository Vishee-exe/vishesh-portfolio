import { useState } from 'react'
import { about, assets } from '../../data/portfolio.js'
import useScrollReveal from '../../hooks/useScrollReveal.js'

export default function About() {
  const [imgError, setImgError] = useState(false)
  const [isColorized, setIsColorized] = useState(false)
  const [avatarRef, isAvatarVisible] = useScrollReveal()
  const [contentRef, isContentVisible] = useScrollReveal()
  const showImage = assets.avatar.available && !imgError

  return (
    <section
      id="about"
      className="py-24 px-4 max-w-7xl mx-auto border-x-4 border-black bg-white my-12 shadow-hard-lg scroll-mt-24"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div
          ref={avatarRef}
          className={`md:col-span-4 reveal ${isAvatarVisible ? 'active' : ''}`}
        >
          <div className="aspect-square bg-gray-200 border-4 border-black relative shadow-hard overflow-hidden group">
            {showImage ? (
              <picture>
                <source
                  srcSet={assets.avatar.path.replace(/\.(png|jpe?g)$/i, '.webp')}
                  type="image/webp"
                />
                <img
                  src={assets.avatar.path}
                  alt={assets.avatar.alt}
                  width={736}
                  height={736}
                  decoding="async"
                  onError={() => setImgError(true)}
                  onClick={() => setIsColorized((prev) => !prev)}
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    isColorized ? 'grayscale-0' : 'grayscale group-hover:grayscale-0'
                  }`}
                />
              </picture>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-neo-black text-neo-green font-mono text-sm">
                {assets.avatar.fallbackText}
              </div>
            )}
            <span className="absolute top-2 left-2 bg-neo-red text-white px-2 font-mono text-xs border border-black z-10">
              {about.avatarTag}
            </span>
          </div>
        </div>

        <div
          ref={contentRef}
          className={`md:col-span-8 flex flex-col justify-center reveal ${isContentVisible ? 'active' : ''}`}
        >
          <h2 className="text-6xl font-black uppercase mb-6">{about.heading}</h2>

          <p className="font-mono text-xl leading-relaxed mb-6">
            {about.introPrefix}
            <span className="bg-neo-yellow px-1 border border-black whitespace-nowrap">
              {about.introHighlight}
            </span>
            {about.introSuffix}
          </p>

          <p className="font-mono text-lg mb-8 text-gray-600 border-l-4 border-neo-purple pl-4">
            {about.supportingPoints.map((point, index) => (
              <span key={point}>
                &gt; {point}
                {index < about.supportingPoints.length - 1 ? <br /> : null}
              </span>
            ))}
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="bg-neo-black text-white px-4 py-2 font-mono text-sm border-2 border-transparent">
              📍 {about.badges.location}
            </div>
            {about.badges.status ? (
              <div className="bg-neo-green text-black px-4 py-2 font-mono text-sm border-2 border-black">
                🟢 {about.badges.status}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
