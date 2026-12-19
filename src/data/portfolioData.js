export const PROFILE = {
  name: 'Kuznets Zachary C. Calleja',
  shortName: 'Kuznets Calleja',
  monogram: 'KZC',
  role: 'Full-Stack Web Developer',
  location: 'Pateros City, Philippines',
  coordinates: '14.54° N // 121.06° E',
  phone: '0968-310-7893',
  email: 'kuznets.calleja@gmail.com',
  github: 'https://github.com/Zachary19c',
  linkedin: 'https://www.linkedin.com/in/kuznets-zachary-calleja-0b6419370/',
  resumePath: '/Kuznets_Calleja_Resume.pdf',
  summary:
    'Detail-oriented Information Technology student at the University of Makati building secure, responsive web applications with React, Next.js, TypeScript, Laravel, MySQL, and Supabase.',
};

export const PROJECTS = [
  {
    id: 'diagnosecure',
    branch: 'BRANCH 01',
    period: 'March – May 2026',
    role: 'Lead Developer',
    title: 'DiagnoSecure+',
    category: 'Healthcare LIMS',
    liveUrl: 'https://www.sgdiagnosticslab.online/',
    image: '/projects/diagnosecure.jpg',
    imageAlt: 'DiagnoSecure+ laboratory services web platform landing page',
    domainLabel: 'sgdiagnosticslab.online',
    summary:
      'Laboratory information management system unifying appointment scheduling, payment processing, automated diagnostic workflows, and secure staff and patient authentication.',
    stack: ['React', 'Next.js', 'TypeScript', 'Supabase'],
    bullets: [
      'Developed DiagnoSecure, a laboratory information management system using React, Next.js, TypeScript, and Supabase.',
      'Implemented appointment scheduling, payment processing, and laboratory workflow automation.',
      'Built secure authentication and data management features for laboratory staff and patients.',
    ],
    queueItems: [
      {
        title: 'Complete Blood Count (CBC)',
        meta: '09:30 AM · Payment Verified · Supabase Auth',
        status: 'paid',
        badge: 'PAID',
      },
      {
        title: 'Lipid Profile Panel',
        meta: '10:15 AM · Sample Logged · Lab Workflow',
        status: 'lab',
        badge: 'IN LAB',
      },
      {
        title: 'Fasting Blood Sugar',
        meta: '11:00 AM · Confirmed Slot · Patient Portal',
        status: 'paid',
        badge: 'READY',
      },
    ],
  },
  {
    id: 'umatter',
    branch: 'BRANCH 02',
    period: 'Oct – Dec 2025',
    role: 'Lead Developer',
    title: 'UMatter',
    category: 'Mental Health + Gemini AI',
    liveUrl: 'https://guidanceappointmentproject.onrender.com/',
    image: '/projects/umatter.jpg',
    imageAlt: 'UMatter University of Makati mental health platform landing page',
    domainLabel: 'guidanceappointmentproject.onrender.com',
    summary:
      'Full-stack mental health support platform featuring structured role-based routing (students, counselors, admins), custom email verification, transactional scheduling, daily mood tracking, and a Gemini 1.5 Flash conversational chatbot.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript', 'Gemini API'],
    bullets: [
      'Engineered a secure, full-stack mental health support web application with structured role-based routing for students, counselors, and system administrators.',
      'Designed and integrated a secure user authentication system complete with custom email verification and notification flows.',
      'Implemented a relational MySQL database schema to handle transactional counselor appointment scheduling and daily mood tracking features.',
      'Integrated the Gemini AI API (Gemini 1.5 Flash) to build an interactive, responsive conversational chatbot that provides guided resources and immediate counselor routing during high-risk scenarios.',
    ],
    rbacScopes: {
      student: {
        label: 'STUDENT',
        headline: 'Gemini 1.5 Flash Guidance Assistant',
        detail:
          'Provides guided wellness resources, logs daily mood entries into MySQL, and automatically routes high-risk conversations directly to available campus counselors.',
        tag: 'AI TRIAGE ACTIVE',
      },
      counselor: {
        label: 'COUNSELOR',
        headline: 'Transactional Appointment Queue',
        detail:
          'Manages verified student consultation bookings, receives priority high-risk routing alerts, and reviews longitudinal mood check-ins cleanly.',
        tag: 'QUEUE SYNCED',
      },
      admin: {
        label: 'ADMIN',
        headline: 'RBAC Governance & Email Verification',
        detail:
          'Controls structured role-based routing across students and counselors, oversees custom email verification tokens, and monitors notification flows.',
        tag: '3-ROLE RBAC',
      },
    },
  },
  {
    id: 'makati',
    branch: 'BRANCH 03',
    period: 'Apr 2025',
    role: 'Frontend Developer',
    title: 'Makati Heritage Portal',
    category: 'Cultural Web Archive',
    liveUrl: 'https://makatiheritagewebportal.vercel.app/',
    image: '/projects/makati-heritage.jpg',
    imageAlt: 'Makati Heritage Portal cultural web archive hero page',
    domainLabel: 'makatiheritagewebportal.vercel.app',
    summary:
      'Responsive cultural archive cataloging historical sites and heritage records across all 23 barangays in Makati City, engineered with fluid layouts and structured Git feature-branch workflows.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Responsive Design', 'Git'],
    bullets: [
      'Developed a responsive web application to archive and display historical sites and cultural heritage data across 23 barangays in Makati City.',
      'Created fluid layouts and interactive user interfaces using responsive design patterns, ensuring a clean user experience across mobile and desktop viewports.',
      'Utilized Git for collaborative version control and structured feature-branch code merges throughout the development lifecycle.',
    ],
    barangays: [
      { name: 'POBLACION', landmark: 'Sts. Peter & Paul Church', era: '17th Century' },
      { name: 'GUADALUPE VIEJO', landmark: 'Nuestra Señora de Gracia', era: 'Colonial Stone' },
      { name: 'SAN LORENZO', landmark: 'Cultural Archive District', era: 'Modern Heritage' },
      { name: '23 BARANGAYS', landmark: 'Fluid Desktop & Mobile UI', era: 'Responsive Grid' },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    code: '01 / Languages',
    category: 'frontend',
    items: ['PHP', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    code: '02 / Frontend',
    category: 'frontend',
    items: ['React', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    code: '03 / Backend & Databases',
    category: 'backend',
    items: ['Laravel', 'REST APIs', 'MySQL', 'PostgreSQL', 'Supabase', 'Database Design'],
  },
  {
    id: 'tools',
    code: '04 / Tools & Practices',
    category: 'backend',
    items: ['Git', 'GitHub', 'Docker', 'Version Control', 'Figma', 'VS Code', 'Postman'],
  },
];

export const EDUCATION = [
  {
    school: 'University of Makati',
    program: 'Bachelor of Science in Information Technology',
    period: 'AUG 2023 – PRESENT',
    current: true,
  },
  {
    school: 'HigherSchool ng Umak',
    program: 'Computer System Servicing (CSS)',
    period: '2021 – 2023',
    current: false,
  },
];

export const RIBBON_ITEMS = [
  'React',
  'Next.js',
  'TypeScript',
  'Laravel',
  'PHP',
  'MySQL',
  'PostgreSQL',
  'Supabase',
  'Docker',
  'Tailwind CSS',
  'Gemini API',
  'REST APIs',
  'RBAC Architecture',
  'Git & GitHub',
];
