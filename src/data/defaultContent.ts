import { SiteContent } from '../types';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  hero: {
    studioBadge: 'Conversion-First Web Studio',
    title: 'InterWebs41',
    subtitle: 'Websites Built to Turn Local Visitors Into Booked Appointments & Phone Calls — Launched in 7 Days.',
    primaryCtaText: 'Book a Discovery Call',
    secondaryCtaText: 'Book a Discovery Call'
  },
  contactInfo: {
    email: 'interwebs41@gmail.com',
    phone: '647-894-6964',
    address: 'Toronto, Ontario / Remote Worldwide',
    location: 'Toronto, Ontario, Canada'
  },
  manifesto: {
    badge: 'Our Philosophy',
    title: 'We build high-performance, immersive web experiences that convert.',
    paragraph1: 'At InterWebs41, we combine conversion-focused strategy with highly interactive visual craft and fast mobile performance to build websites that drive booked appointments, phone calls, and steady local growth.',
    paragraph2: 'Every line of code, animation, and UI element is engineered to deliver measurable business impact, lightning fast loading speeds, and unforgettable user engagement.'
  },
  metrics: [
    { num: 147, label: 'Projects Delivered' },
    { num: 52, label: 'Global Clients' },
    { num: 18, label: 'Design Awards' },
    { num: 9, label: 'Years Active' }
  ],
  services: [
    {
      id: 'digital-strategy',
      num: '01',
      title: 'Digital Strategy',
      description: 'Understanding your goals and audience to create a roadmap that aligns design decisions with business objectives.',
      icon: 'Compass',
      keyDeliverables: [
        'Audience & Competitor Analysis',
        'User Journey Mapping',
        'Content & Information Architecture',
        'Conversion Optimization Blueprint'
      ],
      timeline: '2-3 Days'
    },
    {
      id: 'ui-ux-design',
      num: '02',
      title: 'UI/UX Design',
      description: 'Crafting intuitive interfaces that balance aesthetic appeal with usability, creating seamless user journeys.',
      icon: 'LayoutGrid',
      keyDeliverables: [
        'Interactive Wireframes & Prototypes',
        'Design System & Component Library',
        'Mobile-First Responsive Layouts',
        'Usability Testing & Iteration'
      ],
      timeline: '2-3 Days'
    },
    {
      id: 'web-development',
      num: '03',
      title: 'Web Development',
      description: 'Building performant, accessible websites using modern technologies that scale with your business needs.',
      icon: 'Code2',
      keyDeliverables: [
        'React / Vite / Next.js Development',
        'Modern Layout & Responsive Web Design (RWD)',
        'Fast Load Speeds & Touch-Friendly Targets',
        'API & CMS Integration'
      ],
      timeline: '2-4 Days'
    },
    {
      id: 'brand-identity',
      num: '04',
      title: 'Brand Identity',
      description: "Developing cohesive visual systems that communicate your brand's essence across every touchpoint.",
      icon: 'Sparkles',
      keyDeliverables: [
        'Logo & Visual Identity System',
        'Typography & Color Palette Guidelines',
        '3D Visual Assets & Micro-animations',
        'Content & Social Media Marketing (ongoing maintenance if needed)'
      ],
      timeline: '2-4 Days'
    }
  ],
  projects: [
    {
      id: 'neural-canvas',
      name: 'Bayview Hair Design',
      category: 'Hair & Beauty',
      image: 'https://ik.imagekit.io/kevfun/Screenshot%202026-09-02%20115849.jpg',
      description: 'A modern, fully responsive website for Bayview Mall Creative Hair Dsn featuring a service showcase, interactive booking flow, and an elegant, mobile-friendly design.',
      year: '2026',
      link: 'https://bayviewmalldsn.netlify.app/',
      outcome: 'Mobile Service Menu & Interactive Booking',
      tags: ['Dynamic Filtering', 'Real-time Search', 'Booked Appointments']
    },
    {
      id: 'prism-experience',
      name: 'RK Salon',
      category: 'Salon & Studio',
      image: 'https://ik.imagekit.io/kevfun/Screenshot%202026-09-02%20135011.jpg',
      description: 'A modern, fully responsive website for RK Salon featuring a service showcase, interactive booking flow, and an elegant, mobile-friendly design.',
      year: '2026',
      link: 'https://rk-salon.netlify.app/',
      outcome: 'Direct Client Booking Flow & Brand Showcase',
      tags: ['UI/UX Design', 'Brand Identity', 'Appointment Funnel']
    },
    {
      id: 'trades-demo',
      name: 'Northline Plumbing & HVAC',
      category: 'Trades & Home Services',
      image: '/src/assets/images/trades_project_proof_1795719552482.jpg',
      description: 'Week 1 trades demo built to capture emergency service calls, quote requests, and same-week bookings from mobile searchers. Features click-to-call actions, service coverage breakdown, and Launch in 7 Days architecture.',
      year: '2026',
      link: '#contact',
      outcome: '+42% Booked Service Calls · Launch in 7 Days',
      tags: ['Click-to-Call Mobile', 'Quote Request Funnel', 'Basic Tier Demo ($1,000)']
    },
    {
      id: 'restaurant-demo',
      name: 'Harbor & Oak Bistro',
      category: 'Restaurants & Hospitality',
      image: '/src/assets/images/restaurant_project_proof_1795719552823.jpg',
      description: 'Week 1 restaurant demo built around instant mobile menu browsing, table reservation bookings, and private dining calls. Designed to convert local map and search traffic into seated guests within 7 days.',
      year: '2026',
      link: '#contact',
      outcome: '+55% Table Reservations · Launch in 7 Days',
      tags: ['Table Booking Flow', 'Mobile Menu & Hours', 'Basic Tier Demo ($1,000)']
    }
  ],
  pricing: [
    {
      id: 'essentials',
      title: 'Basic Web Design Package',
      subtitle: 'Launch in 7 Days — Perfect for local businesses, trades, restaurants, and startups ready to turn visitors into booked appointments and calls.',
      price: 'from $1,000',
      isPopular: true,
      badgeLabel: 'Start Here · Launch in 7 Days',
      features: [
        'Design & Customization – A clean, conversion-focused layout with custom brand styling. Fully mobile responsive.',
        'Scope & Pages – Covers key pages (Home, About Us, Services, and Contact), usually around 5 pages.',
        'Core Features – Essential elements like booking & contact forms, photo galleries, click-to-call buttons, and links to social profiles. Basic SEO & metadata setup.',
        'Revisions – Includes up to 3 rounds of design changes.'
      ]
    },
    {
      id: 'classic',
      title: 'Standard Web Design Package',
      subtitle: 'Best For – Growing businesses, multi-service providers, and owners who want an online shop or stronger search ranking.',
      price: 'from $2,500',
      badgeLabel: 'Upsell · Shop & SEO Growth',
      features: [
        'Design & Customization – Provides greater design flexibility to give the site a unique look, including a fully custom-designed homepage.',
        'Scope & Pages – Covers more pages than a basic package (usually up to 10 pages).',
        'Core Features – Builds on the basics by adding a blog, Responsive Web Design (RWD) mobile layout, improved SEO features, and simple e-commerce capabilities for selling products online.',
        'Revisions – Includes up to 5 rounds of design changes. Options for ongoing monthly maintenance.',
        'Search & Speed – Comprehensive search engine indexing & performance optimization.'
      ]
    },
    {
      id: 'bespoke',
      title: 'Premium Web Design Package',
      subtitle: 'Best For – Established businesses, large organizations, or brands with competitive online goals and custom project scope.',
      price: 'from $5,000',
      badgeLabel: 'Custom · Inbound Only',
      features: [
        'Design & Customization – Offers a fully bespoke, custom-tailored design built entirely around the brand, utilizing advanced layouts, custom animations, and interactive elements.',
        'Scope & Pages – Covers comprehensive, large-scale sites of 20+ pages with full mobile responsive features.',
        'Core Features – Includes a full-featured e-commerce storefront with extensive product catalogs, in-depth SEO, and professional content creation assistance (writing and photography).',
        'Revisions & Support – Ongoing maintenance, dedicated support, and unlimited rounds of revisions.'
      ]
    },
    {
      id: 'growth-maintenance',
      title: 'Full-Service Growth & Maintenance Package',
      subtitle: 'Offered to Every Client – A completely hands-off monthly plan for website upkeep, fresh content, and active social media marketing.',
      price: 'from $299 / month',
      badgeLabel: 'Add to Any Build · Monthly Plan',
      features: [
        'Ongoing Maintenance & Security – Includes regular software updates, weekly automatic backups, 24/7 security monitoring, and uptime checks to keep your website safe and running smoothly.',
        'Professional Content Creation – Continuous monthly content generation, including 2–4 fully written blog posts, refreshed website copy, or updated product descriptions to keep visitors engaged and boost search visibility.',
        'Social Media & Digital Marketing – Integration of live social media feeds directly onto your site, setup of automated marketing tools, and professional social media management to drive continuous traffic to your business.',
        'Dedicated Support & Revisions – Peace of mind with up to 3 hours of dedicated help each month for small content updates, design tweaks, or text and image changes as your business evolves.'
      ]
    }
  ],
  process: [
    {
      num: '01',
      title: 'Discovery',
      desc: 'Deep research into your brand, audience, and business objectives to define a clear creative direction.'
    },
    {
      num: '02',
      title: 'Concept',
      desc: 'Visual exploration and interactive prototyping to establish narrative, aesthetics, and user journey.'
    },
    {
      num: '03',
      title: 'Craft',
      desc: 'Meticulous development with focused attention to performance, micro-animations, accessibility, and code quality.'
    },
    {
      num: '04',
      title: 'Launch',
      desc: 'Deployment, search engine indexing optimization, testing, and technical support to ensure effective business impact.'
    }
  ],
  testimonials: [
    {
      quote: 'InterWebs41 transformed our web presence completely. The WebGL particle system and intuitive UI resulted in a 140% increase in user engagement.',
      author: 'Elena Rostova',
      role: 'Creative Director',
      company: 'Vanguard Studios'
    },
    {
      quote: 'Their focus on digital strategy and performant web development exceeded our expectations. Fast, responsive, and truly creative.',
      author: 'Marcus Vance',
      role: 'Founder',
      company: 'Aether Dynamics'
    }
  ]
};
