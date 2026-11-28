// Single source of truth for all portfolio content.
// Cards, case studies and SEO all read from here, so they can't drift apart.

export const profile = {
  name: "Ashan Wisal",
  firstName: "Ashan",
  role: "Full-Stack Developer",
  email: "ashanwisal08@gmail.com",
  github: "https://github.com/ashanWisal",
  linkedin: "https://www.linkedin.com/in/ashan-wisal-63a43232b",
  location: "Lahore, Pakistan",
  timeZone: "Asia/Karachi",
  availability: "Available for new projects",
  // Optional: paste a Calendly / Cal.com link to show a "Book a call" button.
  bookingUrl: "",
  // Optional: path to a PDF in client/public, e.g. "/ashan-wisal-cv.pdf".
  resumeUrl: "",
  siteUrl: "https://ashan-portfolio786.netlify.app",
  // Web3Forms access key (https://web3forms.com). Public by design, safe to keep here.
  // When set, the contact form emails messages straight to `email` above.
  web3formsKey: "dbe41d2d-4936-428c-aea5-d761e7b60405",
};

export type ProjectStatus = "live" | "launching";
export type ProjectKind = "saas" | "ecommerce";

export type Project = {
  slug: string;
  kind: ProjectKind;
  name: string;
  client: string;
  category: string;
  region: string;
  year: string;
  role: string;
  summary: string;
  status: ProjectStatus;
  url?: string;
  cover: string;
  gallery: { src: string; alt: string }[];
  challenge: string;
  built: string[];
  outcomes: string[];
  stack: string[];
  featured?: boolean;
  /** Card scene: brand colours, which screenshots to layer, and the one-line result. */
  showcase: {
    c1: string;
    c2: string;
    site: string;
    dash?: string;
    phone?: string;
    outcome: [highlight: string, rest: string];
  };
};

const img = (name: string) => `/images/projects/${name}.webp`;

