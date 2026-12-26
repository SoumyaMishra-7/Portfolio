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
    group: 'application', id: 'bakeassist', title: 'BakeAssist', type: 'Business operations · Interactive demo',
    description: 'A bakery workspace for managing orders, quotes, preparation capacity and payment tracking with sample data.',
    stack: ['Web application', 'Operations dashboard'], live: 'https://bakeassist.vercel.app/', source: github + 'bakeassist',
    accent: '#e7b7bf', matte: '#b58a89', imageAlt: 'BakeAssist bakery operations product',
  },
  {
    group: 'application', id: 'moodmap', title: 'MoodMap', type: 'Music discovery · Design preview',
    description: 'An editorial listening-room concept with mood-based artwork, station discovery and a changing visual experience.',
    stack: ['Interactive UI', 'Music discovery'], live: 'https://moodmap-radio.vercel.app/', source: github + 'Moodmap',
    accent: '#dfba8a', matte: '#8e795e', imageAlt: 'MoodMap listening room and mood selection',
  },
  {
    group: 'concept', id: 'aarvika', title: 'Aarvika Saree Studio', type: 'Fashion · Website concept',
    description: 'A boutique storefront concept with collection discovery, wishlists and shopping bag interactions.',
    stack: ['E-commerce UI', 'Product discovery'], live: 'https://aarvika-saree-studio.vercel.app/',
    accent: '#e4bbad', matte: '#b09383', imageAlt: 'Aarvika saree storefront',
  },
  {
    group: 'concept', id: 'cavelle', title: 'Cavelle Chocolatier', type: 'Retail · Website concept',
    description: 'An editorial chocolate storefront with product browsing, gifting and shopping bag interactions.',
    stack: ['E-commerce UI', 'Responsive design'], live: 'https://cavelle-chocolatier.vercel.app/',
    accent: '#e0b98a', matte: '#937768', imageAlt: 'Cavelle chocolate storefront',
  },
  {
    group: 'concept', id: 'petal', title: 'Petal Nail Academy', type: 'Education · Website concept',
    description: 'A course discovery and enquiry experience for a nail art academy, designed around beginner-friendly classes.',
    stack: ['Course discovery', 'Responsive design'], live: 'https://petal-nail-academy-demo.vercel.app/',
    accent: '#e8b9cf', matte: '#b48ca3', imageAlt: 'Petal Nail Academy course website',
  },
  {
    group: 'concept', id: 'avielle', title: 'Avielle Coaching', type: 'Education · Website concept',
    description: 'A cabin-crew coaching concept with training information, mentoring and a mock-interview enquiry flow.',
    stack: ['Service website', 'Responsive design'], live: 'https://avielle-coaching.vercel.app/',
    accent: '#d5b9ac', matte: '#a79a91', imageAlt: 'Avielle cabin crew training website',
  },
  {
    group: 'concept', id: 'jutera', title: 'Jutera Studio', type: 'B2B retail · Website concept',
    description: 'A custom jute bag catalogue concept with product selection, customisation and bulk quote enquiries.',
    stack: ['Product catalogue', 'Quote flow'], live: 'https://jutera-custom-jute-bags-demo.vercel.app/',
    accent: '#c8c591', matte: '#8f9274', imageAlt: 'Jutera custom jute bag website',
  },
  {
    group: 'concept', id: 'gifts', title: 'The Gift Edit', type: 'Personalisation · Website concept',
    description: 'An interactive gifting concept that recommends ideas based on occasion, recipient, budget and preferred style.',
    stack: ['Interactive form', 'Product discovery'], live: 'https://personalized-gift-edit-demo.vercel.app/',
    accent: '#e7b4b6', matte: '#b69697', imageAlt: 'The Gift Edit personalised gift selector',
  },
  {
    group: 'concept', id: 'creativestudio', title: 'NeonDreams', type: 'Creative agency · Website concept',
    description: 'A creative studio website concept with portfolio sections, showcase navigation and dark mode.',
    stack: ['Responsive design', 'Theme switching'], live: 'https://creative-studio-khaki.vercel.app/',
    accent: '#c0b9f2', matte: '#656080', imageAlt: 'NeonDreams creative agency concept',
  },
];
