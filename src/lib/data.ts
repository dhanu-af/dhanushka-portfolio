// Single source of truth for the website and the printable CV (/cv).
// Dates and duties follow Dhanushka's own CV; certificate dates follow the certificates.

export const siteUrl = "https://dhanushka-portfolio-theta.vercel.app";
export const cvPath = "/Dhanushka-Kariyawasam-CV.pdf";

export const person = {
  name: "Dhanushka Kariyawasam",
  role: "Production Supervisor & Planner",
  location: "Gold Coast, Queensland",
  email: "khdanushka@gmail.com",
  email2: "hello@askdhanu.com",
  linkedin: "https://www.linkedin.com/in/dhanushka-kariyawasam-473526325/",
  languages: "English, Sinhala",
};

export const nav = [
  { label: "Results", href: "#results" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Ventures", href: "#ventures" },
  { label: "Systems", href: "#systems" },
];

export const hero = {
  lead: "I know the whole operation, from the factory floor to the finances.",
  areas:
    "Facility, production, machine setup and maintenance, troubleshooting, warehouse and forklift operations, quality assurance and control, food safety auditing, management and operations, finance, marketing.",
  sub: "After 11 years in finance, rising to branch manager, I moved into manufacturing. Today I supervise and plan GMP production with a financier's eye for cost, risk and results.",
};

export const facts = [
  { value: "Zero", label: "Reactive maintenance requests in over a year, across capsule and blending" },
  { value: "10+", label: "Food safety and quality certificates, including internal auditor training" },
  { value: "13", label: "People led as a finance branch manager" },
  { value: "30+", label: "Software projects, from factory planning to finance and tax" },
];

export const results = [
  {
    title: "Every batch documented",
    body: "Wrote the batch manufacturing records for blending, capsule filling and pouch packing. Each batch on those three lines is now fully documented and traceable.",
  },
  {
    title: "Over a year without reactive maintenance",
    body: "Checked equipment condition every shift and acted on early signs of wear. In over a year, neither the capsule nor the blending section has raised a request for broken parts or reactive repairs.",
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
    period: "Aug 2026 – Present",
    title: "Production Supervisor & Planner",
    org: "Supplement manufacturer (name on request)",
    location: "Yatala, QLD",
    summary: "Promoted from Encapsulation & Blending Supervisor.",
    points: [
      "Plan and schedule production across departments to meet targets",
      "Coordinate people, machine capacity, raw materials and inventory",
      "Supervise daily production and manage batches under GMP, safety and quality requirements",
      "Monitor production KPIs and lead improvements in efficiency, filling accuracy and equipment performance",
      "Keep manufacturing costs under control when planning labour, materials and machine time",
      "Oversee machine setup, process adjustments and troubleshooting to minimise downtime",
      "Prepare and review SOPs, batch manufacturing records and compliance reports",
      "Carry out HACCP validation and verification to maintain food safety standards",
      "Support audits, corrective actions and root cause analysis",
      "Train employees in SOPs, GMP, safety procedures and machine operation",
      "Work with QA, QC, warehouse and maintenance to keep production moving",
    ],
  },
  {
    period: "Oct 2025 – Aug 2026",
    title: "Encapsulation & Blending Supervisor",
    org: "Same supplement manufacturer",
    location: "Yatala, QLD",
    points: [
      "Supervised capsule manufacturing and blending to achieve production targets",
      "Set up bottling lines, adjusted parameters, resolved machine faults and improved operations",
      "Operated and monitored automatic capsule filling machines",
      "Carried out machine setup, cleaning, maintenance, reassembly and troubleshooting to minimise downtime",
      "Supported packaging and warehouse work, including material movement and inventory handling",
      "Prepared and reviewed SOPs, batch manufacturing records, production documents and compliance reports",
      "Took part in production planning, scheduling and coordination across departments",
      "Conducted HACCP validation and verification to maintain food and pharmaceutical safety standards",
      "Ensured manufacturing met GMP, safety and quality requirements",
      "Worked with QA, QC, warehouse, maintenance and production teams to improve efficiency",
      "Trained employees in SOPs, GMP, safety procedures and machine operation",
      "Assisted with audits, corrective actions and continuous improvement",
      "Gained basic knowledge of gummy manufacturing equipment and processes",
    ],
  },
  {
    period: "Jan 2026 – Present",
    title: "AI Software & Web Developer",
    org: "Freelance",
    location: "Remote",
    summary: "Independent work alongside my production role.",
    points: [
      "Design and build web applications and AI tools, for manufacturing, finance, tax and other industries",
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
  "I design these tools around real problems, most of them from the factory floor, and build them using AI-assisted development. Live means online and working.";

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
    href: "https://www.askdhanu.com",
  },
  {
    name: "Dhanu Audit",
    status: "Live",
    body: "Food safety auditing site with AuditOS, a workspace that keeps audit plans, evidence, findings and corrective actions together.",
    href: "https://www.dhanuaudit.com",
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
    name: "NEXORA Finance OS",
    status: "Live",
    body: "Finance and accounting platform with double-entry ledgers, Australian payroll and an AI assistant that drafts journal entries for a person to approve.",
  },
  {
    name: "RefundPilot",
    status: "Live",
    body: "Australian tax return software. Reads uploaded documents, finds possible deductions and prepares the figures for review.",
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

export const moreSystemsTitle = "More than 20 other software projects";
export const moreSystemsNote = "Some are online and others are still in development.";

export const moreSystems: { industry: string; items: string }[] = [
  {
    industry: "Manufacturing",
    items:
      "Shift KPI and OEE sheets, batch and order calculator, floor attendance and rosters, production schedule board, manufacturing ERP, blending and capsule operations, facility quality management, AI camera monitoring",
  },
  { industry: "Lending", items: "Finance offer marketplace" },
  { industry: "Real estate", items: "Property platforms for Australia and Sri Lanka" },
  { industry: "Transport", items: "Taxi booking and goods delivery marketplace" },
  { industry: "Agriculture", items: "Tea estate management" },
  { industry: "Health and beauty", items: "AI nutrition calculator, salon booking marketplace" },
  { industry: "Education", items: "University lecturer portfolio with student hub, training content library" },
  {
    industry: "Business and personal",
    items: "AI knowledge assistant, digital agency website, personal planner, home library manager",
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
    title: "Exemplar Global-AU Management Systems Auditing (Certificate of Attainment)",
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