export const projects: Project[] = [
  {
    slug: "sumero",
    showcase: {
      c1: "rgb(46 94 58 / .75)",
      c2: "rgb(207 214 168 / .22)",
      site: img("sumero-hero"),
      dash: img("sumero-admin-overview"),
      outcome: ["3 apps", " on one API · live in the US"],
    },
    kind: "saas",
    name: "Sumero Health",
    client: "Sumero",
    category: "Telehealth platform",
    region: "United States",
    year: "2026",
    role: "Full-Stack Developer",
    summary:
      "A longevity and primary-care telehealth platform: patient app, clinician EMR portal and admin CRM on one API, with an AI care assistant.",
    status: "live",
    url: "https://sumerohealth.com/",
    cover: img("sumero-admin-overview"),
    gallery: [
      { src: img("sumero-hero"), alt: "Sumero Health homepage hero with membership call to action" },
      { src: img("sumero-patient-home"), alt: "Patient dashboard with device connection, ERO assistant and next-step cards" },
      { src: img("sumero-patient-booking"), alt: "Patient booking a visit with their clinician on a calendar" },
      { src: img("sumero-admin-overview"), alt: "Admin overview with users, paying members, payments and activity feed" },
      { src: img("sumero-admin-pharmacy"), alt: "Admin pharmacy catalogue for compounded prescriptions" },
      { src: img("sumero-ero"), alt: "Meet ERO page introducing the AI care assistant" },
    ],
    challenge:
      "A US longevity clinic needed one system for everything a membership patient touches: video visits, lab work, prescriptions, billing and ongoing messages with their clinician, plus tools for the clinicians and admins behind it.",
    built: [
      "Patient web app in React 19 and Redux Toolkit with Stripe checkout, lab testing, pharmacy and order flows.",
      "One dashboard with two roles: a clinician EMR portal (charts, notes, meetings, messaging) and an admin CRM (users, consultants, blog, shop, audit logs).",
      "NestJS API on PostgreSQL with BullMQ background jobs, Socket.IO real-time messaging, Twilio and Stripe.",
      "E-prescribing through Photon Health, and a proxy to the Python AI service that powers ERO.",
    ],
    outcomes: [
      "Live in the US at sumerohealth.com",
      "Three apps sharing one API and one login system",
      "Real-time patient–clinician messaging",
    ],
    stack: ["React 19", "NestJS", "PostgreSQL", "Redux Toolkit", "Socket.IO", "BullMQ", "Stripe", "Twilio", "MUI", "Tailwind CSS"],
    featured: true,
  },
  {
    slug: "lincoln-labs",
    showcase: {
      c1: "rgb(20 70 150 / .8)",
      c2: "rgb(30 111 208 / .25)",
      site: img("lincoln-hero"),
      dash: img("lincoln-admin-restrictions"),
      outcome: ["43 products", " · orders sync to ShipStation"],
    },
    kind: "ecommerce",
    name: "Lincoln Labs",
    client: "Lincoln Labs Ltd",
    category: "Headless e-commerce",
    region: "United Kingdom",
    year: "2026",
    role: "Full-Stack Developer",
    summary:
      "A headless store for a UK research-peptide supplier: a 40+ product catalogue with strength variants, volume pricing, and fulfilment and marketing automations.",
    status: "launching",
    cover: img("lincoln-hero"),
    gallery: [
      { src: img("lincoln-hero"), alt: "Lincoln Labs homepage hero with product vials" },
      { src: img("lincoln-catalog"), alt: "Lincoln Labs catalogue with range and price filters" },
      { src: img("lincoln-product"), alt: "BPC-157 product page with strength options and quantity-break pricing" },
      { src: img("lincoln-admin-restrictions"), alt: "Custom admin page for age and shipping restriction rules with a decision log" },
    ],
    challenge:
      "The client needed a store that presents technical products clearly (strength, format, batch information), rewards bulk orders, and hands orders straight to fulfilment and email marketing without manual work.",
    built: [
      "Medusa v2 commerce backend and Next.js 15 storefront with a filterable catalogue by range, strength and price.",
      "Buy-more-pay-less pricing using Medusa price tiers, so cart, checkout and order totals stay consistent.",
      "ShipStation integration that pushes paid orders and backfills tracking from webhooks.",
      "Klaviyo events (placed order, started checkout) for abandoned-cart flows, SMTP transactional email with admin-managed settings, Stripe/NMI payments and S3 media.",
      "Custom admin extensions: a compliance rules engine (minimum age, ship-to countries) with a log of every allow/block decision, plus contact-message and newsletter inboxes.",
    ],
    outcomes: [
      "43 products seeded across 3 collections",
      "Orders flow to fulfilment automatically",
      "Age and country rules enforced at checkout",
      "Launching at lincolnlabshop.com",
    ],
    stack: ["Next.js 15", "Medusa v2", "TypeScript", "PostgreSQL", "Stripe", "ShipStation", "Klaviyo", "AWS S3", "Docker"],
    featured: true,
  },
  {
    slug: "ablabs",
    showcase: {
      c1: "rgb(168 121 47 / .75)",
      c2: "rgb(232 211 168 / .22)",
      site: img("ablabs-hero"),
      dash: img("ablabs-admin-orders"),
      phone: img("ablabs-mobile"),
      outcome: ["Off Shopify", " · per-country pricing, clean URLs"],
    },
    kind: "ecommerce",
    name: "Ablabs Research",
    client: "Ablabs",
    category: "Shopify → headless migration",
    region: "United Kingdom",
    year: "2025",
    role: "Full-Stack Developer",
    summary:
      "Moving a UK research-compounds brand from Shopify to a custom Medusa and Next.js storefront with region-aware pricing and rich product documentation.",
    status: "launching",
    cover: img("ablabs-hero"),
    gallery: [
      { src: img("ablabs-hero"), alt: "Ablabs Research homepage hero with product range" },
      { src: img("ablabs-catalog"), alt: "Ablabs research catalogue with compound and format filters" },
      { src: img("ablabs-product"), alt: "Methylene Blue Solution product page with concentration and size variants" },
      { src: img("ablabs-admin-orders"), alt: "Medusa admin order list for the Ablabs store" },
      { src: img("ablabs-mobile"), alt: "Ablabs homepage on a mobile screen" },
    ],
    challenge:
      "The brand had outgrown its Shopify theme. It wanted full control over product presentation, multi-region pricing and long-form educational content, without losing a clean shopping flow.",
    built: [
      "Next.js 15 App Router storefront on a Medusa v2 backend, with server actions as the data layer.",
      "Country-aware middleware that resolves region from the URL or Cloudflare/Vercel geo headers while keeping URLs clean.",
      "Catalogue filters by compound and format, and variant pickers for concentration and pack size.",
      "CMS-style content pages for product education alongside the commerce routes.",
      "Medusa admin for orders, products, inventory and promotions, so the team runs the store without a developer.",
    ],
    outcomes: [
      "Replaces the existing Shopify store",
      "Clean URLs with per-country pricing",
      "Responsive from mobile to desktop",
    ],
    stack: ["Next.js 15", "Medusa v2", "React 19", "TypeScript", "PostgreSQL", "Tailwind CSS", "Turborepo"],
  },
  {
    slug: "autycloud",
    showcase: {
      c1: "rgb(43 92 255 / .6)",
      c2: "rgb(120 160 255 / .2)",
      site: img("autycloud"),
      outcome: ["One system", " for bookings, fleet and customers"],
    },
    kind: "saas",
    name: "AutyCloud",
    client: "AutyCloud",
    category: "Car rental CRM",
    region: "Australia · USA · UAE",
    year: "2025",
    role: "Full-Stack Developer",
    summary:
      "An all-in-one car rental management and CRM platform covering bookings, fleet monitoring and customer management.",
    status: "live",
    url: "https://www.autycloud.com/",
    cover: img("autycloud"),
    gallery: [{ src: img("autycloud"), alt: "AutyCloud car rental platform website" }],
    challenge:
      "Rental businesses in Australia, the USA and Dubai were running fleets on spreadsheets and disconnected tools. They needed bookings, vehicles and customers in one place.",
    built: [
      "Next.js and TypeScript front end with Redux state management.",
      "Laravel (PHP) backend on MySQL for bookings, fleet and customer records.",
      "Admin interface for day-to-day rental operations.",
    ],
    outcomes: ["Live at autycloud.com", "Serving rental businesses in 3 markets"],
    stack: ["Next.js", "TypeScript", "Laravel", "PHP", "Redux", "Tailwind CSS", "MySQL"],
  },
  {
    slug: "stratum-x",
    showcase: {
      c1: "rgb(20 140 150 / .6)",
      c2: "rgb(90 200 210 / .18)",
      site: img("stratum-x"),
      outcome: ["Real-time", " fleet and supply-chain monitoring"],
    },
    kind: "saas",
    name: "Stratum-X",
    client: "Cervello Global",
    category: "Logistics admin panel",
    region: "United States",
    year: "2024",
    role: "Frontend Developer",
    summary:
      "A logistics operations admin panel for a US defence contractor, with real-time monitoring, analytics, and fleet and supply-chain management.",
    status: "live",
    url: "https://www.cervello.global/",
    cover: img("stratum-x"),
    gallery: [{ src: img("stratum-x"), alt: "Stratum-X logistics admin dashboard" }],
    challenge:
      "Operations teams needed a single view of fleet and supply-chain data with live updates and analytics, behind secure role-based access.",
    built: [
      "React and TypeScript dashboard with Material UI and Redux.",
      "Real-time monitoring and analytics views for fleet and supply-chain data.",
      "JWT-secured access backed by a NestJS and MongoDB API.",
    ],
    outcomes: ["Used by Cervello Global operations teams"],
    stack: ["React", "TypeScript", "NestJS", "MongoDB", "Material UI", "Redux", "JWT"],
  },
  {
    slug: "codeupscale",
    showcase: {
      c1: "rgb(110 70 230 / .6)",
      c2: "rgb(160 130 255 / .2)",
      site: img("codeupscale"),
      outcome: ["3 offices", " · lead capture for enterprise buyers"],
    },
    kind: "saas",
    name: "CodeUpScale",
    client: "CodeUpScale",
    category: "Agency website",
    region: "USA · UK · Pakistan",
    year: "2024",
    role: "Full-Stack Developer",
    summary:
      "The marketing website for a software and AI development agency with offices in New York, Birmingham and Lahore.",
    status: "live",
    url: "https://codeupscale.com/",
    cover: img("codeupscale"),
    gallery: [{ src: img("codeupscale"), alt: "CodeUpScale agency website homepage" }],
    challenge:
      "The agency needed a site that explains a wide service range (web, apps, AI/ML, Salesforce, DevOps) and three engagement models to enterprise buyers, and turns visits into leads.",
    built: [
      "React front end with Material UI and Tailwind CSS.",
      "NestJS and Node.js backend on MySQL.",
      "Lead capture with Nodemailer email notifications.",
    ],
    outcomes: ["Live at codeupscale.com"],
    stack: ["React", "Node.js", "NestJS", "MySQL", "MUI", "Tailwind CSS", "Nodemailer"],
  },
];

