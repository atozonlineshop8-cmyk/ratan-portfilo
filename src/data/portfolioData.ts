import { Project, SkillItem, ServiceItem, TimelineItem, StatItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Ratan Majumder',
  title: 'Full Stack Web Developer & AI Specialist',
  heroImage: '/profile.png', // Place your image in public/profile.png or public/images/profile.png
  roles: [
    'Full Stack Web Developer',
    'AI Developer',
    'Virtual Assistant',
    'IT Expert',
    'Custom Web Solutions Provider'
  ],
  location: 'Available Globally (Remote)',
  email: 'redpen361@gmail.com',
  whatsapp: '+8801609166109',
  facebook: 'https://www.facebook.com/profile.php?id=61552305287329',
  telegram: '@oliva420RM',
  discord: 'saikokiller420',
  discordUrl: 'https://discord.com',
  upworkUrl: 'https://upwork.com',
  fiverrUrl: 'https://fiverr.com',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://linkedin.com',
  twitterUrl: 'https://x.com',
  bio: `I am Ratan Majumder, a seasoned Full Stack Web Developer, AI Developer, Virtual Assistant, and IT Expert with over 3 years of experience delivering high-converting, world-class digital solutions for global businesses, startups, and high-net-worth clients. 

Specializing in modern full-stack web applications, custom AI integrations, high-performance eCommerce platforms, and comprehensive IT virtual assistance, I turn complex business challenges into seamless, high-revenue digital experiences.`,
  shortIntro: 'Crafting futuristic, high-performance web applications, intelligent AI integrations, and enterprise IT solutions for visionary global clients.',
  experienceYears: '3+',
  completedProjects: '28+',
  clientSatisfaction: '99.8%',
  countriesServed: '18+'
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'suits-law-firm',
    title: 'Legal Services & Advocate Booking System',
    category: 'web',
    description: 'Comprehensive legal firm web portal featuring advocate online appointment booking, case management showcases, and client consultation forms.',
    fullDescription: 'Built for Suits Law Firm to streamline client inquiries and advocate appointments. Equipped with practice area listings, attorney profile directories, interactive consultation scheduling, case outcome portfolios, and mobile-optimized user interface.',
    thumbnail: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop',
    tags: ['Advocate Booking', 'Legal Services', 'React', 'Tailwind CSS', 'Next.js'],
    liveUrl: 'https://suitslawfirm.com/',
    githubUrl: 'https://github.com/ratanmajumder/suits-law-firm',
    features: [
      'Online Advocate Appointment Booking Engine',
      'Legal Practice Areas & Case Category Showcases',
      'Client Consultation Request & Document Vault',
      'Responsive Mobile-First Legal Corporate UI',
      'SEO Optimized Attorney Profiles & Service Guides'
    ],
    architecture: 'React + Next.js + Tailwind CSS + Advocate Scheduling API',
    demoType: 'mockup'
  },
  {
    id: 'kaliaff-shop',
    title: 'Gourmet Restaurant & Food Platform',
    category: 'ecommerce',
    description: 'A modern dining and culinary web shop featuring item categorization, food order checkout, daily specials highlight, and direct customer ordering.',
    fullDescription: 'Designed for Kaliaff Shop restaurant and food delivery operations. Features interactive food menus with dietary tags, quick cart management, direct WhatsApp order confirmation, and attractive visual dish showcases.',
    thumbnail: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
    tags: ['Restaurant Platform', 'Food Ordering', 'eCommerce', 'Tailwind CSS', 'Responsive'],
    liveUrl: 'https://www.kaliaffshop.com/',
    githubUrl: 'https://github.com/ratanmajumder/kaliaff-food-shop',
    features: [
      'Categorized Food Menu with Interactive Item Customization',
      'Instant Food Order Shopping Cart & Checkout',
      'Special Offers & Chef Recommendations Banner',
      'Mobile-First Responsive Layout for Fast Ordering',
      'Direct Restaurant Contact & WhatsApp Order Routing'
    ],
    architecture: 'Full Stack eCommerce + Node Express + Tailwind CSS v4',
    demoType: 'mockup'
  },
  {
    id: 'ratan-buy-sell',
    title: 'Buy & Sell Marketplace Platform',
    category: 'web',
    description: 'A dynamic buy-and-sell trading platform for product listings, localized vendor storefronts, item inquiries, and direct buyer-seller interactions.',
    fullDescription: 'Built as an online buy-sell trading portal allowing users and businesses to post item listings, search local products, negotiate deals, and manage customer inquiries cleanly and securely.',
    thumbnail: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1200&auto=format&fit=crop',
    tags: ['Marketplace', 'Buy & Sell', 'Product Listings', 'React', 'Tailwind CSS'],
    liveUrl: 'https://ratan.pro.bd/',
    githubUrl: 'https://github.com/ratanmajumder/buy-sell-marketplace',
    features: [
      'Multi-Category Classifieds & Product Listings',
      'Instant Search & Product Filtering System',
      'Direct Buyer-Seller Communication & Inquiries',
      'Vendor Profile Management & Item Uploads',
      'Lightweight, Clean & Fast Mobile Performance'
    ],
    architecture: 'React SPA + REST APIs + Tailwind CSS + Storage Engine',
    demoType: 'mockup'
  },
  {
    id: 'shiela-portfolio',
    title: 'Creative Personal Portfolio Site',
    category: 'landing',
    description: 'A modern, high-converting creative portfolio website showcasing professional skills, service offerings, project showcases, and interactive contact funnels.',
    fullDescription: 'Crafted for Shiela to present design work and digital services with clean typography, smooth transitions, project galleries, and direct social messaging links.',
    thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop',
    tags: ['Portfolio Design', 'Creative UI', 'Landing Page', 'Framer Motion', 'Tailwind CSS'],
    liveUrl: 'https://shiela.pro.bd/',
    githubUrl: 'https://github.com/ratanmajumder/shiela-portfolio',
    features: [
      'Interactive Hero Showcase & Dynamic Role Headlines',
      'Visual Project Portfolio Gallery with Lightbox',
      'Service Offerings & Experience Timeline Grid',
      'Direct Social & Email Contact Buttons',
      'Fluid Responsive Animations & Clean Modern Aesthetics'
    ],
    architecture: 'Vite React + Motion Animations + Tailwind CSS v4',
    demoType: 'mockup'
  },
  {
    id: 'subir-blush',
    title: 'Front Page Web Application Demo',
    category: 'landing',
    description: 'A modern, clean front-page web application featuring responsive component layouts, fluid navigation, interactive hero elements, and optimized loading.',
    fullDescription: 'Designed as a high-impact front-page landing showcase hosted on Vercel. Highlights modular UI components, smooth scroll navigation, responsive layout grids, and fast load speed.',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    tags: ['Vercel Web App', 'Front Page UI', 'React 19', 'Tailwind CSS', 'Clean Architecture'],
    liveUrl: 'https://subir-blush.vercel.app/',
    githubUrl: 'https://github.com/ratanmajumder/subir-frontpage-demo',
    features: [
      'Clean Front Page Component Architecture',
      'Responsive Hero Banner & Call-to-Action Highlights',
      'Interactive Feature Highlights & Visual Cards',
      'Ultra-Fast Vercel Edge Hosting Integration',
      'Mobile Touch-Optimized Layouts'
    ],
    architecture: 'React + Vercel Deployment + Tailwind CSS v4',
    demoType: 'mockup'
  },
  {
    id: 'maxwin-earning',
    title: 'Earning & Gaming Rewards Platform',
    category: 'admin',
    description: 'An interactive earning and gaming platform with user dashboards, task tracking, rewards management, referral links, and secure wallet balances.',
    fullDescription: 'Developed for MaxWin Pro to deliver an engaging user portal. Features automated balance tracking, task completion verification, referral reward statistics, payout request gateways, and clean admin controls.',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    tags: ['Earning Platform', 'Rewards System', 'User Dashboard', 'Full Stack', 'Tailwind CSS'],
    liveUrl: 'https://maxwin.pro.bd/',
    githubUrl: 'https://github.com/ratanmajumder/maxwin-earning-platform',
    features: [
      'Interactive User Earning & Rewards Dashboard',
      'Referral Tracking & Commission Metrics',
      'Task Completion Verification & Points Engine',
      'Secure Wallet Payout Request System',
      'Clean Admin Portal & User Analytics'
    ],
    architecture: 'Full Stack Dashboard + Node Server + Tailwind CSS',
    demoType: 'mockup'
  }
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 's1',
    name: 'Full Stack Web Developer',
    category: 'Full Stack',
    iconName: 'Code2',
    level: 96,
    description: 'End-to-end web application development using React, Node.js, Express, Next.js, and databases.',
    experience: '5+ Years'
  },
  {
    id: 's2',
    name: 'AI Developer',
    category: 'AI & IT',
    iconName: 'Bot',
    level: 94,
    description: 'Integrating Gemini API, LLM agents, custom prompt pipelines, RAG, and AI automation tools.',
    experience: '3+ Years'
  },
  {
    id: 's3',
    name: 'Virtual Assistant',
    category: 'Business & Services',
    iconName: 'UserCheck',
    level: 98,
    description: 'Executive administrative management, technical customer support, workflow scheduling, and task management.',
    experience: '4+ Years'
  },
  {
    id: 's4',
    name: 'IT Expert',
    category: 'AI & IT',
    iconName: 'Server',
    level: 95,
    description: 'Server maintenance, cloud deployment, network security, domain setup, and technical troubleshooting.',
    experience: '5+ Years'
  },
  {
    id: 's5',
    name: 'Website Designer',
    category: 'Design & Media',
    iconName: 'Layout',
    level: 92,
    description: 'Modern, high-converting responsive web designs tailored to brand identity and user experience.',
    experience: '5+ Years'
  },
  {
    id: 's9',
    name: 'Graphic Designer',
    category: 'Design & Media',
    iconName: 'Palette',
    level: 89,
    description: 'Brand identity, marketing collateral, social media banners, vector logos, and visual assets.',
    experience: '4+ Years'
  },
  {
    id: 's10',
    name: 'Thumbnail Designer',
    category: 'Design & Media',
    iconName: 'Image',
    level: 95,
    description: 'High CTR YouTube and social media thumbnails designed to maximize click-through rates.',
    experience: '4+ Years'
  },
  {
    id: 's11',
    name: 'Video Editor',
    category: 'Design & Media',
    iconName: 'Video',
    level: 88,
    description: 'Professional video editing, dynamic cuts, captions, color grading, and promotional reels.',
    experience: '3+ Years'
  },
  {
    id: 's12',
    name: 'Social Media Manager',
    category: 'Business & Services',
    iconName: 'Share2',
    level: 91,
    description: 'Content strategy, audience engagement, scheduled posting, and analytics tracking.',
    experience: '4+ Years'
  },
  {
    id: 's13',
    name: 'SEO Specialist',
    category: 'Business & Services',
    iconName: 'Search',
    level: 92,
    description: 'Technical SEO, keyword research, page speed optimization, backlinking strategies, and search ranking growth.',
    experience: '4+ Years'
  },
  {
    id: 's14',
    name: 'AI Subscription Provider',
    category: 'AI & IT',
    iconName: 'KeyRound',
    level: 94,
    description: 'Setup and management of premium AI platform accounts, enterprise API keys, and cloud resources.',
    experience: '2+ Years'
  },
  {
    id: 's18',
    name: 'Landing Page Designer',
    category: 'Design & Media',
    iconName: 'Layers',
    level: 97,
    description: 'Conversion-focused, high-converting landing pages built with lightning speed and modern flair.',
    experience: '5+ Years'
  },
  {
    id: 's19',
    name: 'Portfolio Website Creator',
    category: 'Full Stack',
    iconName: 'Sparkles',
    level: 98,
    description: 'Bespoke, world-class personal portfolios for executives, freelancers, creators, and agency owners.',
    experience: '5+ Years'
  },
  {
    id: 's21',
    name: 'Custom Website Solutions',
    category: 'Full Stack',
    iconName: 'Wrench',
    level: 97,
    description: 'Tailored code, legacy refactoring, API integration, and bespoke web features on demand.',
    experience: '5+ Years'
  }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'serv-fullstack',
    title: 'Full Stack Web Development',
    tagline: 'Custom Web Applications & Modern SaaS MVPs',
    description: 'End-to-end engineering of bespoke web applications, corporate websites, and SaaS products built with React, Node.js, Next.js, and modern databases.',
    deliverables: [
      'Responsive, high-speed frontend with React & Tailwind',
      'Secure Node.js / Express REST API backend',
      'Database schema & deployment (PostgreSQL/MongoDB/Firebase)',
      '100% Mobile & SEO optimized design'
    ],
    iconName: 'Code',
    startingPrice: '$299',
    deliveryTime: '3-7 Days',
    popular: true
  },
  {
    id: 'serv-ai',
    title: 'AI Development & Integration',
    tagline: 'Supercharge Your Business with Smart AI Capabilities',
    description: 'Custom AI chatbots, automated content generation tools, Gemini API integrations, and autonomous AI agents designed to save hundreds of work hours.',
    deliverables: [
      'Custom LLM API Integration (Gemini, OpenAI)',
      'Intelligent Chatbots & Customer Service Assistants',
      'Automated Data Processing & Workflow Pipelines',
      'Prompt Studio & Multimodal AI Applications'
    ],
    iconName: 'Cpu',
    startingPrice: '$349',
    deliveryTime: '2-5 Days',
    popular: true
  },
  {
    id: 'serv-virtual-assistant',
    title: 'Virtual Assistant & Tech Support',
    tagline: 'Dedicated Technical & Administrative Operations',
    description: 'Professional remote assistance for busy entrepreneurs, agency owners, and companies needing skilled technical, administrative, and operations management.',
    deliverables: [
      'Website content updates, bug fixes & maintenance',
      'Data management, inbox & calendar scheduling',
      'Technical client support & live chat monitoring',
      'SaaS account setup & automated routine tasks'
    ],
    iconName: 'Headphones',
    startingPrice: '$199',
    deliveryTime: 'Flexible / Ongoing'
  },
  {
    id: 'serv-it-expert',
    title: 'IT Expertise & Cloud Operations',
    tagline: 'Reliable Cloud Infrastructure, Domains & Server Security',
    description: 'Comprehensive IT consultancy, cloud server setup (AWS, Cloud Run, DigitalOcean), SSL installation, domain management, and system security hardening.',
    deliverables: [
      'Cloud Server Setup & CI/CD Deployment',
      'SSL, Custom Domain & DNS Records Configuration',
      'Website Speed & Performance Optimization',
      'Database Backups, Security Audits & Patching'
    ],
    iconName: 'Server',
    startingPrice: '$149',
    deliveryTime: '1-3 Days'
  },
  {
    id: 'serv-design',
    title: 'UI/UX & Graphic Design',
    tagline: 'World-Class Visual Design & High-CTR Media',
    description: 'Captivating user interfaces, brand identities, viral YouTube thumbnails, and eye-catching social media graphics that demand attention.',
    deliverables: [
      'Figma Web & Mobile App Interface Designs',
      'High-CTR Custom YouTube & Social Media Thumbnails',
      'Vector Logos, Brand Guidelines & Marketing Banners',
      'Interactive Design Prototypes'
    ],
    iconName: 'Layout',
    startingPrice: '$99',
    deliveryTime: '1-3 Days'
  },
  {
    id: 'serv-growth',
    title: 'SEO & Growth Marketing',
    tagline: 'Dominate Search Rankings & Organic Traffic',
    description: 'Comprehensive technical SEO audits, keyword optimization, page speed acceleration, and social media growth strategies built for high lead conversion.',
    deliverables: [
      'Complete Technical SEO & Speed Audit',
      'Keyword Research & On-Page SEO Optimization',
      'Google Search Console & Schema Markup Setup',
      'Social Media Strategy & Engagement Growth Plan'
    ],
    iconName: 'TrendingUp',
    startingPrice: '$179',
    deliveryTime: '3-5 Days'
  }
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: 't1',
    year: '2023 - Present',
    role: 'Lead Full Stack & AI Developer',
    company: 'Independent Global Freelance Practice',
    description: 'Architecting custom web applications, AI automation platforms, and corporate solutions for international clients across US, Europe, Middle East, and Asia.',
    highlights: [
      'Built 28+ web apps and SaaS MVPs with 99.8% positive feedback',
      'Integrated Gemini AI APIs for automated lead processing systems',
      'Provided 24/7 technical virtual assistance for enterprise clients'
    ],
    type: 'experience'
  },
  {
    id: 't2',
    year: '2021 - 2023',
    role: 'Senior Frontend & UI Specialist',
    company: 'Digital Solutions Agency',
    description: 'Spearheaded frontend engineering and UI/UX design systems for high-traffic eCommerce platforms and agency client websites.',
    highlights: [
      'Accelerated page load speed by 65% across 20+ client sites',
      'Designed over 150+ viral thumbnails and brand identities',
      'Managed cloud server deployments and DNS infrastructure'
    ],
    type: 'experience'
  },
  {
    id: 't3',
    year: '2019 - 2021',
    role: 'IT Support & Web Developer',
    company: 'Tech Consult Solutions',
    description: 'Handled full-stack website maintenance, server security, technical client support, and IT infrastructure management.',
    highlights: [
      'Resolved 500+ technical server and website security tickets',
      'Developed custom admin dashboards and inventory tools'
    ],
    type: 'experience'
  },
  {
    id: 't4',
    year: '2018 - 2022',
    role: 'B.Sc. in Computer Science & Engineering',
    company: 'University Excellence Degree',
    description: 'Graduated with Distinction, focusing on Software Engineering, Artificial Intelligence, Database Management, and Cloud Architecture.',
    highlights: [
      'Published Capstone Project on AI-driven Automated Analytics',
      'Led Student Web Developers Club & Hackathon Teams'
    ],
    type: 'education'
  }
];

