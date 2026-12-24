export type Social = {
  label: string;
  value: string;
  href?: string;
};

export type ExperienceEntry = {
  company: string;
  companyHref?: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
};

export type Capability = {
  name: string;
  note: string;
};

export type StackGroup = {
  group: string;
  items: string[];
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  year: string;
  summary: string;
  detail: string;
  role: string;
  stack: string[];
  links: ProjectLink[];
};

export type Note = {
  title: string;
  meta: string;
};

export const profile = {
  name: "Viktor Zdravkovski",
  role: "Senior software engineer",
  focus: "Backend & platform",
  years: "9",
  based: "Skopje, North Macedonia",
  status: "Open to remote, full-time or B2B",
  email: "viktor@zdravkovski.com",
  socials: [
    { label: "GitHub", value: "viktorzdravkovski", href: "https://github.com/viktorzdravkovski" },
    { label: "LinkedIn", value: "viktor-zdravkovski", href: "https://www.linkedin.com/in/viktor-zdravkovski/" },
  ] satisfies Social[],
};

export const experience: ExperienceEntry[] = [
  {
    role: "Senior software engineer, co-tech lead",
    company: "Netcetera",
    companyHref: "https://www.netcetera.com",
    period: "Jan 2024 — Jun 2026",
    location: "Skopje, North Macedonia",
    summary:
      "Infostore: the internal ERP running daily operations for 1,000+ employees, from finance and resource planning to travel, sales tracking and access rights. Co-tech lead from June 2024.",
    highlights: [
      "Took over a failing integration with the Abacus accounting system that was dropping and mispopulating invoices; stabilized it, then rebuilt it. Invoice errors stopped.",
      "Isolated the integration into its own module and container, deployed through ArgoCD at least once per sprint, independently of the ERP's monthly releases.",
      "Owned the Finance domain and was the technical contact for Finance and department heads.",
      "Co-led delivery with the product owner, architect and fellow co-lead: roadmap, estimation and prioritization; consulted on architecture, new features and DevOps.",
      "Wrote the application's Kubernetes manifests and worked with Helm charts on a multi-tenant cluster, including its 2025 move from on-prem to AWS.",
      "Built Grafana dashboards that gave the team direct access to logs, memory, traffic and uptime across the ERP's applications.",
      "Extended a legacy TCL application while moving its features to Java; wrote and debugged Go components.",
      "Mentored junior and intermediate engineers; interviewed internship candidates for a year.",
    ],
  },
  {
    role: "Software engineer, senior from Jan 2023",
    company: "Netcetera",
    companyHref: "https://www.netcetera.com",
    period: "May 2020 — Dec 2023",
    location: "Skopje, North Macedonia",
    summary: "Wüest Dimensions: a real-estate valuation platform.",
    highlights: [
      "Migrated more than 15 years of client data into the platform with Spring Batch.",
      "Built a mobile-first, offline-capable React PWA that lets appraisers record photos, materials and their condition on site.",
      "Developed property valuation features in the core development team from mid-2023.",
      "Mentored two interns in 2020.",
    ],
  },
  {
    role: "React academy instructor",
    company: "Creative Hub",
    period: "Oct 2022 — Oct 2024",
    location: "Skopje, North Macedonia",
    summary: "Owned the React module of a three-part academy.",
    highlights: ["Ran the curriculum, classes, exercises and homework review."],
  },
  {
    role: "Junior software engineer",
    company: "Netcetera",
    companyHref: "https://www.netcetera.com",
    period: "Sep 2018 — May 2020",
    location: "Skopje, North Macedonia",
    summary: "key4.ch: an investment platform.",
    highlights: [
      "Built features across the platform as part of the main development team: Spring services, SOAP web services, React views, reporting and third-party integrations.",
      "Earlier, data science intern at Netcetera (Mar — May 2018): Python/Django APIs around fraud-prediction models.",
    ],
  },
  {
    role: "Full-stack developer",
    company: "VapourApps",
    period: "Feb 2017 — Feb 2018",
    location: "Skopje, North Macedonia",
    summary: "An integrated application suite for Linux. Started as a backend intern.",
    highlights: [
      "Built Python modules for the suite: Active Directory, file sharing, mail, backup and proxy.",
      "Built a PHP/SOAP payment integration.",
    ],
  },
];

