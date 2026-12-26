/**
 * Centralized Portfolio Data Layer (Single Source of Truth)
 *
 * Environment variables (VITE_*) are read here with safe defaults so that
 * configuration is never duplicated across UI components.
 * Note: VITE_* variables are bundled into client-side code; never place secrets here.
 */

const GITHUB_USERNAME = import.meta.env?.VITE_GITHUB_USERNAME || 'Vishee-exe'
const LEETCODE_USERNAME = import.meta.env?.VITE_LEETCODE_USERNAME || null
const SITE_URL = import.meta.env?.VITE_SITE_URL || 'https://visheshtripathi.in'

/** @type {{ fullName: string, firstName: string, displayName: string, brandName: string, title: string, education: string, university: string, academicStatus: string, location: string, email: string, professionalEmailUrl: string, portfolioUrl: string, availability: string }} */
export const personalInfo = {
  fullName: 'Vishesh Mani Tripathi',
  firstName: 'Vishesh',
  displayName: 'VISHESH',
  brandName: 'VISHESH.exe',
  title: 'Full Stack Developer',
  education: 'B.Tech in Computer Science and Engineering',
  university: 'KIIT University, Bhubaneswar',
  academicStatus: 'Second Year Undergraduate',
  location: 'Bhubaneswar, Odisha, India',
  email: 'officialvisheshtri@gmail.com',
  professionalEmailUrl:
    'mailto:officialvisheshtri@gmail.com?subject=Application%20Response&body=I%20am%20pleased%20to%20inform%20you%20that%20we%20would%20like%20to%20offer%20you%20the%20position.',
  portfolioUrl: 'https://visheshtripathi.in/',
  availability: 'BUILDING & LEARNING',
}

export const socialLinks = [
  {
    id: 'github',
    name: 'GitHub',
    url: `https://github.com/${GITHUB_USERNAME}`,
    icon: 'ri-github-fill',
    hoverColor: 'hover:text-neo-yellow',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/vishesh-mani-tripathi-4108b4273/',
    icon: 'ri-linkedin-fill',
    hoverColor: 'hover:text-neo-purple',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/vishesh._tripathi/',
    icon: 'ri-instagram-fill',
    hoverColor: 'hover:text-neo-pink',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    url: LEETCODE_USERNAME ? `https://leetcode.com/u/${LEETCODE_USERNAME}/` : null,
    icon: 'ri-code-fill',
    hoverColor: 'hover:text-neo-blue',
  },
]

export const navigation = {
  brand: personalInfo.brandName,
  links: [
    { id: 'nav-about', label: '/ABOUT', href: '#about', isCta: false },
    { id: 'nav-skills', label: '/SKILLS', href: '#skills', isCta: false },
    { id: 'nav-experience', label: '/LOGS', href: '#experience', isCta: false },
    { id: 'nav-projects', label: '/WORK', href: '#projects', isCta: false },
    { id: 'nav-contact', label: 'HIRE ME', href: '#contact', isCta: true },
  ],
}

export const hero = {
  statusLabel: 'SYSTEM STATUS: ONLINE',
  name: personalInfo.displayName,
  title: 'FULL STACK DEVELOPER',
  description: 'I build software that solves real problems.',
  techStack: 'React • Node.js • MongoDB • Java',
  primaryCta: {
    label: 'VIEW PROJECTS',
    href: '#projects',
  },
  secondaryCta: {
    label: 'DOWNLOAD CV',
    href: '/resume/Vishesh_Mani_Tripathi_Resume.pdf',
  },
  marqueeText:
    '/// OPEN FOR WORK /// FULL STACK DEVELOPMENT /// REACT.JS • NODE.JS • MONGODB /// UI/UX DESIGN /// ACCESSIBLE /// FAST /// SECURE /// ',
}

export const about = {
  heading: 'WHO AM I?',
  avatarTag: 'VISHESH_01',
  introPrefix:
    "I'm Vishesh, a Computer Science undergraduate at KIIT University and a full-stack developer passionate about building ",
  introHighlight: 'real-world products',
  introSuffix: '.',
  paragraphs: [
    "I'm Vishesh, a Computer Science undergraduate at KIIT University and a full-stack developer passionate about building real-world products.",
  ],
  supportingPoints: [
    'Full Stack & Flutter Developer Intern at Artic Skulk.',
    'Assistant Lead — Web Development at E-Labs.',
    'Web Developer at IoT Society, KIIT.',
  ],
  badges: {
    location: 'LOCATION: BHUBANESWAR, INDIA',
    status: `STATUS: ${personalInfo.availability}`,
  },
}