export const STATS_DATA: StatItem[] = [
  {
    label: 'Years of Experience',
    value: '3+',
    subtext: 'In Full Stack & AI Engineering',
    iconName: 'Award'
  },
  {
    label: 'Projects Delivered',
    value: '28+',
    subtext: '100% On-Time Completion',
    iconName: 'CheckCircle2'
  },
  {
    label: 'Client Satisfaction',
    value: '99.8%',
    subtext: '5-Star Rated Worldwide',
    iconName: 'Star'
  },
  {
    label: 'Countries Served',
    value: '18+',
    subtext: 'International Client Network',
    iconName: 'Globe2'
  }
];

export const TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Marcus Vance',
    role: 'CEO, Vance Law Group (USA)',
    content: 'Ratan built our law firm website from scratch. The aesthetic is stunning, the consultation booking is flawless, and our inbound client leads doubled within 30 days. Exceptional communicator!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'test-2',
    name: 'Sophia Laurent',
    role: 'Founder, Noir Dining (UK)',
    content: 'Working with Ratan was an absolute pleasure. He delivered a futuristic restaurant web app with online reservations ahead of schedule. Truly a world-class developer and IT expert!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'test-3',
    name: 'David Chen',
    role: 'CTO, CyberPulse AI (Singapore)',
    content: 'Ratan integrated complex AI API workflows into our dashboard seamlessly. His technical knowledge as both an AI Developer and Virtual Assistant is unmatched.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  }
];
