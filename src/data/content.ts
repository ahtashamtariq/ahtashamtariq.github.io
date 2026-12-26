// All the text on the site lives here.
import type { Product } from '@/components/projects/types'

export const profile = {
  name: 'Ahtasham Tariq',
  role: 'Senior Business Analyst and Technical Project Manager',
  location: 'Islamabad, Pakistan',
  experienceYears: '4+ years',
  industries: 'FinTech, SaaS, AI, Healthcare, E-commerce, Software Development, Digital Transformation',
  email: 'ahtashamtariq1999@gmail.com',
  phone: '+92 349 984 5160', // Set to '' to hide it.
  linkedin: 'https://www.linkedin.com/in/ahtasham-tariq-439142402/',
  cv: 'Ahtasham-Tariq-Resume.pdf', // A file in public/.
  // Web3Forms access key, used by the contact form. It is made to be public.
  formKey: '2834f412-15ee-42ae-a191-dc7004f4a862',
  photo: 'headshot.webp', // A file in public/.
  about: [
    'I am a Senior Business Analyst and Technical Project Manager with 4+ years of experience delivering digital products across FinTech, SaaS, AI, Healthcare and E-commerce. My work brings business strategy, technology and cross-functional teams together to deliver web and mobile products.',
    'I have led client discovery, defined product requirements, managed Agile delivery and coordinated releases from initial planning through UAT and deployment. I focus on understanding business challenges, setting clear priorities and helping teams deliver products that meet user needs and business objectives.',
    'I have managed multiple projects at the same time, with teams of 25+ members at peak.',
    'I am open to technical, IT and software project management, product management, Product Owner, business analysis, technical delivery and Scrum Master roles in Islamabad, Rawalpindi, Lahore, remote, or with international teams.',
  ],
}

export const experience = [
  {
    role: 'Senior Business Analyst',
    company: 'Mubasher Information Group – Global Financial Media (GFM)',
    period: 'November 2025 – Present',
    place: 'Islamabad, Pakistan',
    points: [
      'Define business and functional requirements for Mubasher Info across web, Android and iOS.',
      'Translate stakeholder needs into Jira user stories, acceptance criteria and REST API requirements.',
      'Define financial chart, company comparison, watchlist, guest journey and market alert requirements.',
      'Coordinate priorities across product, engineering, design, QA and DevOps.',
      'Validate AI News Summary, AI Watchlist Summary and Chart Analysis during UAT.',
      'Coordinate defect resolution, mobile release checks and production verification.',
    ],
  },
  {
    role: 'Software Project Manager',
    company: 'DynamIT Solutions Private Limited',
    period: 'February 2025 – October 2025',
    place: 'Rawalpindi, Pakistan',
    points: [
      'Managed client software projects from approved scope through deployment and handover.',
      'Converted business requirements into delivery milestones, sprint plans and release schedules.',
      'Led client status reviews and managed scope changes.',
      'Tracked risks, dependencies and blockers across delivery teams.',
      'Coordinated UAT feedback and release readiness.',
      'Defined healthcare workflows and requirements for Klinik Connect.',
    ],
  },
  {
    role: 'Project Manager & Business Analyst',
    company: 'Infix Systems',
    period: 'March 2023 – January 2025',
    place: 'Islamabad, Pakistan',
    points: [
      'Led client discovery sessions for web, mobile and SaaS products.',
      'Defined business objectives, user workflows and MVP scope.',
      'Prepared functional requirements, prioritized user stories and acceptance criteria.',
      'Coordinated sprint delivery and stakeholder reviews.',
      'Assessed change requests against approved scope.',
      'Managed UAT feedback and launch preparation.',
    ],
  },
  {
    role: 'Junior Project Manager',
    company: 'ItecExperts Pvt Ltd',
    period: 'April 2022 – February 2023',
    place: 'Peshawar, Pakistan',
    points: [
      'Supported software project planning and requirements gathering.',
      'Documented user stories, acceptance criteria and delivery tasks.',
      'Tracked development and QA progress.',
      'Consolidated testing feedback.',
      'Prepared stakeholder updates and supported project handover.',
    ],
  },
  {
    role: 'Junior Project Manager (part-time)',
    company: 'Fast Grow More – Certified Digital Marketing Agency',
    period: 'February 2021 – May 2022',
    place: 'Peshawar, Pakistan',
    points: [
      'Coordinated sprint planning and Jira task tracking.',
      'Communicated project progress and priorities to clients.',
      'Supported project proposals and business development.',
      'Coordinated software project activities alongside academic studies.',
    ],
  },
]