/**
 * Technical Skills
 * Exactly 16 skills have `featured: true` (ordered by `displayOrder` 1–16)
 * to preserve the 16-node reference grid structure.
 */
export const skills = [
  // Featured 16 (Exact Order)
  { id: 'skill-react', name: 'React.js', icon: 'ri-reactjs-line', category: 'FRONTEND', isLearning: false, featured: true, displayOrder: 1, hoverBg: 'hover:bg-white' },
  { id: 'skill-nextjs', name: 'Next.js', icon: 'ri-nextjs-line', category: 'FRAMEWORK', isLearning: true, featured: true, displayOrder: 2, hoverBg: 'hover:bg-neo-yellow' },
  { id: 'skill-js', name: 'JavaScript', icon: 'ri-javascript-line', category: 'LANGUAGE', isLearning: false, featured: true, displayOrder: 3, hoverBg: 'hover:bg-neo-blue' },
  { id: 'skill-node', name: 'Node.js', icon: 'ri-nodejs-line', category: 'RUNTIME', isLearning: false, featured: true, displayOrder: 4, hoverBg: 'hover:bg-neo-green' },
  { id: 'skill-express', name: 'Express.js', icon: 'ri-server-line', category: 'BACKEND', isLearning: false, featured: true, displayOrder: 5, hoverBg: 'hover:bg-neo-pink' },
  { id: 'skill-tailwind', name: 'Tailwind CSS', icon: 'ri-windy-line', category: 'STYLING', isLearning: false, featured: true, displayOrder: 6, hoverBg: 'hover:bg-neo-purple' },
  { id: 'skill-html5', name: 'HTML5', icon: 'ri-html5-line', category: 'MARKUP', isLearning: false, featured: true, displayOrder: 7, hoverBg: 'hover:bg-neo-orange' },
  { id: 'skill-css3', name: 'CSS3', icon: 'ri-css3-line', category: 'STYLING', isLearning: false, featured: true, displayOrder: 8, hoverBg: 'hover:bg-white' },
  { id: 'skill-mongodb', name: 'MongoDB', icon: 'ri-leaf-line', category: 'DATABASE', isLearning: false, featured: true, displayOrder: 9, hoverBg: 'hover:bg-white' },
  { id: 'skill-supabase', name: 'Supabase', icon: 'ri-flashlight-line', category: 'BACKEND', isLearning: false, featured: true, displayOrder: 10, hoverBg: 'hover:bg-neo-blue' },
  { id: 'skill-github', name: 'GitHub', icon: 'ri-github-fill', category: 'PLATFORM', isLearning: false, featured: true, displayOrder: 11, hoverBg: 'hover:bg-neo-orange' },
  { id: 'skill-git', name: 'Git', icon: 'ri-git-branch-line', category: 'VERSION CONTROL', isLearning: false, featured: true, displayOrder: 12, hoverBg: 'hover:bg-neo-yellow' },
  { id: 'skill-java', name: 'Java', icon: 'ri-cup-line', category: 'LANGUAGE', isLearning: false, featured: true, displayOrder: 13, hoverBg: 'hover:bg-neo-pink' },
  { id: 'skill-c', name: 'C', icon: 'ri-code-s-slash-line', category: 'LANGUAGE', isLearning: false, featured: true, displayOrder: 14, hoverBg: 'hover:bg-white' },
  { id: 'skill-sql', name: 'SQL', icon: 'ri-database-2-line', category: 'DATABASE QUERY', isLearning: false, featured: true, displayOrder: 15, hoverBg: 'hover:bg-neo-green' },
  { id: 'skill-flutter', name: 'Flutter', icon: 'ri-flutter-line', category: 'FRAMEWORK', isLearning: true, featured: true, displayOrder: 16, hoverBg: 'hover:bg-neo-purple' },

  // Additional Non-Featured Skills (available for future customization)
  { id: 'skill-bootstrap', name: 'Bootstrap', icon: 'ri-bootstrap-line', category: 'STYLING', isLearning: false, featured: false, displayOrder: 17, hoverBg: 'hover:bg-neo-purple' },
  { id: 'skill-rest', name: 'REST APIs', icon: 'ri-plug-line', category: 'API', isLearning: false, featured: false, displayOrder: 18, hoverBg: 'hover:bg-neo-yellow' },
  { id: 'skill-socketio', name: 'Socket.IO', icon: 'ri-broadcast-line', category: 'REALTIME', isLearning: false, featured: false, displayOrder: 19, hoverBg: 'hover:bg-neo-green' },
  { id: 'skill-oracle', name: 'Oracle SQL', icon: 'ri-database-line', category: 'DATABASE', isLearning: false, featured: false, displayOrder: 20, hoverBg: 'hover:bg-neo-red' },
  { id: 'skill-coolify', name: 'Coolify', icon: 'ri-cloud-line', category: 'OPS', isLearning: false, featured: false, displayOrder: 21, hoverBg: 'hover:bg-neo-purple' },
  { id: 'skill-vscode', name: 'VS Code', icon: 'ri-terminal-box-line', category: 'TOOLS', isLearning: false, featured: false, displayOrder: 22, hoverBg: 'hover:bg-neo-blue' },
  { id: 'skill-dart', name: 'Dart', icon: 'ri-code-line', category: 'LEARNING', isLearning: true, featured: false, displayOrder: 23, hoverBg: 'hover:bg-neo-blue' },
  { id: 'skill-firebase', name: 'Firebase', icon: 'ri-fire-line', category: 'LEARNING', isLearning: true, featured: false, displayOrder: 24, hoverBg: 'hover:bg-neo-orange' },
  { id: 'skill-aws', name: 'AWS', icon: 'ri-cloud-fill', category: 'LEARNING', isLearning: true, featured: false, displayOrder: 25, hoverBg: 'hover:bg-neo-orange' },
  { id: 'skill-dsa', name: 'Data Structures & Algorithms', icon: 'ri-node-tree', category: 'LEARNING', isLearning: true, featured: false, displayOrder: 26, hoverBg: 'hover:bg-neo-pink' },
]

