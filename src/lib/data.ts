export const nav = [
  { label: "About", href: "#about" },
  { label: "Ventures", href: "#ventures" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
];

export const hero = {
  eyebrow: "Career Manifest — Est. 2011",
  name: "Dhanushka Kariyawasam",
  tagline: "Entrepreneur & Multi-Industry Operations Professional",
  sub: "Building businesses across food & trade, hospitality, and finance — from Galle, Sri Lanka to the Gold Coast, Australia.",
};

export const heroStats = [
  { value: "10+", label: "Years in Finance & Banking" },
  { value: "2", label: "Ventures Founded" },
  { value: "2", label: "Countries Operated In" },
];

export const about = {
  paragraphs: [
    "I'm a founder and operations professional with over a decade of experience spanning banking and finance, product-based entrepreneurship, and hospitality management. I founded DKNS Marketing in 2011, sourcing and exporting premium Sri Lankan tea and cinnamon, and later co-founded South Scooters and Daffodils Hill Cabana, a scooter rental service and vacation villa in Galle that I manage remotely from Australia.",
    "Before entrepreneurship became my full-time focus, I spent almost 11 years at Senkadagala Finance PLC, rising to Manager and overseeing credit evaluation, recoveries, and branch operations. Since relocating to Australia, I've been broadening my skill set across food safety and quality (HACCP, GMP, ISO 22000), manufacturing operations, real estate, and mortgage broking — building a versatile, cross-industry foundation for what's next.",
  ],
};

export type Venture = {
  icon: string;
  title: string;
  meta: string;
  description: string;
  highlights: string[];
  tags: string[];
};

export const ventures: Venture[] = [
  {
    icon: "🌿",
    title: "DKNS Marketing",
    meta: "Founder · Self-employed · Galle, Sri Lanka · Aug 2011 – Present",
    description:
      "A product-based business sourcing and supplying premium Sri Lankan tea and cinnamon, built on quality, authenticity, and customer satisfaction.",
    highlights: [
      "Sourced high-quality tea and cinnamon from trusted suppliers",
      "Developed branding, packaging, and product positioning",
      "Promoted products through social media and digital platforms",
      "Managed customer inquiries, orders, and sales operations",
    ],
    tags: ["Product Sourcing", "Food & Beverage Business", "Branding", "Sales & Marketing"],
  },
  {
    icon: "🛵",
    title: "South Scooters & Daffodils Hill Cabana",
    meta: "Founder & Remote Operations Manager · Self-employed · Galle, Sri Lanka (Remote) · Dec 2023 – Present",
    description:
      "Oversee a trusted scooter rental service and a premium vacation rental villa, managing both remotely from Australia while leading local teams on the ground.",
    highlights: [
      "Coordinated local teams and day-to-day operations remotely",
      "Managed online bookings, reservations, and customer communications",
      "Oversaw fleet management, villa maintenance, and housekeeping",
      "Developed marketing strategies to grow bookings and brand visibility",
      "Streamlined booking processes through WhatsApp, email, and online platforms",
    ],
    tags: [
      "Remote Team Management",
      "Hospitality Management",
      "Vacation Rental Management",
      "Travel & Tourism",
    ],
  },
];

export type ExperienceEntry = {
  period: string;
  duration: string;
  location: string;
  title: string;
  org: string;
  icon: string;
  description?: string;
  highlights?: string[];
  tags?: string[];
};

export const experience: ExperienceEntry[] = [
  {
    period: "Jan 2026 – Present",
    duration: "7 mos",
    location: "Gold Coast, Australia",
    title: "AI Software & Web Developer",
    org: "Freelance · Remote",
    icon: "🤖",
    highlights: [
      "Design and develop AI-powered software and business automation platforms",
      "Build modern web applications using Next.js, React, TypeScript, Tailwind CSS, and PostgreSQL",
      "Create premium websites with responsive UI/UX and high-performance architecture",
      "Integrate AI features such as intelligent assistants, document processing, workflow automation, and analytics",
      "Deploy and manage applications on Vercel, including custom domains and cloud databases",
      "Work directly with clients to gather requirements, design solutions, and deliver production-ready software",
    ],
    tags: [
      "AI Development",
      "Full-Stack Development",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Vercel",
      "Figma",
      "UI/UX Design",
      "API Integration",
    ],
  },
  {
    period: "Oct 2025 – Present",
    duration: "1 yr 2 mos",
    location: "Yatala, Gold Coast, AU",
    title: "Production Supervisor & Planner",
    org: "Full-time · On-site",
    icon: "🏭",
    highlights: [
      "Supervise capsule manufacturing and blending, ensuring production targets are achieved",
      "Plan and schedule production, coordinating workforce, capacity, raw materials, and inventory across cross-functional departments",
      "Monitor production KPIs and drive continuous improvement in efficiency, filling accuracy, and equipment performance",
      "Perform bottling line setup, machine troubleshooting, parameter adjustments, and operational improvements",
      "Operate and monitor automatic capsule filling machines for capsule production",
      "Support packaging operations and warehouse activities including material movement and inventory handling",
      "Possess basic knowledge of gummy manufacturing equipment and gummy production processes",
      "Conduct machine setup, cleaning, maintenance, reassembly, and troubleshooting to minimise downtime",
      "Prepare and review SOPs, BMRs, batch records, production documentation, and compliance reports",
      "Participate in production planning, scheduling, and coordination with cross-functional departments",
      "Conduct HACCP validation and verification activities to maintain food/pharmaceutical safety standards",
      "Ensure all manufacturing activities comply with GMP, safety, and quality requirements",
      "Collaborate with QA, QC, Warehouse, Maintenance, and Production teams to improve operational efficiency",
      "Train employees on SOPs, GMP requirements, safety procedures, and machine operation",
      "Assist with audits, corrective actions, and continuous improvement initiatives",
    ],
  },
  {
    period: "Oct 2024 – Oct 2025",
    duration: "1 yr 1 mo",
    location: "Yatala, Gold Coast, AU",
    title: "Production Operator",
    org: "BJP Laboratories · Full-time · On-site",
    icon: "🏭",
    description:
      "Operated and monitored automatic capsule machines (NJP 2500, NJP 3800, NJP 500, S40 EN, NSF 600, Ultra 8 II), including powder and liquid capsule lines, ensuring smooth production.",
    highlights: [
      "Performed machine setup, cleaning, reassembly, and maintenance",
      "Executed dispensing, mixing, and sorting in compliance with Good Manufacturing Practices (GMP)",
      "Sampled and handled raw materials; dispensed, mixed, and blended pharmaceutical ingredients",
      "Assisted in troubleshooting machinery to minimize downtime",
    ],
  },
  {
    period: "Mar 2018 – Aug 2024",
    duration: "6 yrs 6 mos",
    location: "Deniyaya, Sri Lanka",
    title: "Manager",
    org: "Senkadagala Finance PLC · Full-time · On-site",
    icon: "🏦",
    highlights: [
      "Supervised inspections, credit appraisal, and credit investigation/evaluation",
      "Managed customer evaluation activities: repayment capacity, earning capacity, business position, and account turnover",
      "Handled recoveries and RMV transaction procedures, and all other credit functions",
      "Managed and motivated marketing executives; organized training programs",
      "Drove leasing and hire purchase targets, business promotions, and business introducer appointments",
      "Oversaw all branch administration policies and procedures",
    ],
  },
  {
    period: "Dec 2013 – Mar 2018",
    duration: "4 yrs 4 mos",
    location: "Galle, Sri Lanka",
    title: "Senior Executive",
    org: "Senkadagala Finance PLC · Full-time · On-site",
    icon: "🏦",
    tags: ["General Office Work", "Marketing"],
  },
];

export type EducationEntry = {
  title: string;
  meta: string;
  description?: string;
};

export const education: EducationEntry[] = [
  {
    title: "CPP41419 Certificate IV in Real Estate Practice (QLD)",
    meta: "Entry Education · Issued Apr 2026",
  },
  {
    title: "Diploma of Finance and Mortgage Broking Management",
    meta: "Entry Education · Sep 2025 – Apr 2026",
    description:
      "Practical case studies in lending and mortgage assessment, including client profiling, loan structuring, and compliance requirements.",
  },
  {
    title: "Certificate III in Civil Construction",
    meta: "Final Trim Training · May 2025 – Jun 2025",
    description:
      "Construction management fundamentals, forklift operation, high-risk work management, and civil construction safety.",
  },
  {
    title: "Diploma in Professional Human Resource Management",
    meta: "Chartered Institute of Personnel Management (CIPM) · Jan 2015 – Nov 2015 · Grade: Merit Pass",
    description:
      "Workforce planning, recruitment and selection, reward management, employee relations, performance management, and change management.",
  },
  {
    title: "Diploma in Business Finance & Bank Management",
    meta: "Institute of Bankers of Sri Lanka (IBSL) · Jan 2014 – Aug 2014 · Grade: Merit",
    description:
      "Management for financial organizations, leasing and insurance, project appraisal and financing, strategic planning for finance and banking.",
  },
  {
    title: "Advanced Certificate Course in Marketing Management",
    meta: "National Institute of Business Management (NIBM) · Jul 2012 – Mar 2013 · Grade: B+ Merit",
    description:
      "Marketing concepts, consumer behaviour and branding, service and electronic marketing, and promotional practices.",
  },
  {
    title: "Advanced Level, Commerce Stream",
    meta: "St. Aloysius' College · Jan 1996 – Aug 2009",
    description: "Business Studies, Accounting, and Economics.",
  },
];

export const certifications = [
  {
    title: "Internal Food Safety Auditor ISO 22000:2018 & ISO 19011:2018",
    meta: "SAI Global · Issued Jun 2026 · Expires Jun 2036",
  },
  { title: "Food Safety Culture — Manager Course", meta: "SAI Global · Issued May 2026" },
  { title: "GMP for Food Safety and ISO 22000", meta: "GxP Training · Issued Jun 2026 · Expires Jan 2027" },
  { title: "CPP41419 Certificate IV in Real Estate Practice (QLD)", meta: "Entry Education · Issued Apr 2026" },
  { title: "HACCP Validation and Verification", meta: "Intertek SAI Global · Issued Apr 2026" },
  { title: "Diploma of Finance and Mortgage Broking Management", meta: "Entry Education · Issued Apr 2026" },
  { title: "Quality Control Training", meta: "Intertek SAI Global · Issued Jan 2026" },
  { title: "Creating a Strong Food Safety Culture through Leading Change", meta: "SAI Global" },
  { title: "FBPAUD4001 – Assess Compliance with Food Safety Programs", meta: "SAI Global" },
  { title: "Online Allergen Management", meta: "SAI Global" },
  { title: "Online HACCP Refresher", meta: "SAI Global" },
  { title: "Forklift Certification", meta: "Final Trim Training · Issued Jun 2025" },
  {
    title: "Principles and Applications of HACCP",
    meta: "Intertek SAI Global · Issued Jan 2026 · Expires Jan 2031",
  },
];

export const skillGroups = [
  {
    category: "Technology & Development",
    tags: [
      "AI Development",
      "Full-Stack Development",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Vercel",
      "Figma",
      "UI/UX Design",
      "API Integration",
    ],
  },
  {
    category: "Business & Entrepreneurship",
    tags: [
      "Product Sourcing",
      "Food & Beverage Business",
      "Branding",
      "Sales & Marketing",
      "Customer Engagement",
      "Business Development",
      "Business Strategy",
    ],
  },
  {
    category: "Operations & Hospitality",
    tags: [
      "Remote Team Management",
      "Operations Management",
      "Hospitality Management",
      "Vacation Rental Management",
      "Fleet Management",
      "Customer Experience",
      "Online Booking Management",
      "Travel & Tourism",
    ],
  },
  {
    category: "Finance & Banking",
    tags: [
      "Financial Analysis",
      "Administration",
      "Credit Evaluation",
      "Risk Assessment",
      "Mortgage Broking",
      "CRM",
    ],
  },
  {
    category: "HR & Management",
    tags: ["Human Resources (HR)", "Strategic HR Planning"],
  },
  {
    category: "Quality, Safety & Manufacturing",
    tags: [
      "Manufacturing",
      "Production Planning & Scheduling",
      "Production Supervision",
      "Workforce & Capacity Planning",
      "Batch Production Management",
      "Inventory & Raw Material Management",
      "Production KPI Monitoring",
      "Machine Setup & Troubleshooting",
      "Production Equipment",
      "GMP",
      "ISO 22000",
      "HACCP Compliance",
      "Food Safety",
      "Quality Assurance",
      "Internal Audits",
    ],
  },
  {
    category: "Trades & Compliance",
    tags: ["Forklift Operation", "Construction Safety"],
  },
];

export const contact = {
  eyebrow: "Correspondence",
  title: "Get in Touch",
  lead: "Interested in working together, sourcing Sri Lankan tea & cinnamon, booking a stay, or just want to connect?",
  email: "khdanushka@gmail.com",
  linkedin: "https://www.linkedin.com/in/dhanushka-kariyawasam-473526325/",
};

export const footer = {
  text: "Based in Gold Coast, Australia & Galle, Sri Lanka.",
};
