const github = 'https://github.com/SoumyaMishra-7/';

export const selectedProjects = [
  {
    id: 'punar', title: 'PUNAR', type: 'Logistics · Agentic workflows',
    tagline: 'A second chance for failed deliveries.',
    description: 'A multilingual NDR recovery pilot that turns missed COD deliveries into confirmed customer decisions and safe carrier updates.',
    details: 'Built a FastAPI recovery agent with four supported languages, validated delivery slots and addresses, retry/backoff, persisted idempotency keys and an operations console. The public demo uses simulated shipments.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Firebase'],
    live: 'https://punar-nine.vercel.app/', source: github + 'PUNAR',
    previewRatio: '1896 / 1012', walkthrough: true, accent: '#a3bca1', matte: '#a1aca0', imageAlt: 'PUNAR homepage with interactive recovery chat',
  },
  {
    id: 'netscope', title: 'NetScope X', type: 'Network analytics · Security',
    tagline: 'Make network telemetry readable.',
    description: 'A security operations dashboard for exploring latency, devices, traffic patterns and packet-level risk.',
    details: 'Implemented simulated live telemetry, packet search and filtering, dynamic packet inspection, log upload and a FastAPI service layer with PostgreSQL-ready schemas. Use any email and password for the demo workspace.',
    stack: ['React', 'FastAPI', 'Recharts', 'PostgreSQL'],
    live: 'https://net-scope-five.vercel.app/', source: github + 'NetScope',
    accent: '#78ced4', matte: '#34565e', imageAlt: 'NetScope X command center with network analytics',
  },
  {
    id: 'walletwise', title: 'WalletWise', type: 'Fintech · Open source',
    tagline: 'Personal finance designed for students.',
    description: 'A student-focused finance application for tracking income, expenses, categories and monthly budgets.',
    details: 'Built the transaction and budget foundations with responsive interfaces and structured data. Predictive planning and behavioural insights remain on the roadmap.',
    stack: ['React', 'Node.js', 'Express', 'REST APIs'],
    live: 'https://walletwisefrontend.vercel.app/', source: github + 'WalletWise',
    accent: '#b2b1ef', matte: '#8584b2', imageAlt: 'WalletWise student finance website',
  },

];

export const archiveProjects = [
  {
    group: 'application', id: 'gitpulse', title: 'GitPulse', type: 'Developer intelligence · GitHub analytics',
    description: 'A GitHub profile explorer that identifies skills through file-level evidence, checks repository hygiene and compares observed technologies with job requirements.',
    stack: ['React 19', 'JavaScript', 'Vite', 'GitHub REST API'],
    live: 'https://git-pulse-five.vercel.app/', source: github + 'GitPulse',
    livePreview: true, previewRatio: '1440 / 900', accent: '#66e5b7', matte: '#233c3a', imageAlt: 'GitPulse developer intelligence homepage and animated repository scanner',
  },
  {
    group: 'client', id: 'baxters', title: 'The Baxters Cake Shop', type: 'Client work · E-commerce',
    tagline: 'A made-to-order bakery, online.',
    description: 'A live storefront for a home bakery in Lucknow, designed around personalised cake enquiries and pre-orders rather than ready-made inventory.',
    details: 'Built the cake catalogue, custom cake journey, favourite collection, basket and enquiry experience alongside the bakery’s operational workflows.',
    stack: ['React', 'TypeScript', 'TanStack Start'],
    live: 'https://www.thebaxterscake.shop/', accent: '#e6c5a4', matte: '#b88e78',
    imageAlt: 'The Baxters Cake Shop storefront and cake collection',
  },
  {
    group: 'application', id: 'recallify', title: 'Recallify', type: 'Developer productivity',
    description: 'A DSA revision tracker with active recall, adaptive spaced review and an upcoming review queue.',
    stack: ['React', 'Express', 'MongoDB', 'FSRS'], live: 'https://recallify-hgmx.onrender.com/', source: github + 'Recallify',
    accent: '#b4a4ea', matte: '#72718e', imageAlt: 'Recallify homepage with an interactive spaced review card',
  },
  {
    group: 'application', id: 'mathpop', title: 'MathPop Studio', type: 'EdTech · Interactive prototype',
    description: 'A small-group maths tuition concept with batch booking, a mini lesson and tutor, student and parent views.',
    stack: ['Web application', 'Interactive UI'], live: 'https://mathpop-studio.vercel.app/',
    accent: '#e9bd85', matte: '#d5a768', imageAlt: 'MathPop tuition website with colourful class illustrations',
  },
  {
    group: 'application', id: 'tictactoe', title: 'Tic-Tac-Toe', type: 'Browser game',
    description: 'A classic game with difficulty-based computer opponents, local play and shareable game states.',
    stack: ['JavaScript', 'HTML', 'CSS'], live: 'https://soumyamishra-7.github.io/Tic-Tac-Toe/', source: github + 'Tic-Tac-Toe',
    accent: '#a4c2ed', matte: '#6e86a5', imageAlt: 'Tic-Tac-Toe game menu and match board',
  },

  {
    group: 'application', id: 'campusbloom', title: 'CampusBloom', type: 'EdTech · Achievement management',
    description: 'An institutional achievement portal for documenting extracurricular activities, approval workflows and student portfolios.',
    stack: ['Web application', 'Student portfolios'], live: 'https://campus-bloom-yjyp.vercel.app/home',
    accent: '#a8c8b7', matte: '#7b9b8a', imageAlt: 'CampusBloom achievement portal homepage',
  },
  {
    group: 'concept', id: 'gifts', title: 'The Gift Edit', type: 'Personalisation · Website concept',
    description: 'An interactive gifting concept that recommends ideas based on occasion, recipient, budget and preferred style.',
    stack: ['Interactive form', 'Product discovery'], live: 'https://personalized-gift-edit-demo.vercel.app/',
    accent: '#e7b4b6', matte: '#b69697', imageAlt: 'The Gift Edit personalised gift selector',
  },
];