export const experience = [
  {
    id: 'exp-artic-skulk',
    role: 'Full Stack & Flutter Developer Intern',
    organization: 'Artic Skulk',
    employmentType: 'Internship',
    workMode: 'Remote',
    startDate: '2026-10',
    endDate: null,
    current: true,
    displayDate: 'October 2026 – Present',
    description: null,
    responsibilities: [
      'Working on YONAS, a product developed under Artic Skulk.',
      'Contributing to full-stack web and Flutter application development.',
      'Contributing to product planning and feature development.',
      'Exploring restaurant onboarding, business engagement and product growth workflows.',
    ],
    associatedProjectIds: ['proj-yonas'],
    skills: ['Full-Stack Development', 'Flutter', 'Product Development', 'Product Strategy'],
    accentColor: 'bg-neo-yellow',
    orgTextColor: 'text-neo-yellow',
    displayOrder: 1,
  },
  {
    id: 'exp-elabs-lead',
    role: 'Assistant Lead — Web Development',
    organization: 'E-Labs, KIIT',
    employmentType: null,
    workMode: null,
    startDate: '2026-06',
    endDate: null,
    current: true,
    displayDate: 'June 2026 – Present',
    description: null,
    responsibilities: [
      'Coordinating web development activities and monitoring project progress.',
      'Mentoring probation members and supporting their technical development.',
      'Reviewing task submissions and providing technical feedback.',
      'Collaborating with the domain lead to manage team responsibilities.',
    ],
    associatedProjectIds: [],
    skills: ['Leadership', 'Team Management', 'Web Development'],
    accentColor: 'bg-neo-red',
    orgTextColor: 'text-neo-red',
    displayOrder: 2,
  },
  {
    id: 'exp-iot-kiit',
    role: 'Web Developer',
    organization: 'IoT Society, KIIT',
    employmentType: null,
    workMode: null,
    startDate: '2026-11',
    endDate: null,
    current: true,
    displayDate: 'November 2026 – Present',
    description: null,
    responsibilities: [
      'Contributing to web development initiatives.',
      'Collaborating with technical teams on web-based projects.',
    ],
    associatedProjectIds: [],
    skills: [],
    accentColor: 'bg-neo-green',
    orgTextColor: 'text-neo-green',
    displayOrder: 3,
  },
  {
    id: 'exp-gdg-kiit',
    role: 'Flutter Developer — Probation Member',
    organization: 'GDG on Campus KIIT',
    employmentType: null,
    workMode: null,
    membershipStatus: 'Probation',
    startDate: '2026-12',
    endDate: null,
    current: true,
    displayDate: 'December 2026 – Present',
    description: null,
    responsibilities: [
      'Working on the Pinout probation project.',
      'Exploring Flutter application development.',
      'Collaborating with team members on assigned development tasks.',
    ],
    associatedProjectIds: [],
    skills: ['Flutter'],
    accentColor: 'bg-neo-blue',
    orgTextColor: 'text-neo-blue',
    displayOrder: 4,
  },
  {
    id: 'exp-gssoc-2026',
    role: 'Open Source Contributor',
    organization: 'GirlScript Summer of Code (GSSoC)',
    employmentType: null,
    workMode: null,
    startDate: '2026',
    endDate: '2026',
    current: false,
    displayDate: '2026',
    description: 'Contributed to open-source projects through GirlScript Summer of Code 2026.',
    responsibilities: [],
    associatedProjectIds: [],
    skills: [],
    accentColor: 'bg-neo-pink',
    orgTextColor: 'text-neo-pink',
    displayOrder: 5,
  },
  {
    id: 'exp-elabs-dev',
    role: 'Web Developer',
    organization: 'E-Labs, KIIT',
    employmentType: null,
    workMode: null,
    startDate: '2026-03',
    endDate: '2026-06',
    current: false,
    displayDate: 'March 2026 – June 2026',
    description: null,
    responsibilities: [
      'Contributed to full-stack web development projects and technical initiatives.',
      'Developed interactive educational applications.',
      'Collaborated with the web development team.',
    ],
    associatedProjectIds: [],
    skills: ['Full-Stack Development'],
    accentColor: 'bg-neo-purple',
    orgTextColor: 'text-neo-purple',
    displayOrder: 6,
  },
]