export const projects: Product[] = [
  {
    "name": "Mubasher Info",
    "slug": "mubasher-info",
    "category": "FinTech · Financial Information Platform · Business Analysis & Project Delivery",
    "role": "Senior Business Analyst",
    "cover": "market",
    "image": "shots/mubasher-info-cover.webp",
    "platforms": [
      "Web",
      "Android",
      "iOS"
    ],
    "summary": "Revamp of a financial information platform with market data, charts, insights and community features across web, Android and iOS.",
    "description": "Mubasher Info is a financial information platform providing market data, stock information, financial charts, market insights and community features.",
    "screens": [
      {
        "src": "shots/info-1.webp",
        "alt": "Mubasher Info market news screen"
      },
      {
        "src": "shots/info-2.webp",
        "alt": "Mubasher Info watchlist screen"
      },
      {
        "src": "shots/info-3.webp",
        "alt": "Mubasher Info portfolio screen"
      }
    ],
    "caseStudy": [
      {
        "title": "Project overview",
        "text": "I worked on the revamp of its web, Android and iOS applications at Mubasher Information Group – Global Financial Media (GFM), contributing to new modules, existing feature improvements, guest user journeys, requirements documentation, Agile delivery and cross-platform release coordination."
      },
      {
        "title": "Business challenges",
        "points": [
          "Maintaining consistent functionality across web, Android and iOS.",
          "Managing new modules alongside existing platform functionality.",
          "Handling guest and authenticated user journeys.",
          "Coordinating API dependencies and cross-platform testing.",
          "Supporting Arabic and English requirements."
        ]
      },
      {
        "title": "Key features and modules",
        "points": [
          "Web and mobile revamp: improved workflows, coordinated new functionality and kept business requirements consistent across platforms.",
          "Mubasher Charts: chart enhancements, Arabic language requirements, user experience improvements and cross-platform testing coordination.",
          "Invite a Friend: referral and invitation workflows, user interaction requirements, acceptance criteria and functional validation.",
          "Guest user flow: guest browsing, registration and login redirects, access restrictions and guest-to-registered journeys.",
          "Home page: Top Stocks tabs, financial content discovery, and clearer navigation and market information.",
          "Watchlist: tabs and interactions, user-specific stock tracking and cross-platform behavior validation.",
          "Market Overview: market selection, market data presentation and real-time update requirements.",
          "Community: market-based community mapping, image and video attachments and interaction workflows.",
          "Authentication and SSO: login and registration workflows, SSO integration requirements and related user journeys."
        ]
      },
      {
        "title": "My contributions",
        "points": [
          "Gathered and documented business and functional requirements.",
          "Created user stories, acceptance criteria and workflow documentation.",
          "Managed product backlogs and feature prioritization.",
          "Coordinated web, Android, iOS, backend, design, QA and DevOps teams.",
          "Reviewed API requirements and tracked integration issues.",
          "Supported sprint planning and delivery tracking.",
          "Coordinated UAT and defect resolution.",
          "Managed stakeholder feedback and release readiness.",
          "Supported web and mobile deployment coordination."
        ]
      },
      {
        "title": "Project outcome",
        "text": "Supported the modernization of Mubasher Info through new modules, improved user journeys, financial chart enhancements and coordinated web and mobile delivery."
      },
      {
        "title": "Tools used",
        "text": "Jira, Confluence, Figma, Postman"
      }
    ],
    "links": [
      {
        "label": "Website",
        "href": "https://www.mubasher.info/"
      },
      {
        "label": "Android app",
        "href": "https://play.google.com/store/apps/details?id=com.gfm.tadawuly&hl=en"
      }
    ]
  },
  {
    "name": "Nexa AI – Industrial Computer Vision & Safety Monitoring",
    "slug": "nexa-ai",
    "category": "Enterprise AI & SaaS | Industrial Safety",
    "role": "Business Analysis & Project Delivery",
    "cover": "ai",
    "image": "shots/nexa-ai.webp",
    "imageNote": "Illustration",
    "summary": "Computer vision for industrial safety monitoring and SOP compliance. Deployed at Tetra Pak and Nestlé.",
    "description": "Nexa AI used AI-enabled cameras at factory entrances and inside designated industrial rooms to monitor access, safety compliance and operational SOPs in real time. It was deployed at Tetra Pak and Nestlé.",
    "features": [
      "Employee identification: camera-based identification and verification of employees entering monitored areas.",
      "Access control: authorized entry management for designated rooms and industrial zones.",
      "Uniform compliance: detection of missing or non-compliant uniform items.",
      "SOP compliance monitoring: checking whether employees followed defined workplace safety procedures.",
      "Safe walking path detection: identifying employees who moved outside designated safe walking paths.",
      "Safety distance monitoring: detecting unsafe proximity between employees and machinery, vehicles and loaders.",
      "Real-time activity monitoring: monitoring employee movement and safety compliance inside industrial rooms.",
      "AI alerts and reporting: alerts when potential safety violations or SOP deviations were detected."
    ],
    "contributions": [
      "Gathered and documented industrial safety requirements.",
      "Defined emergency tracking, employee access and safety monitoring workflows.",
      "Documented SOP compliance and violation scenarios.",
      "Coordinated AI feature requirements with technical teams.",
      "Supported QA testing and UAT.",
      "Coordinated stakeholder feedback and deployment handover."
    ],
    "tools": "Jira, Notion, Figma, Postman",
    "caseStudy": [
      {
        "title": "The problem",
        "text": "The sites relied on manual monitoring to verify employee access and check uniform compliance. This made it difficult to consistently spot unauthorized access or missing uniform items in real time."
      },
      {
        "title": "The challenge",
        "text": "Detection had to stay reliable under different lighting conditions, camera angles and employee movements."
      },
      {
        "title": "How we addressed it",
        "text": "I worked with the technical team to define realistic testing scenarios, review detection results and refine requirements based on the issues we observed."
      },
      {
        "title": "The outcome",
        "text": "The solution helped reduce manual monitoring and enabled real-time detection of uniform violations and access events."
      }
    ]
  },
  {
    "name": "Mubasher Trade",
    "contributions": ["Worked as the Business Analyst on connecting Mubasher Info with Mubasher Trade."],
    "category": "FinTech | Trading & Investment",
    "role": "Business Analyst",
    "cover": "trading",
    "image": "shots/mubasher-trade.webp",
    "screens": [
      { "src": "shots/trade-1.webp", "alt": "Mubasher Trade watchlist screen" },
      { "src": "shots/trade-2.webp", "alt": "Mubasher Trade price chart screen" },
      { "src": "shots/trade-3.webp", "alt": "Mubasher Trade menu and news screen" }
    ],
    "summary": "Trading and investing with real-time market data and portfolio tracking.",
    "description": "Mubasher Trade is a multi-platform financial trading and investment solution that enables investors to access real-time market data, manage trading orders, monitor portfolios, and analyze financial markets across web and mobile platforms.",
    "platforms": [
      "Web",
      "Android",
      "iOS"
    ],
    "features": [
      "Real-time market data",
      "Buy and sell order management",
      "Portfolio monitoring",
      "Custom watchlists",
      "Financial charts",
      "Market news and research",
      "Secure authentication",
      "Investment fund access"
    ],
    "links": [
      {
        "label": "View on App Store",
        "href": "https://apps.apple.com/vn/app/mubasher-trade-invest/id1529304774"
      }
    ]
  },
  {
    "name": "Klinik Connect",
    "role": "Software Project Manager (selected modules)",
    "cover": "health",
    "image": "shots/klinik-connect.webp",
    "description": "A digital healthcare platform supporting appointment booking, doctor assignment, online consultations, medical reporting and case management.",
    "contributions": [
      "Mapped clinical and patient workflows.",
      "Defined functional and role-based access requirements.",
      "Documented medical reporting and messaging requirements.",
      "Coordinated design, development and QA.",
      "Supported UAT and release preparation."
    ],
    "tools": "Jira, Figma, Notion, Postman",
    "links": [
      {
        "label": "Website",
        "href": "https://klinickonnect.com/"
      }
    ],
    "category": "Healthcare · Teleconsultation",
    "summary": "Appointment booking, online consultations and medical case management."
  },
  {
    "name": "NextFlag",
    "role": "Product planning",
    "cover": "travel",
    "image": "shots/nextflag.webp",
    "description": "Helps users discover personalized travel destinations through AI-powered recommendations, trusted community tips, saved wishlists and shared travel experiences.",
    "contributions": [
      "Contributed to product planning, feature requirements, user experience planning and feature prioritization."
    ],
    "tools": "Notion, ChatGPT (OpenAI)",
    "links": [
      {
        "label": "Website",
        "href": "https://nextflag.app/"
      }
    ],
    "category": "AI travel discovery",
    "summary": "Personalized travel discovery using AI recommendations and community tips."
  },
  {
    "name": "Tennis Diary",
    "role": "Project Manager",
    "contributions": ["Managed the project from initiation through to MVP delivery."],
    "category": "Sports Technology | Sports Tracking",
    "cover": "tennis",
    "image": "shots/tennis-diary.webp",
    "summary": "Practice notes, match records and tournament planning for junior players and parents.",
    "description": "Tennis Diary is a web application designed for junior tennis players and their parents to record daily practice notes, maintain match records, track progress over time, and plan upcoming tournaments.",
    "platforms": [
      "Web Application"
    ],
    "features": [
      "Daily practice logging",
      "Match records",
      "Progress tracking",
      "Tournament planning"
    ],
    "links": [
      {
        "label": "Visit Website",
        "href": "https://tennisdiaryapp.com/"
      }
    ]
  }
]