export const clients = ["Sumero Health", "Lincoln Labs", "Ablabs", "AutyCloud", "Cervello Global", "CodeUpScale"];

export const services = [
  {
    title: "SaaS platforms & dashboards",
    body: "Admin panels, CRMs and multi-role portals with real-time data, auth and the integrations your team relies on.",
    points: ["Role-based dashboards", "Real-time updates", "Payments & subscriptions"],
    icon: "layout",
  },
  {
    title: "Headless e-commerce",
    body: "Custom stores on Medusa and Next.js for brands that have outgrown Shopify themes.",
    points: ["Variants & volume pricing", "Fulfilment & email automation", "Shopify migration"],
    icon: "cart",
  },
  {
    title: "Full-stack web apps",
    body: "From database schema to deployed product: NestJS or Node APIs, React front ends, background jobs, third-party APIs, and the pipeline that ships it.",
    points: ["NestJS / Node.js APIs", "PostgreSQL / MongoDB", "Docker, CI/CD & AWS deploys"],
    icon: "layers",
  },
  {
    title: "Frontend from Figma",
    body: "Pixel-accurate, responsive, accessible interfaces with tasteful motion, built fast and easy to maintain.",
    points: ["React / Next.js", "Tailwind & MUI", "Animation & polish"],
    icon: "pen",
  },
];