export const codingStats = {
  primaryProvider: 'github',
  secondaryProvider: 'developerActivity', // Future option: 'leetcode'
  githubUsername: GITHUB_USERNAME,
  leetcodeUsername: LEETCODE_USERNAME,
  githubProfileUrl: `https://github.com/${GITHUB_USERNAME}`,
  githubReposUrl: `https://github.com/${GITHUB_USERNAME}?tab=repositories`,
  githubActivityUrl: `https://github.com/${GITHUB_USERNAME}?tab=overview`,
  contributionChartUrl: `https://ghchart.rshah.org/33FF57/${GITHUB_USERNAME}`,
  githubPro: {
    enabled: true,
    label: 'PRO',
  },
}

/**
 * GitHub Achievements
 * Manually maintained from confirmed public GitHub profile achievements
 * (GitHub REST API v3 does not expose profile achievements).
 */
export const githubAchievements = [
  {
    id: 'ach-pair-extraordinaire',
    identifier: 'ACHIEVEMENT_01',
    name: 'Pair Extraordinaire',
    description: 'Co-authored commits on merged pull requests.',
    image: '/images/github/pair-extraordinaire.png',
    imageAlt: 'GitHub Pair Extraordinaire achievement badge',
    unlockedDate: 'June 7',
    profileUrl: `https://github.com/${GITHUB_USERNAME}?achievement=pair-extraordinaire&tab=achievements`,
    displayOrder: 1,
    enabled: true,
  },
  {
    id: 'ach-pull-shark',
    identifier: 'ACHIEVEMENT_02',
    name: 'Pull Shark',
    description: 'Opened pull requests that have been successfully merged.',
    image: '/images/github/pull-shark.png',
    imageAlt: 'GitHub Pull Shark achievement badge',
    unlockedDate: 'June 1',
    profileUrl: `https://github.com/${GITHUB_USERNAME}?achievement=pull-shark&tab=achievements`,
    displayOrder: 2,
    enabled: true,
  },
]

export const codingProfiles = {
  github: {
    username: GITHUB_USERNAME,
    profileUrl: `https://github.com/${GITHUB_USERNAME}`,
    chartUrl: `https://ghchart.rshah.org/33FF57/${GITHUB_USERNAME}`,
    tagline: 'Open Source & Full Stack',
  },
  leetcode: {
    username: LEETCODE_USERNAME,
    profileUrl: LEETCODE_USERNAME ? `https://leetcode.com/u/${LEETCODE_USERNAME}/` : null,
    cardUrl: LEETCODE_USERNAME
      ? `https://leetcard.jacoblin.cool/${LEETCODE_USERNAME}?theme=dark&font=Ubuntu&ext=heatmap`
      : null,
    tagline: 'Problem Solver',
  },
}

