import NeoButton from '../common/NeoButton.jsx'
import NeoCard from '../common/NeoCard.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import SocialLink from '../common/SocialLink.jsx'
import SectionContainer from '../layout/SectionContainer.jsx'
import {
  assets,
  codingProfiles,
  engineeringPrinciples,
  personalInfo,
  projects,
  skills,
  socialLinks,
} from '../../data/portfolio.js'

const COLOR_SWATCHES = [
  { name: 'neo-white', hex: '#FFFDF5', bg: 'bg-neo-white', text: 'text-black' },
  { name: 'neo-black', hex: '#121212', bg: 'bg-neo-black', text: 'text-white' },
  { name: 'neo-yellow', hex: '#FBFF48', bg: 'bg-neo-yellow', text: 'text-black' },
  { name: 'neo-green', hex: '#33FF57', bg: 'bg-neo-green', text: 'text-black' },
  { name: 'neo-pink', hex: '#FF70A6', bg: 'bg-neo-pink', text: 'text-black' },
  { name: 'neo-blue', hex: '#3B82F6', bg: 'bg-neo-blue', text: 'text-white' },
  { name: 'neo-purple', hex: '#A855F7', bg: 'bg-neo-purple', text: 'text-white' },
  { name: 'neo-orange', hex: '#FF9F1C', bg: 'bg-neo-orange', text: 'text-black' },
  { name: 'neo-red', hex: '#FF2A2A', bg: 'bg-neo-red', text: 'text-white' },
  { name: 'black', hex: '#000000', bg: 'bg-black', text: 'text-white' },
  { name: 'white', hex: '#FFFFFF', bg: 'bg-white', text: 'text-black' },
]