export const stats = [
  { value: 6, suffix: "", label: "Products shipped" },
  { value: 4, suffix: "", label: "Countries served" },
  { value: 3, suffix: "+", label: "Years building" },
  { value: 8, suffix: "+", label: "Integrations" },
];

export const process = [
  { title: "Discovery call", body: "A 20-minute call about your goals, users and deadline. You'll get honest advice even if I'm not the right fit." },
  { title: "Proposal & plan", body: "A written scope, milestones and a fixed quote or hourly estimate, so you know what you're paying for." },
  { title: "Build with weekly demos", body: "Working software every week on a staging link. You give feedback early, not at the end." },
  { title: "Launch & support", body: "Deployment, a handover walkthrough and a support window for fixes after launch." },
];

export type Experience = {
  company: string;
  role: string;
  type: string;
  period: string;
  location?: string;
  body: string;
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "EcommerceSteem",
    role: "Senior Full-Stack Developer",
    type: "Full time",
    period: "2026 — Present",
    body: "I lead full-stack builds for US and UK clients from architecture to production, including the Sumero Health telehealth platform and the Lincoln Labs and Ablabs headless stores. I also own delivery: Docker, CI/CD pipelines, AWS and production deployments.",
    stack: ["Next.js", "NestJS", "Medusa", "PostgreSQL", "Docker", "Kubernetes", "AWS", "CI/CD"],
  },
  {
    company: "CodeUpScale",
    role: "Full-Stack Developer",
    type: "Full time",
    period: "2024 — Present",
    location: "Lahore, Pakistan",
    body: "I build full-stack web applications for agency clients, working across React and Next.js front ends and NestJS and Node.js APIs.",
    stack: ["React", "Next.js", "TypeScript", "NestJS", "MongoDB", "MySQL"],
  },
  {
    company: "4 Dot Solutions",
    role: "Frontend Developer Intern",
    type: "Internship",
    period: "2023 — 2024",
    location: "Lahore, Pakistan (Remote)",
    body: "Built UI components and improved the user experience of client web applications.",
    stack: ["HTML", "CSS", "JavaScript", "React"],
  },
];

export const skillGroups: { label: string; items: string[]; highlight?: boolean }[] = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Material UI", "shadcn/ui", "Redux Toolkit"],
  },
  { label: "Backend", items: ["Node.js", "NestJS", "Express", "Medusa", "Laravel", "Socket.IO", "Stripe"] },
  { label: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"] },
  {
    label: "DevOps & cloud",
    items: ["Docker", "Kubernetes", "AWS (EC2, S3)", "CI/CD · GitHub Actions", "Production deployment", "PM2", "Linux servers", "Vercel"],
    highlight: true,
  },
];

export const faqs = [
  {
    q: "How do you price projects?",
    a: "After a short discovery call I send either a fixed quote for a well-defined scope, or an hourly estimate for ongoing work. You'll always know the cost before anything starts.",
  },
  {
    q: "What time zone do you work in?",
    a: "Pakistan Time (UTC+5). That covers the whole UK working afternoon and US East Coast mornings, so we'll have live overlap every day.",
  },
  {
    q: "Can you work on an existing codebase?",
    a: "Yes. A lot of my work is joining existing React, Next.js, NestJS or Medusa projects and improving them without breaking what already works.",
  },
  {
    q: "Who owns the code?",
    a: "You do. The code lives in your repository from day one and everything transfers to you when the project is done.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Every project includes a support window for fixes. Ongoing maintenance and new features can continue on a monthly basis.",
  },
];

export const projectGroups: { kind: ProjectKind | "all"; label: string; blurb: string }[] = [
  { kind: "all", label: "All", blurb: "Everything I've shipped, newest first." },
  { kind: "saas", label: "SaaS & web apps", blurb: "Platforms with logins, dashboards and real-time data." },
  { kind: "ecommerce", label: "E-commerce", blurb: "Headless stores built on Medusa and Next.js." },
];

export const nav = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "experience", label: "Experience" },
  { id: "faq", label: "FAQ" },
];