export const projects = [
  {
    id: 'proj-yonas',
    title: 'YONAS',
    organization: 'Artic Skulk',
    category: 'Professional / Team Project',
    role: 'Full Stack & Flutter Developer Intern',
    developmentContext: 'Team Project — Artic Skulk',
    shortDescription:
      'A campus-focused discovery platform helping students explore street food, restaurants, nearby attractions and university campuses.',
    description:
      'A campus-focused discovery platform helping students explore street food, restaurants, nearby attractions and university campuses.',
    technologies: ['Flutter', 'Full Stack', 'Location-Based Services'],
    features: [],
    plannedFeatures: [],
    contributions: ['Flutter Development', 'Full Stack Development', 'Product Planning'],
    liveUrl: null,
    repositoryUrl: null,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.yonas.app',
    microsoftStoreUrl: null,
    figmaUrl: null,
    primaryLink: {
      type: 'playStore',
      label: 'Google Play Store',
      url: 'https://play.google.com/store/apps/details?id=com.yonas.app',
      icon: 'ri-google-play-fill',
    },
    secondaryLinks: [],
    image: '/projects/yonas.png',
    imageAlt: 'YONAS campus food and attraction discovery platform preview',
    secondaryImage: null,
    assetKey: 'yonas',
    accentHex: '#A855F7',
    status: 'Published',
    featured: true,
    displayOrder: 1,
    hoverTitleColor: 'group-hover:text-neo-purple',
  },
  {
    id: 'proj-orbital',
    title: 'Orbital',
    organization: null,
    category: 'Collaborative Development Project',
    role: null,
    developmentContext: 'Collaborative Development Project',
    shortDescription:
      'A keyboard-first project management platform for software development teams to organize tasks, track issues and manage collaborative workflows.',
    description:
      'A keyboard-first project management platform for software development teams to organize tasks, track issues and manage collaborative workflows.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    features: [],
    plannedFeatures: [],
    contributions: [],
    liveUrl: 'https://orbital-sk.vercel.app/',
    repositoryUrl: 'https://github.com/shaswat8584/Orbital',
    playStoreUrl: null,
    microsoftStoreUrl: null,
    figmaUrl: null,
    primaryLink: {
      type: 'live',
      label: 'Live Website',
      url: 'https://orbital-sk.vercel.app/',
      icon: 'ri-arrow-right-up-line',
    },
    secondaryLinks: [
      {
        id: 'orbital-github',
        type: 'github',
        label: 'GitHub Repository',
        url: 'https://github.com/shaswat8584/Orbital',
        icon: 'ri-github-fill',
      },
    ],
    image: '/projects/orbital.png',
    imageAlt: 'Orbital keyboard-first project management platform interface preview',
    secondaryImage: null,
    assetKey: 'orbital',
    accentHex: '#3B82F6',
    status: 'Live',
    featured: true,
    displayOrder: 2,
    hoverTitleColor: 'group-hover:text-neo-blue',
  },
  {
    id: 'proj-focus-fox',
    title: 'Focus Fox',
    organization: null,
    category: 'EdTech / Productivity',
    role: null,
    developmentContext: 'Individual Learning & Game Contributions',
    shortDescription:
      'A cross-platform academic productivity platform combining topic-wise previous year questions, community learning, study tools and interactive placement preparation.',
    description:
      'A cross-platform academic productivity platform combining topic-wise previous year questions, community learning, study tools and interactive placement preparation.',
    technologies: ['EdTech', 'Gamification', 'Cross-Platform'],
    features: [],
    plannedFeatures: [],
    contributions: [
      'Interactive learning games',
      'Logical reasoning challenges',
      'Placement preparation activities',
      'Switch Challenge',
      'Deductive Challenge',
    ],
    liveUrl: null,
    repositoryUrl: null,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.focusfox.app',
    microsoftStoreUrl: 'https://apps.microsoft.com/detail/9ppk11x0xqdn?hl=en-US&gl=IN',
    figmaUrl: null,
    primaryLink: {
      type: 'playStore',
      label: 'Google Play Store',
      url: 'https://play.google.com/store/apps/details?id=com.focusfox.app',
      icon: 'ri-google-play-fill',
    },
    secondaryLinks: [
      {
        id: 'focusfox-ms-store',
        type: 'microsoftStore',
        label: 'Microsoft Store',
        url: 'https://apps.microsoft.com/detail/9ppk11x0xqdn?hl=en-US&gl=IN',
        icon: 'ri-windows-fill',
      },
    ],
    image: '/projects/focusfox.png',
    imageAlt: 'Focus Fox desktop study companion dashboard',
    secondaryImage: '/projects/focusfox/mobile.webp',
    secondaryImageAlt: 'Focus Fox mobile application interface',
    assetKey: 'focusfox',
    accentHex: '#FF70A6',
    status: 'Published',
    featured: true,
    displayOrder: 3,
    hoverTitleColor: 'group-hover:text-neo-pink',
  },
  {
    id: 'proj-kiit-transit',
    title: 'KIIT Transit',
    organization: null,
    category: 'Campus Mobility',
    role: null,
    developmentContext: null,
    shortDescription:
      'A campus mobility solution designed to simplify EV transportation through vehicle tracking, route information and student-driver coordination.',
    description:
      'A campus mobility solution designed to simplify EV transportation through vehicle tracking, route information and student-driver coordination.',
    technologies: ['Campus Mobility', 'EV Tracking', 'Concept'],
    features: [],
    plannedFeatures: [
      'Live vehicle tracking',
      'Estimated arrival times',
      'Campus route information',
      'Vehicle availability',
      'Student interface',
      'Driver interface',
    ],
    contributions: [],
    liveUrl: null,
    repositoryUrl: null,
    playStoreUrl: null,
    microsoftStoreUrl: null,
    figmaUrl: null,
    primaryLink: null,
    secondaryLinks: [],
    image: '/projects/kiit-transit.png',
    imageAlt: 'KIIT Transit campus EV mobility concept artwork',
    secondaryImage: null,
    assetKey: 'kiitTransit',
    accentHex: '#FF9F1C',
    status: 'Concept',
    featured: true,
    displayOrder: 4,
    hoverTitleColor: 'group-hover:text-neo-orange',
  },
  {
    id: 'proj-switch-challenge',
    title: 'Switch Challenge',
    organization: null,
    category: 'Cognitive Assessment / Interactive Game',
    role: null,
    developmentContext: 'Independently Maintained Repository',
    shortDescription:
      'An interactive cognitive assessment game that challenges logical reasoning, pattern recognition and problem-solving through progressive levels.',
    description:
      'An interactive cognitive assessment game that challenges logical reasoning, pattern recognition and problem-solving through progressive levels.',
    technologies: ['React.js', 'JavaScript', 'Vite', 'Game Development'],
    features: [],
    plannedFeatures: [],
    contributions: [],
    liveUrl: null,
    repositoryUrl: 'https://github.com/Vishee-exe/Switch-Challenges-Game',
    playStoreUrl: null,
    microsoftStoreUrl: null,
    figmaUrl: null,
    primaryLink: {
      type: 'github',
      label: 'GitHub Repository',
      url: 'https://github.com/Vishee-exe/Switch-Challenges-Game',
      icon: 'ri-github-fill',
    },
    secondaryLinks: [],
    image: '/projects/switch-challenge.png',
    imageAlt: 'Switch Challenge illustrated game cover artwork',
    secondaryImage: null,
    assetKey: 'switchChallenge',
    accentHex: '#A855F7',
    status: 'Source Available',
    featured: true,
    displayOrder: 5,
    hoverTitleColor: 'group-hover:text-neo-purple',
  },
  {
    id: 'proj-deductive-challenge',
    title: 'Deductive Challenge',
    organization: null,
    category: 'Logical Reasoning / Interactive Game',
    role: null,
    developmentContext: 'Independently Maintained Repository',
    shortDescription:
      'A logic-based reasoning game where players analyze clues, identify relationships and derive correct conclusions through increasingly challenging levels.',
    description:
      'A logic-based reasoning game where players analyze clues, identify relationships and derive correct conclusions through increasingly challenging levels.',
    technologies: ['JavaScript', 'Logical Reasoning', 'Game Development'],
    features: [],
    plannedFeatures: [],
    contributions: [],
    liveUrl: null,
    repositoryUrl: 'https://github.com/Vishee-exe/Deductive-Challenge-Game',
    playStoreUrl: null,
    microsoftStoreUrl: null,
    figmaUrl: null,
    primaryLink: {
      type: 'github',
      label: 'GitHub Repository',
      url: 'https://github.com/Vishee-exe/Deductive-Challenge-Game',
      icon: 'ri-github-fill',
    },
    secondaryLinks: [],
    image: '/projects/deductive-challenge.png',
    imageAlt: 'Deductive Challenge illustrated game cover artwork',
    secondaryImage: null,
    assetKey: 'deductiveChallenge',
    accentHex: '#3B82F6',
    status: 'Source Available',
    featured: true,
    displayOrder: 6,
    hoverTitleColor: 'group-hover:text-neo-blue',
  },
]