export default function DesignSystemPreview() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="neo-section-container space-y-12">
        {/* Dev-Only Banner */}
        <header className="bg-neo-yellow neo-border-4 shadow-hard-lg p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="font-mono text-xs font-bold bg-black text-neo-green px-2 py-1 uppercase">
              PHASE 2 // DEV PREVIEW ONLY
            </span>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mt-2">
              VISHESH.exe Design System
            </h1>
          </div>
          <p className="font-mono text-sm max-w-md">
            Temporary verification page for colors, typography, borders, shadows, buttons, cards, and patterns.
          </p>
        </header>

        {/* 1. Color Swatches */}
        <section className="neo-card p-6 space-y-4">
          <h2 className="text-3xl font-black uppercase tracking-tight">01. Color Tokens</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {COLOR_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="neo-border-2 shadow-hard-sm bg-white">
                <div className={`h-20 ${swatch.bg} border-b-2 border-black flex items-end p-2`}>
                  <span className={`font-mono text-xs font-bold ${swatch.text}`}>{swatch.hex}</span>
                </div>
                <div className="p-2 font-mono text-xs font-bold">{swatch.name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Typography & Text Stroke */}
        <section className="neo-card p-6 space-y-6">
          <h2 className="text-3xl font-black uppercase tracking-tight">02. Typography &amp; Text Stroke</h2>
          <div className="space-y-4">
            <div className="bg-neo-yellow neo-border-2 p-4">
              <p className="font-mono text-xs font-bold mb-2">DISPLAY: Space Grotesk + Text Stroke</p>
              <div className="text-5xl md:text-7xl font-black uppercase leading-[0.85] tracking-tighter">
                FULL STACK <span className="text-white text-stroke-black">DEVELOPER</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="neo-border-2 p-4 bg-white">
                <p className="font-mono text-xs font-bold text-neo-blue mb-1">FONT-DISPLAY (Space Grotesk)</p>
                <p className="font-display text-xl font-bold">
                  Weights 300–800: Designing raw, high-contrast interfaces.
                </p>
              </div>
              <div className="neo-border-2 p-4 bg-white">
                <p className="font-mono text-xs font-bold text-neo-purple mb-1">FONT-MONO (JetBrains Mono)</p>
                <p className="font-mono text-sm leading-relaxed">
                  &gt;_ SYSTEM_STATUS: ONLINE | Code-first monospace readability.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Borders & Hard Shadows */}
        <section className="neo-card p-6 space-y-6">
          <h2 className="text-3xl font-black uppercase tracking-tight">03. Borders &amp; Hard Shadows</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white neo-border-2 shadow-hard-sm p-4 font-mono text-sm font-bold">
              border-2 + shadow-hard-sm (2px)
            </div>
            <div className="bg-white neo-border-2 shadow-hard p-4 font-mono text-sm font-bold">
              border-2 + shadow-hard (4px)
            </div>
            <div className="bg-white neo-border-4 shadow-hard-lg p-4 font-mono text-sm font-bold">
              border-4 + shadow-hard-lg (8px)
            </div>
            <div className="bg-white neo-border-4 shadow-hard-xl p-4 font-mono text-sm font-bold">
              border-4 + shadow-hard-xl (12px)
            </div>
          </div>
        </section>

        {/* 4. Buttons, Hover & Glitch */}
        <section className="neo-card p-6 space-y-6">
          <h2 className="text-3xl font-black uppercase tracking-tight">04. Buttons &amp; Micro-interactions</h2>
          <div className="flex flex-wrap gap-4 items-center">
            <button type="button" className="neo-btn bg-black text-white px-6 py-3 hover:bg-neo-green hover:text-black">
              PRIMARY CTA
            </button>
            <button type="button" className="neo-btn bg-neo-white text-black px-6 py-3 hover:bg-neo-pink">
              SECONDARY CTA
            </button>
            <button type="button" className="neo-btn bg-neo-yellow text-black px-6 py-3 hover:bg-neo-blue hover:text-white">
              ACCENT CTA
            </button>
            <span className="text-2xl font-black uppercase glitch-hover px-4 py-2 neo-border-2 bg-white">
              HOVER GLITCH
            </span>
          </div>
        </section>

        {/* 5. Sample Cards & Background Patterns */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-neo-light-pattern neo-border-4 shadow-hard-lg p-6 space-y-4">
            <span className="font-mono text-xs font-bold bg-black text-white px-2 py-1">
              LIGHT PATTERN (.bg-neo-light-pattern)
            </span>
            <article className="neo-card-interactive p-5">
              <h3 className="text-2xl font-black uppercase mb-2">Interactive Light Card</h3>
              <p className="font-mono text-sm text-gray-700">
                4px black border, hard shadow expanding to hard-xl on hover.
              </p>
            </article>
          </div>

          <div className="bg-neo-black text-white neo-border-4 shadow-hard-lg p-6 relative overflow-hidden space-y-4">
            <div className="bg-neo-dark-grid absolute inset-0 opacity-20 pointer-events-none" />
            <div className="relative z-10 space-y-4">
              <span className="font-mono text-xs font-bold bg-neo-green text-black px-2 py-1">
                DARK PATTERN (.bg-neo-dark-grid)
              </span>
              <div className="border-2 border-white/20 bg-black p-5">
                <h3 className="text-2xl font-black uppercase text-neo-green mb-2">Dark Terminal Card</h3>
                <p className="font-mono text-sm text-gray-300">
                  40px dark grid overlay at 20% opacity on #121212 base.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Marquee Preview */}
        <section className="neo-border-4 bg-neo-blue py-3 shadow-hard">
          <div className="marquee-container font-mono font-bold text-xl text-white">
            <div className="marquee-content">
              /// DESIGN SYSTEM VERIFIED /// NEO-BRUTALISM /// SPACE GROTESK /// JETBRAINS MONO /// HOVER TO PAUSE /// DESIGN SYSTEM VERIFIED /// NEO-BRUTALISM /// SPACE GROTESK /// JETBRAINS MONO /// HOVER TO PAUSE ///
            </div>
          </div>
        </section>

        {/* 7. Phase 3 — Reusable Components & Centralized Data Preview */}
        <SectionContainer className="neo-card p-6 space-y-8" containerClassName="space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b-2 border-black pb-4">
            <SectionHeading title="07. Data Layer" accent="_Preview" accentClassName="text-neo-blue" />
            <span className="font-mono text-xs font-bold bg-neo-yellow neo-border-2 px-3 py-1">
              SOURCE: src/data/portfolio.js ({personalInfo.brandName})
            </span>
          </div>

          {/* Reusable NeoButton & SocialLink with Disabled/Missing Fallbacks */}
          <div className="space-y-3">
            <h3 className="font-mono text-sm font-bold uppercase">
              NeoButton &amp; SocialLink (Dynamic + Disabled Fallbacks)
            </h3>
            <div className="flex flex-wrap items-center gap-4">
              <NeoButton variant="primary" href={personalInfo.portfolioUrl} target="_blank">
                LIVE SITE <i className="ri-arrow-right-up-line" aria-hidden="true" />
              </NeoButton>
              <NeoButton variant="secondary" disabled={!assets.resume.available}>
                {assets.resume.available ? 'DOWNLOAD CV' : assets.resume.fallbackText}
              </NeoButton>
              <NeoButton variant="accent" href="#projects-preview">
                SCROLL TEST
              </NeoButton>
              <div className="flex items-center gap-4 bg-black text-white px-4 py-2 neo-border-2">
                {socialLinks.map((social) => (
                  <SocialLink
                    key={social.id}
                    name={social.name}
                    href={social.url}
                    icon={social.icon}
                    hoverColor={social.hoverColor}
                  />
                ))}
              </div>
            </div>
            <p className="font-mono text-xs text-gray-600">
              LeetCode username: {codingProfiles.leetcode.username ?? 'null (gracefully disabled)'}
            </p>
          </div>

          {/* Featured Skills (16-Node Filter) */}
          <div className="space-y-3">
            <h3 className="font-mono text-sm font-bold uppercase">
              Featured Skills ({skills.filter((s) => s.featured).length} / {skills.length} total nodes)
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills
                .filter((skill) => skill.featured)
                .map((skill) => (
                  <span
                    key={skill.id}
                    className="inline-flex items-center gap-1.5 bg-neo-black text-white font-mono text-xs font-bold px-3 py-1.5 neo-border-2"
                  >
                    <i className={skill.icon} aria-hidden="true" />
                    {skill.name}
                  </span>
                ))}
            </div>
          </div>

          {/* Dynamic Projects & Missing Asset Fallback */}
          <div id="projects-preview" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <NeoCard key={project.id} variant="interactive" className="p-4 space-y-3">
                <div className="aspect-video bg-neo-black neo-border-2 flex items-center justify-center text-neo-green font-mono text-xs">
                  <span>IMAGE PENDING: {project.image}</span>
                </div>
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h4 className="text-xl font-black uppercase">{project.title}</h4>
                    {project.status ? (
                      <span className="inline-block font-mono text-[10px] font-bold bg-neo-yellow neo-border-2 px-2 py-0.5 mt-1">
                        {project.status}
                      </span>
                    ) : null}
                  </div>
                  <NeoButton
                    variant="green"
                    href={project.liveUrl}
                    target="_blank"
                    disabled={!project.liveUrl}
                    aria-label={`${project.title} live link`}
                    className="px-3 py-2"
                  >
                    <i className="ri-arrow-right-up-line" aria-hidden="true" />
                  </NeoButton>
                </div>
                <p className="font-mono text-xs text-gray-700">{project.shortDescription}</p>
                {project.technologies.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="bg-neo-black text-white font-mono text-[10px] px-2 py-0.5">
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </NeoCard>
            ))}
          </div>

          {/* Engineering Principles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {engineeringPrinciples.map((item) => (
              <NeoCard key={item.id} variant="dark" className="p-4 space-y-2">
                <div className={`font-mono text-xs font-bold ${item.accentText}`}>{item.code}</div>
                <h4 className="text-lg font-black uppercase">{item.title}</h4>
                <p className="font-mono text-xs text-gray-300">&ldquo;{item.quote}&rdquo;</p>
              </NeoCard>
            ))}
          </div>
        </SectionContainer>
      </div>
    </div>
  )
}
