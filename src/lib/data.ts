// Single source of truth for the website and the printable CV (/cv).
// Dates and duties follow Dhanushka's own CV; certificate dates follow the certificates.

export const siteUrl = "https://dhanushka-portfolio-theta.vercel.app";
export const cvPath = "/Dhanushka-Kariyawasam-CV.pdf";

export const person = {
  name: "Dhanushka Kariyawasam",
  role: "Production Supervisor & Planner",
  location: "Gold Coast, Queensland",
  email: "khdanushka@gmail.com",
  linkedin: "https://www.linkedin.com/in/dhanushka-kariyawasam-473526325/",
  languages: "English, Sinhala",
};

export const nav = [
  { label: "Results", href: "#results" },
  { label: "Experience", href: "#experience" },
  { label: "Systems", href: "#systems" },
  { label: "Education", href: "#education" },
  { label: "Ventures", href: "#ventures" },
];

export const hero = {
  lead: "I know the whole operation, from the factory floor to the finances.",
  areas:
    "Cleaning, production, machine setup and maintenance, troubleshooting, quality, auditing, management and operations, finance, marketing.",
  sub: "I supervise and plan production in GMP supplement manufacturing, after 11 years in finance.",
};

export const facts = [
  { value: "11 months", label: "Two sections run with no reactive maintenance requests" },
  { value: "3 lines", label: "Batch manufacturing records written from scratch" },
  { value: "13 people", label: "Led as a finance branch manager" },
];

export const results = [
  {
    title: "Every batch documented",
    body: "Wrote the batch manufacturing records for blending, capsule filling and pouch packing. Each batch on those three lines is now fully documented and traceable.",
  },
  {
    title: "Eleven months without reactive maintenance",
    body: "Checked equipment condition every shift and acted on early signs of wear. In my first 11 months as supervisor, neither section raised a request for broken parts or reactive repairs.",
  },
  {
    title: "Targets everyone can see",
    body: "Set up a daily production schedule board, a cleaning schedule and KPI tracking, so the plan no longer lived in one person's head.",
  },
  {
    title: "Cover for every machine",
    body: "Trained a second layer of operators across capsule, blending, bottling and packaging, so one absence no longer puts a line at risk.",
  },
  {
    title: "Quality checked during the run",
    body: "Built in-process checks for operators to complete at each stage, and prepared the HACCP validation and verification records.",
  },
  {
    title: "A better room to work in",
    body: "Rearranged the capsule and blending rooms into a logical flow, with safer movement around equipment and easier cleaning.",
  },
];

export type ExperienceEntry = {
  period: string;
  title: string;
  org: string;
  location: string;
  summary?: string;
  points: string[];
};

export const experience: ExperienceEntry[] = [
  {
    period: "Oct 2025 – Present",
    title: "Production Supervisor & Planner",
    org: "Supplement manufacturer (name on request)",
    location: "Yatala, QLD",
    summary: "Capsule manufacturing and blending, with support across bottling, packaging and warehouse.",
    points: [
      "Supervise capsule manufacturing and blending against production targets",
      "Plan and schedule production around people, capacity, raw materials and inventory",
      "Set up, adjust and troubleshoot capsule filling machines and bottling lines",
      "Prepare and review SOPs, batch manufacturing records and compliance reports",
      "Carry out HACCP validation and verification, and support audits and corrective actions",
      "Train operators in SOPs, GMP, safety and machine operation",
      "Work with QA, QC, warehouse and maintenance to improve efficiency",
    ],
  },
  {
    period: "Jan 2026 – Present",
    title: "AI Software & Web Developer",
    org: "Freelance",
    location: "Remote",
    summary: "Independent work alongside my production role.",
    points: [
      "Design and build web applications and AI tools, mainly for manufacturing operations",
      "Connect software to sensors, scales and controllers on the production floor",
      "Take projects from requirements through to live deployment",
    ],
  },
  {
    period: "Oct 2024 – Oct 2025",
    title: "Production Operator",
    org: "BJP Laboratories",
    location: "Yatala, QLD",
    summary: "TGA-regulated pharmaceutical manufacturing.",
    points: [
      "Ran automatic powder and liquid capsule machines, including NJP 500, NJP 2500, NJP 3800, S40 EN, NSF 600 and Ultra 8 II",
      "Dispensed, weighed, sieved, milled, granulated and blended raw materials under GMP",
      "Tested product for disintegration, hardness, friability, moisture and viscosity",
      "Carried out ATP, pH and water activity testing, plus in-process and finished product checks",
      "Set up, cleaned, reassembled and maintained machines, and kept batch and test records",
    ],
  },
  {
    period: "2016 – 2022",
    title: "Branch Manager",
    org: "Senkadagala Finance PLC",
    location: "Deniyaya, Sri Lanka",
    points: [
      "Managed daily branch operations and led a team of 13",
      "Assessed credit and risk, and approved loan and lease applications",
      "Set and delivered branch strategy, targets and marketing",
      "Oversaw recoveries, cash flow, accounts and regulatory compliance",
      "Reported branch performance to senior management",
    ],
  },
  {
    period: "2011 – 2016",
    title: "Senior Executive",
    org: "Senkadagala Finance PLC",
    location: "Galle, Sri Lanka",
    points: [
      "Processed loan applications and carried out credit assessments",
      "Managed loan portfolios and repayments",
    ],
  },
];

export type SystemStatus = "Live" | "Pilot" | "Prototype";

export const systemsIntro =
  "I design these tools around problems I see on the floor, and build them using AI-assisted development. Each one is marked with how far along it is.";