export const engineeringPrinciples = [
  {
    id: 'principle-01',
    code: 'PRINCIPLE_001.log',
    title: '01. BUILD TO SOLVE',
    quote:
      "I enjoy building software that solves real problems, whether it's simplifying campus life or improving the way people work.",
    accentBg: 'bg-neo-green',
    accentBorderHover: 'hover:border-neo-green/50',
    accentText: 'text-neo-green',
  },
  {
    id: 'principle-02',
    code: 'PRINCIPLE_002.log',
    title: '02. SIMPLICITY FIRST',
    quote:
      'I believe good software should be easy to understand, easy to use, and easy to maintain.',
    accentBg: 'bg-neo-blue',
    accentBorderHover: 'hover:border-neo-blue/50',
    accentText: 'text-neo-blue',
  },
  {
    id: 'principle-03',
    code: 'PRINCIPLE_003.log',
    title: '03. LEARN BY BUILDING',
    quote:
      'The best way I learn a new technology is by building something with it, making mistakes, and improving along the way.',
    accentBg: 'bg-neo-pink',
    accentBorderHover: 'hover:border-neo-pink/50',
    accentText: 'text-neo-pink',
  },
  {
    id: 'principle-04',
    code: 'PRINCIPLE_004.log',
    title: '04. COLLABORATION',
    quote:
      'Working with different developers, contributing to open source, and sharing knowledge makes me a better engineer.',
    accentBg: 'bg-neo-purple',
    accentBorderHover: 'hover:border-neo-purple/50',
    accentText: 'text-neo-purple',
  },
]