export const services = [
  ['Business Analysis', 'Business discovery, requirements gathering, process analysis and documentation.'],
  ['Technical Project Management', 'Software project planning, delivery coordination, timelines, risks and dependencies.'],
  ['Product Strategy & Planning', 'Product discovery, MVP scope, roadmap planning and feature prioritization.'],
  ['Agile & Scrum Management', 'Sprint planning, backlog management, stakeholder reviews and delivery tracking.'],
  ['Requirements Documentation', 'BRDs, FRDs, PRDs, user stories, acceptance criteria and functional specifications.'],
  ['Web & Mobile Project Management', 'Coordination of web, Android and iOS development from discovery through release.'],
  ['UAT & Release Coordination', 'Business validation, defect follow-up, QA coordination and release readiness.'],
  ['AI & Digital Transformation Planning', 'AI feature requirements, workflow analysis and automation opportunity assessment.'],
]

export const skills: [string, string[]][] = [
  [
    'Business analysis',
    [
      'Business requirements gathering',
      'Stakeholder discovery',
      'Business process analysis',
      'Process mapping and gap analysis',
      'BRD, FRD and PRD documentation',
      'Functional specifications',
      'User stories and acceptance criteria',
      'User journey and workflow mapping',
      'REST API requirements',
      'Requirements validation',
    ],
  ],
  [
    'Project management',
    [
      'Technical and software project management',
      'Project planning and delivery tracking',
      'Agile and Scrum',
      'Software development lifecycle (SDLC)',
      'Sprint planning and reviews',
      'Risk and dependency management',
      'Scope and change management',
      'Stakeholder communication',
      'Cross-functional team coordination',
      'Release and handover management',
    ],
  ],
  [
    'Product management',
    [
      'Product ownership',
      'Product discovery and strategy',
      'Product roadmap planning',
      'MVP scope planning',
      'Feature prioritization',
      'Product backlog management',
      'User journey mapping',
      'Product lifecycle management',
      'Feature requirements and validation',
    ],
  ],
  [
    'Technical and quality',
    [
      'Web, Android and iOS delivery',
      'REST API integration coordination',
      'User acceptance testing (UAT)',
      'QA and defect coordination',
      'Release readiness and production verification',
      'AI feature requirements and validation',
      'FinTech and financial data workflows',
      'SaaS and healthcare product delivery',
    ],
  ],
  [
    'Tools',
    ['Jira', 'Confluence', 'Figma', 'Postman', 'Notion', 'ClickUp', 'Asana', 'Trello', 'Microsoft Excel', 'Git'],
  ],
]

export const education = [
  {
    degree: 'Master of Project Management',
    school: 'Air University, Islamabad',
    period: '2024 – 2026',
    note: 'Research thesis: The Impact of Artificial Intelligence Adoption on Sustainable Project Outcomes in Pakistan’s IT Industry, with Decision Making as a Mediator and Organizational Readiness as a Moderator.',
  },
  {
    degree: 'Bachelor of Science in Software Engineering',
    school: 'City University of Science and Information Technology, Peshawar',
    period: '2018 – 2022',
    note: '',
  },
]
