export interface SkillCategory {
  id: string;
  title: string;
  filterGroup: "all" | "backend" | "frontend" | "databases" | "devops";
  accentColor: string;
  dotClass: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  tech: string[];
  description: string;
  highlights: string[];
}

export interface CareerItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  badge: string;
  accent: "primary" | "blue" | "purple";
  highlights: string[];
  tech: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  accent: "purple" | "blue" | "green" | "yellow";
  highlights?: string[];
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const PROFILE = {
  name: "Ramshad C",
  role: "PHP Laravel Developer",
  tagline: "PHP Laravel Developer",
  statusBadge: "PHP Laravel Developer • Dubai, UAE · Available Immediately",
  experienceYears: "4",
  email: "ramshadaman@gmail.com",
  phone: "+971 507475354",
  phoneHref: "tel:+971507475354",
  whatsapp: "+91 8289852160 (WhatsApp)",
  whatsappHref: "https://wa.me/918289852160",
  location: "Dubai, UAE",
  nationality: "Indian",
  visaStatus: "Visit Visa",
  availability: "Immediate",
  // Add your profile and resume URLs below to enable those buttons/links
  github: "",
  linkedin: "",
  leetcode: "",
  website: "",
  resumeUrl: "",
  summary:
    "Laravel and PHP Developer with 4 years of experience building scalable MVC web applications with MySQL. Skilled in RESTful APIs, payment gateway and third-party API integrations, role-based access control (RBAC), database optimization, and bulk data processing. Experience in e-commerce, ERP, and real-time dashboard applications using Laravel, React.js, and Node.js.",
  languages: [
    { name: "English", level: "Fluent / Professional Working Proficiency" },
    { name: "Malayalam", level: "Native" },
    { name: "Hindi", level: "Conversational" },
    { name: "Tamil", level: "Conversational" },
  ] as LanguageItem[],
};

export const HERO_ROLES = [
  "PHP Laravel Developer",
  2000,
  "RESTful API & Integration Specialist",
  2000,
  "MySQL & Performance Optimizer",
  2000,
  "Laravel · React.js · Node.js Builder",
  2000,
];

export const HERO_STATS = [
  { label: "Years Experience", value: "4" },
  { label: "Key Projects", value: "5" },
  { label: "Core Stack", value: "Laravel · PHP · MySQL" },
  { label: "Availability", value: "Immediate" },
];