export const systems = {
  statement:
    "A good system is quiet. It fails in ways you planned for, scales without drama, and is still understandable a year later.",
  capabilities: [
    {
      name: "Business-critical backends",
      note: "Java and Spring systems for investment banking, real estate and internal ERP.",
    },
    {
      name: "Integrations & data",
      note: "Rebuilt a failing finance integration and ended its invoice errors; migrated more than 15 years of client data.",
    },
    {
      name: "Deploy & monitor",
      note: "Comfortable deploying and monitoring my own services with Docker, Kubernetes, ArgoCD and Grafana.",
    },
    {
      name: "Technical direction",
      note: "Co-tech lead for two years, sharing responsibility for roadmap, estimation and technical direction.",
    },
  ] satisfies Capability[],
};

export const stack: StackGroup[] = [
  {
    group: "Backend",
    items: [
      "Java",
      "Spring Boot",
      "Spring Framework",
      "Spring Batch",
      "Hibernate/JPA",
      "REST",
      "SOAP",
      "OpenAPI",
      "Go",
      "Python",
    ],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "Oracle", "Liquibase"],
  },
  {
    group: "Platform",
    items: ["Docker", "Kubernetes", "Helm", "ArgoCD", "Jenkins", "AWS", "Rancher", "Linux", "Bash"],
  },
  {
    group: "Monitoring",
    items: ["Grafana", "Prometheus", "ELK/Loki"],
  },
  {
    group: "Testing & tools",
    items: ["JUnit", "Mockito", "Git", "Bitbucket"],
  },
  {
    group: "Frontend",
    items: ["React", "TypeScript", "JavaScript", "HTML/CSS"],
  },
];

export const projects: Project[] = [
  {
    name: "Infostore finance integration",
    year: "Netcetera",
    summary: "The link between an internal ERP for 1,000+ employees and the Abacus accounting system.",
    detail:
      "The integration was dropping and mispopulating invoices when I took it over. I stabilized it, then rebuilt it, and the invoice errors stopped. I also isolated it into its own module and container, deployed through ArgoCD at least once per sprint, independently of the ERP's monthly releases.",
    role: "Senior software engineer, co-tech lead",
    stack: ["Java", "Kubernetes", "ArgoCD"],
    links: [],
  },
  {
    name: "Wüest Dimensions",
    year: "Netcetera",
    summary: "Real-estate valuation platform, from data migration to an offline app for appraisers.",
    detail:
      "Migrated more than 15 years of client data into the platform with Spring Batch. Built a mobile-first, offline-capable React PWA that lets appraisers record photos, materials and their condition on site, then developed property valuation features in the core team.",
    role: "Software engineer, later senior",
    stack: ["Java", "Spring Batch", "React"],
    links: [],
  },
  {
    name: "GlobalLang",
    year: "Client",
    summary: "Website for an online language school, in English, Macedonian and Spanish.",
    detail:
      "A paid client project for an online language school. I designed, built and deployed its website in three languages with Astro.",
    role: "Design, development and deployment",
    stack: ["Astro"],
    links: [{ label: "globallang.org", href: "https://globallang.org" }],
  },
  {
    name: "Drum practice rig",
    year: "Personal",
    summary: "Takes the drums out of any track and keeps time for whoever replaces them.",
    detail:
      "A Python server that removes the drums from any uploaded track through stem separation, detects its BPM and drives an ESP32 metronome.",
    role: "Personal project",
    stack: ["Python", "ESP32"],
    links: [],
  },
  {
    name: "Home server",
    year: "Personal",
    summary: "The base for a home automation system in progress.",
    detail:
      "Debian on a Raspberry Pi running an MQTT broker, reachable only through a WireGuard VPN.",
    role: "Personal project",
    stack: ["Debian", "Raspberry Pi", "MQTT", "WireGuard"],
    links: [],
  },
];

export const notes: Note[] = [
  {
    title: "BSc Computer Science",
    meta: "FINKI, Skopje. Resumed Sep 2026, expected end of 2027",
  },
  {
    title: "Macedonian",
    meta: "Native",
  },
  {
    title: "English",
    meta: "Fluent",
  },
];

export const navigation = [
  { label: "Experience", href: "#experience" },
  { label: "Systems", href: "#systems" },
  { label: "Stack", href: "#stack" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];