export const contact = {
  badge: 'START A PROJECT',
  heading: "Let's Talk Code.",
  subtitle: 'Open to full-stack development roles, open-source collaboration, and impactful projects.',
  email: personalInfo.email,
  emailHref: personalInfo.professionalEmailUrl,
  location: personalInfo.location,
  submitLabel: 'TRANSMIT DATA',
}

export const seo = {
  siteUrl: SITE_URL,
  title: 'Vishesh Mani Tripathi | Full Stack & Flutter Developer',
  description:
    'Vishesh Mani Tripathi is a Full Stack and Flutter Developer at KIIT University, building web and mobile applications and contributing to open source.',
  keywords:
    'Vishesh Mani Tripathi, VISHESH.exe, Full Stack Developer, Flutter Developer, KIIT University, React, Node.js, Portfolio',
  author: personalInfo.fullName,
  ogImage: `${SITE_URL}/images/og-image-v2.jpg`,
}

/**
 * Asset Registry
 * `available` is false until the corresponding static file is added to `Portfolio/public/`.
 * UI components must check `available` (and handle image `onError`) to render clean fallbacks.
 */
export const assets = {
  avatar: {
    path: '/images/avatar.jpg',
    alt: 'Illustrated anime-style developer avatar for Vishesh Mani Tripathi',
    available: true,
    fallbackText: 'AVATAR PENDING',
  },
  resume: {
    path: '/resume/Vishesh_Mani_Tripathi_Resume.pdf',
    available: true,
    fallbackText: 'CV PENDING',
  },
  ogImage: {
    path: '/images/og-image-v2.jpg',
    available: true,
  },
  favicon: {
    path: '/favicon.svg',
    available: true,
  },
  projects: {
    yonas: { path: '/projects/yonas.png', available: true },
    orbital: { path: '/projects/orbital.png', available: true },
    focusfox: {
      path: '/projects/focusfox.png',
      secondaryPath: '/projects/focusfox/mobile.webp',
      available: true,
    },
    kiitTransit: { path: '/projects/kiit-transit.png', available: true },
    switchChallenge: { path: '/projects/switch-challenge.png', available: true },
    deductiveChallenge: { path: '/projects/deductive-challenge.png', available: true },
  },
}