export const ABOUT_LINES = [
  {
    num: "01",
    segments: [
      { text: "Hi! I'm " },
      { text: "Ramshad C", highlight: "primary" },
      { text: ", a " },
      { text: "PHP Laravel Developer", highlight: "blue" },
      { text: " based in Dubai, UAE." },
    ],
  },
  {
    num: "02",
    segments: [
      { text: "With " },
      { text: "4 years", highlight: "yellow" },
      { text: " of experience building " },
      { text: "scalable MVC web applications", highlight: "purple" },
      { text: " with MySQL." },
    ],
  },
  {
    num: "03",
    segments: [
      { text: "Core stack includes " },
      { text: "PHP, Laravel, Node.js, CodeIgniter, React.js", highlight: "blue" },
      { text: ", and " },
      { text: "MySQL / SQLite", highlight: "primary" },
      { text: "." },
    ],
  },
  {
    num: "04",
    segments: [
      { text: "Experienced in " },
      { text: "e-commerce, ERP, and real-time dashboards", highlight: "primary" },
      { text: " with " },
      { text: "role-based access control (RBAC)", highlight: "pink" },
      { text: "." },
    ],
  },
  {
    num: "05",
    segments: [
      { text: "Integrated " },
      { text: "ICICI Payment Gateway, Shiprocket API, FCM", highlight: "purple" },
      { text: ", and " },
      { text: "Google Maps API", highlight: "yellow" },
      { text: "." },
    ],
  },
  {
    num: "06",
    segments: [
      { text: "Focused on " },
      { text: "query optimization, composite indexing", highlight: "blue" },
      { text: ", and eliminating N+1 issues." },
    ],
  },
  {
    num: "07",
    segments: [
      { text: "Built timeout-free " },
      { text: "bulk CSV/Excel processing", highlight: "primary" },
      { text: " with Maatwebsite Excel & chunked jobs." },
    ],
  },
  {
    num: "08",
    segments: [
      { text: "Indian national on " },
      { text: "Visit Visa in Dubai, UAE", highlight: "yellow" },
      { text: " — available for immediate joining." },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend Technologies",
    filterGroup: "backend",
    accentColor: "#22c55e",
    dotClass: "bg-green-500",
    items: [
      "PHP",
      "Laravel",
      "MVC Architecture",
      "Eloquent ORM",
      "Queues",
      "Sanctum",
      "Node.js",
      "CodeIgniter",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    filterGroup: "databases",
    accentColor: "#f59e0b",
    dotClass: "bg-amber-400",
    items: ["MySQL", "Schema Design", "Query Optimization", "Indexing", "SQLite"],
  },
  {
    id: "frontend",
    title: "Frontend Technologies",
    filterGroup: "frontend",
    accentColor: "#38bdf8",
    dotClass: "bg-sky-400",
    items: ["JavaScript", "React.js", "HTML5", "CSS3", "Bootstrap", "jQuery"],
  },
  {
    id: "integrations",
    title: "Third-Party Integrations",
    filterGroup: "backend",
    accentColor: "#a855f7",
    dotClass: "bg-purple-400",
    items: [
      "ICICI Payment Gateway",
      "Shiprocket API",
      "RESTful APIs",
      "Webhooks",
      "Firebase (FCM)",
      "Google Maps API",
      "Maatwebsite Excel",
    ],
  },
  {
    id: "tools",
    title: "Version Control & Tools",
    filterGroup: "devops",
    accentColor: "#2dd4bf",
    dotClass: "bg-teal-400",
    items: ["Git", "GitHub", "GitLab", "Postman", "cPanel"],
  },
  {
    id: "cloud",
    title: "Cloud",
    filterGroup: "devops",
    accentColor: "#f472b6",
    dotClass: "bg-pink-400",
    items: ["AWS"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "01",
    title: "The Guest Room",
    subtitle: "E-commerce Platform",
    year: "2024 – Present",
    category: "E-Commerce",
    tech: [
      "Laravel",
      "PHP",
      "MySQL",
      "ICICI Payment Gateway",
      "Shiprocket API",
      "Webhooks",
      "RBAC",
    ],
    description:
      "Laravel, PHP, and MySQL e-commerce platform for a home decor shop featuring a customer storefront and an RBAC-secured admin dashboard.",
    highlights: [
      "Integrated the ICICI Payment Gateway with webhooks, CSRF protection, encrypted payloads, and automated payment reconciliation",
      "Integrated the Shiprocket REST API for label generation, shipment tracking, and order workflows",
      "Designed normalized MySQL schemas with indexing and foreign key constraints for reliable product and inventory data",
    ],
  },
  {
    id: "02",
    title: "EngineerAssist",
    subtitle: "Heavy Vehicle Service Management",
    year: "2024 – Present",
    category: "Field Service",
    tech: ["Laravel", "MySQL", "REST APIs", "Sanctum", "Firebase (FCM)", "Queues"],
    description:
      "Laravel MVC platform built for heavy-equipment clients such as JCB to manage field service job cards and maintenance scheduling.",
    highlights: [
      "Built secure REST APIs with token-based authentication (Laravel Sanctum) for mobile status updates, diagnostics, and service logs",
      "Integrated Firebase Cloud Messaging (FCM) with Laravel queues for push notifications, improving SLA response times",
    ],
  },
  {
    id: "03",
    title: "Dead Stock",
    subtitle: "Company Stock Management System",
    year: "2024 – Present",
    category: "Inventory & Bulk Data",
    tech: ["Laravel", "PHP", "MySQL", "Eloquent ORM", "Maatwebsite Excel"],
    description:
      "Multi-branch Laravel inventory system engineered to handle large stock datasets and high-volume spreadsheet imports/exports without timeouts.",
    highlights: [
      "Used Eloquent ORM, query scopes, and eager loading to eliminate N+1 query issues across multi-branch data",
      "Built CSV/Excel import and export with data validation, error reporting, and chunked processing using Maatwebsite Excel",
    ],
  },
  {
    id: "04",
    title: "Real-Time Call Center Management & Monitoring Platform",
    subtitle: "Live Operations, Dashboards & Analytics",
    year: "2024 – Present",
    category: "Real-Time Platform",
    tech: [
      "Laravel",
      "MySQL",
      "Node.js",
      "React.js",
      "Bootstrap",
      "REST APIs",
      "Webhooks",
      "RBAC",
      "Postman",
    ],
    description:
      "Real-time call management and monitoring platform built across the full SDLC for support teams and operations managers.",
    highlights: [
      "Built real-time dashboards for agent availability, call queues, interaction logs, and KPIs",
      "Connected React.js, backend services, and telephony/CRM systems using REST APIs and JSON webhooks",
      "Rebuilt legacy frontend views into modular React.js components with Bootstrap",
      "Optimized MySQL queries and composite indexes under heavy load; added RBAC, automated workflow routing, and exportable reports",
    ],
  },
  {
    id: "05",
    title: "E-MAK",
    subtitle: "Sales Force & Business Operations Management",
    year: "2022 – 2024",
    category: "Enterprise ERP",
    tech: ["Laravel", "PHP", "MySQL", "Google Maps API", "Analytics"],
    description:
      "Unified ERP-style platform in Laravel and MySQL covering sales, marketing, inventory, procurement, and logistics operations.",
    highlights: [
      "Integrated the Google Maps API for live GPS tracking, field check-ins, and territory mapping",
      "Built executive sales analytics dashboards using aggregated MySQL queries and indexing",
    ],
  },
];

export const CAREER_TIMELINE: CareerItem[] = [
  {
    id: "popit",
    role: "PHP Developer",
    company: "POPIT Solutions",
    location: "",
    period: "Sep 2024 – Present",
    badge: "Current Role",
    accent: "primary",
    highlights: [
      "Develop and maintain full-stack applications using Laravel, PHP, MySQL, and JavaScript.",
      "Improve performance with routing, caching, and database query tuning.",
      "The Guest Room (E-commerce): Built storefront and RBAC admin dashboard with ICICI Payment Gateway (webhooks, CSRF protection, encrypted payloads, automated reconciliation), Shiprocket API integration, and normalized MySQL schemas.",
      "EngineerAssist (Heavy Vehicle Service): Built Laravel MVC job-card and scheduling platform for clients like JCB, with Laravel Sanctum REST APIs and Firebase (FCM) push notifications via Laravel queues.",
      "Dead Stock (Stock Management): Built multi-branch inventory system removing N+1 queries via eager loading/query scopes, plus chunked CSV/Excel import/export using Maatwebsite Excel.",
      "Real-Time Call Center Platform: Built live KPI dashboards, REST APIs, and JSON webhooks with Laravel, MySQL, Node.js, and React.js; rebuilt legacy views in React.js/Bootstrap, optimized composite indexes, added RBAC/audit reports, and handled testing with Postman and deployment.",
    ],
    tech: [
      "Laravel",
      "PHP",
      "MySQL",
      "JavaScript",
      "React.js",
      "Node.js",
      "Sanctum",
      "Firebase (FCM)",
      "RBAC",
      "Webhooks",
    ],
  },
  {
    id: "ekatra",
    role: "PHP Developer",
    company: "EKATRA INFOTECH",
    location: "",
    period: "Jul 2022 – May 2024",
    badge: "Full-Time",
    accent: "blue",
    highlights: [
      "Built and maintained data-intensive web applications using PHP, Laravel, MySQL, JavaScript, and CSS.",
      "Used Git and GitLab for version control, code reviews, and CI/CD workflows.",
      "E-MAK (Sales Force & Business Operations): Built an ERP-style platform unifying sales, marketing, inventory, procurement, and logistics.",
      "Integrated the Google Maps API for live GPS tracking, field check-ins, and territory mapping.",
      "Built executive sales analytics dashboards using aggregated MySQL queries and indexing.",
    ],
    tech: [
      "PHP",
      "Laravel",
      "MySQL",
      "JavaScript",
      "CSS3",
      "Google Maps API",
      "Git",
      "GitLab",
      "CI/CD",
    ],
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA) — Computer Science and IT",
    institution: "Yenepoya University",
    location: "Mangalore, India",
    period: "Pursuing (Expected Completion: 2027)",
    accent: "purple",
  },
  {
    id: "diploma",
    degree: "Diploma in Computer Engineering",
    institution: "EKNMM Polytechnic College",
    location: "Kannur, India",
    period: "",
    accent: "blue",
  },
  {
    id: "plustwo",
    degree: "Plus Two (Computer Science)",
    institution: "Chembilode HSS",
    location: "Kannur, India",
    period: "",
    accent: "green",
  },
];

export const ACHIEVEMENTS = [
  {
    icon: "💳",
    title: "Payment & Third-Party Integrations",
    description:
      "Production integrations including ICICI Payment Gateway with webhooks and encrypted payloads, Shiprocket REST API, Firebase (FCM), and Google Maps API.",
    tag: "Integrations",
  },
  {
    icon: "⚡",
    title: "Database Optimization & Bulk Data",
    description:
      "Eliminated N+1 queries with eager loading and query scopes, added composite indexing, and built timeout-free chunked CSV/Excel processing via Maatwebsite Excel.",
    tag: "Performance",
  },
  {
    icon: "🚀",
    title: "Full-SDLC Real-Time Delivery",
    description:
      "Owned backend APIs, modular React.js frontend rebuilds, RBAC, Postman API testing, deployment, and bug fixing across e-commerce, ERP, and call center systems.",
    tag: "Engineering",
  },
  {
    icon: "📍",
    title: "Based in Dubai, UAE",
    description:
      "Indian national currently on a Visit Visa with immediate availability for PHP Laravel and full-stack developer roles.",
    tag: "Immediate",
  },
];