export const systems: {
  name: string;
  status: SystemStatus;
  body: string;
  href?: string;
}[] = [
  {
    name: "Master Planner",
    status: "Live",
    body: "Production planning by purchase order. Works back from the customer's date through each step, and checks materials and capacity.",
  },
  {
    name: "Ask Dhanu",
    status: "Live",
    body: "A searchable library of manufacturing machine problems and their fixes, drawn from practical experience.",
    href: "https://fixwise-iota.vercel.app",
  },
  {
    name: "BIOMETRIX",
    status: "Live",
    body: "Fingerprint attendance terminal and workforce platform covering shifts, breaks and reports.",
  },
  {
    name: "DKNS Scale",
    status: "Live",
    body: "Guided raw material weighing. Readings come straight from a digital load cell, so operators never type a weight.",
  },
  {
    name: "PowerPulse",
    status: "Live",
    body: "Detects power failures on site and sends alerts when power is lost and when it returns.",
  },
  {
    name: "Line Monitor",
    status: "Pilot",
    body: "Sensor-based run, stop and output tracking for OEE, starting with one bottling line.",
  },
  {
    name: "Desiccant Dosing",
    status: "Prototype",
    body: "ESP32 and pneumatic add-on that doses one sachet per pouch. Bench tested, not yet commissioned on a machine.",
  },
];

export const capabilities = [
  {
    title: "Machinery, hands-on",
    items: [
      "Powder and liquid capsule filling",
      "Powder blending",
      "Automatic bottling lines",
      "Pouch packaging",
      "Sieving, milling and dry granulation",
      "Setup, cleaning, maintenance and troubleshooting",
    ],
  },
  {
    title: "Machinery, working knowledge",
    items: ["Tablet compression", "Sachet and single-serve packing", "Gummy manufacturing"],
  },
  {
    title: "Production management",
    items: [
      "Planning and scheduling",
      "Workforce and capacity planning",
      "Inventory and raw materials",
      "KPI monitoring",
      "Training and team leadership",
    ],
  },
  {
    title: "Quality and food safety",
    items: [
      "GMP, SOPs and batch records",
      "HACCP and ISO 22000",
      "Internal auditing",
      "Root cause and corrective action",
      "Allergen management",
    ],
  },
  {
    title: "Finance and business",
    items: [
      "Credit and risk assessment",
      "Branch management",
      "Budgets and targets",
      "Mortgage broking",
      "Sales and marketing",
    ],
  },
  {
    title: "Technology",
    items: [
      "Next.js, React, TypeScript",
      "PostgreSQL and Vercel",
      "ESP32, sensors and load cells",
      "AI tools and automation",
      "3D design and prototyping",
    ],
  },
];

export type Credential = { title: string; org: string; date?: string };

export const education: { group: string; items: Credential[] }[] = [
  {
    group: "Australia",
    items: [
      { title: "FNS50322 Diploma of Finance and Mortgage Broking Management", org: "Entry Education", date: "2026" },
      { title: "CPP41419 Certificate IV in Real Estate Practice (QLD)", org: "Entry Education", date: "2026" },
      { title: "Certificate III in Civil Construction", org: "Final Trim Training", date: "2025" },
    ],
  },
  {
    group: "Sri Lanka",
    items: [
      {
        title: "Diploma in Professional Human Resource Management, Merit",
        org: "Chartered Institute of Personnel Management (CIPM)",
        date: "2015",
      },
      {
        title: "Diploma in Business Finance & Bank Management, Merit",
        org: "Institute of Bankers of Sri Lanka (IBSL)",
        date: "2014",
      },
      {
        title: "Advanced Certificate Course in Marketing Management, Merit",
        org: "National Institute of Business Management (NIBM)",
        date: "2013",
      },
      { title: "G.C.E. Advanced Level, Commerce", org: "St. Aloysius' College, Galle", date: "2009" },
    ],
  },
];

export const certifications: Credential[] = [
  {
    title: "Online Internal Food Safety Auditor – ISO 22000:2018 and ISO 19011:2018",
    org: "SAI Global",
    date: "Aug 2026",
  },
  {
    title: "FBPAUD4001 Assess Compliance with Food Safety Programs (Statement of Attainment)",
    org: "SAI Global",
    date: "Aug 2026",
  },
  { title: "Online Allergen Management", org: "SAI Global", date: "Jun 2026" },
  { title: "GMP for Food Safety and ISO 22000", org: "GxP Training", date: "Jun 2026" },
  { title: "Online Food Safety Culture – Managers Course", org: "SAI Global", date: "May 2026" },
  { title: "Online HACCP Validation and Verification", org: "SAI Global", date: "Apr 2026" },
  { title: "Online HACCP Refresher", org: "SAI Global", date: "Jan 2026" },
  { title: "Principles and Applications of HACCP", org: "SAI Global", date: "Jan 2026" },
  { title: "Quality Control", org: "SAI Global", date: "Jan 2026" },
  { title: "Creating a Strong Food Safety Culture through Leading Change", org: "SAI Global" },
  { title: "Forklift Certification", org: "Final Trim Training", date: "Jun 2025" },
];

export const ventures = [
  {
    title: "DKNS Marketing",
    meta: "Founder, since 2011",
    body: "Sources and supplies premium Sri Lankan tea and cinnamon. I set up the supplier relationships, branding, packaging and sales.",
  },
  {
    title: "South Scooters & Daffodils Hill Cabana",
    meta: "Founder, since 2023",
    body: "Scooter rental and a holiday villa in Galle, Sri Lanka. A local team runs both day to day, and I oversee them from Australia.",
  },
];

export const contact = {
  title: "Let's talk about your production floor.",
  lead: "Email is the quickest way to reach me. I'm happy to walk through any of this in person or on a call.",
};
