import { personalInfo, socialLinks } from '../../data/portfolio.js'
import SocialLink from '../common/SocialLink.jsx'

const SITEMAP_LINKS = [
  { id: 'footer-home', label: 'Home', href: '#' },
  { id: 'footer-projects', label: 'Works', href: '#projects' },
  { id: 'footer-about', label: 'About', href: '#about' },
  { id: 'footer-contact', label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-4 border-t-8 border-neo-green font-mono relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-4xl font-black mb-6">{personalInfo.displayName}.</h2>
          <p className="text-gray-400 max-w-sm">
            Designing for the future with the raw aesthetics of the past. No cookies, no trackers,
            just code.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-neo-green mb-4 border-b border-gray-700 pb-2">SITEMAP</h3>
          <ul className="space-y-2 text-gray-400">
            {SITEMAP_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="hover:text-white hover:underline decoration-neo-pink decoration-2 cursor-hover"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-neo-green mb-4 border-b border-gray-700 pb-2">SOCIALS</h3>
          <div className="flex gap-4">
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
      </div>

      <div className="text-center mt-16 pt-8 border-t border-gray-800 text-gray-500 text-sm">
        <p>
          © {new Date().getFullYear()} {personalInfo.brandName} // SYSTEM_END
        </p>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1200 240"
        className="absolute bottom-0 left-0 w-full h-auto opacity-[0.03] select-none pointer-events-none"
      >
        <text
          x="50%"
          y="210"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="220"
          fontWeight="900"
          fontFamily="Space Grotesk, sans-serif"
        >
          BRUTAL
        </text>
      </svg>
    </footer>
  )
}
