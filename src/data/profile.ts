/**
 * ─────────────────────────────────────────────────────────────────────────────
 * EDIT THIS FILE ONLY — everything on the site renders from here.
 *
 * Entries wrapped in [SQUARE BRACKETS] are placeholders: replace them with
 * your real information. Nothing on this site is invented — project data
 * was pulled from the public repositories at github.com/Hyguette07.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const profile = {
  /** Shown in the navbar, hero, footer and metadata. */
  name: "[YOUR NAME]",
  githubHandle: "Hyguette07",
  title: "Software Developer · Full-Stack Developer · Problem Solver",
  tagline:
    "I build reliable, scalable and user-centered systems — payroll engines, " +
    "parking platforms, utility billing and safety-management tools.",
  about: [
    "I am a passionate software developer focused on building reliable, scalable and user-centered digital solutions. I enjoy transforming ideas and real-world problems into practical software applications.",
    "Most of my work lives on the operational side of software: payroll and HR systems, parking management, equipment distribution, utility billing and safety management — systems where correctness, security and clear data flows matter.",
    "[ADD 2–3 SENTENCES ABOUT YOUR BACKGROUND, YOUR APPROACH TO PROBLEMS, AND YOUR CAREER GOALS]",
  ],
  email: "[ADD YOUR EMAIL]",
  location: "[ADD YOUR LOCATION]",
  github: "https://github.com/Hyguette07",
  linkedin: "[ADD YOUR LINKEDIN URL]",
  /** Put your PDF at public/resume.pdf (the current file is a placeholder). */
  resumeUrl: "/resume.pdf",
};

/** Only numbers that are real: repo counts come from the GitHub account. */
export const stats = [
  { value: "17", label: "Public repositories" },
  { value: "10", label: "Featured projects" },
  { value: "24", label: "Technologies" },
  { value: "[ADD]", label: "Years coding" },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "Java", "Spring Boot", "REST APIs"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "Docker", "Postman", "Swagger / OpenAPI", "VS Code", "IntelliJ IDEA"],
  },
];

export type ProjectCategory = "Full-Stack" | "Backend" | "Frontend" | "Mobile";

export interface Project {
  name: string;
  displayName: string;
  description: string;
  problem: string;
  features: string[];
  tech: string[];
  category: ProjectCategory;
  github: string;
  demo?: string;
  /** Dominant language, used to tint the generated thumbnail. */
  language: string;
  inProgress?: boolean;
}

/**
 * The first 10 repositories on github.com/Hyguette07, in the order they were
 * created. Descriptions and feature lists are taken from each repository's
 * README — no results or statistics are invented.
 */
export const projects: Project[] = [
  {
    name: "Veloura-ecommerse-project",
    displayName: "Veloura",
    description:
      "An e-commerce storefront designed to make shopping fast — the goal: shop in less than a minute.",
    problem: "Online shops that are slow to browse and check out.",
    features: ["Product storefront", "Fast, lightweight pages", "Responsive layout"],
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Frontend",
    github: "https://github.com/Hyguette07/Veloura-ecommerse-project",
    language: "CSS",
  },
  {
    name: "RwandaPay-ERP",
    displayName: "RwandaPay ERP",
    description:
      "Secure payroll & HR backend built with Spring Boot 3 for a Government of Rwanda use case: employee management, automated payroll, deductions, payslip PDFs and notifications.",
    problem: "Manual, error-prone government payroll and employee administration.",
    features: [
      "JWT authentication with role-based access (admin / manager / employee)",
      "Payroll processing with configurable deductions and allowances",
      "Payslip approval + PDF download (iText), payroll messages, audit logging",
      "Swagger UI, pagination, JUnit 5 + Mockito tests, Docker Compose",
    ],
    tech: ["Java 17", "Spring Boot 3", "Spring Security", "JWT", "PostgreSQL", "Docker"],
    category: "Backend",
    github: "https://github.com/Hyguette07/RwandaPay-ERP",
    language: "Java",
  },
  {
    name: "IntelliPark",
    displayName: "IntelliPark",
    description:
      "A complete full-stack parking management system: car entry/exit, automatic billing, live vacant-space tracking, reports and records behind a secure REST API.",
    problem: "Parking facilities tracking entries, billing and free spaces by hand.",
    features: [
      "JWT-protected entry & exit operations with automatic hourly billing",
      "Live vacant-space tracking and date-filtered vehicle reports",
      "Admin-only user and parking-space management",
      "Validation, rate limiting, Helmet, Swagger docs, paginated records",
    ],
    tech: ["Node.js", "Express", "MongoDB", "React", "Vite", "Bootstrap", "JWT"],
    category: "Full-Stack",
    github: "https://github.com/Hyguette07/IntelliPark",
    language: "JavaScript",
  },
  {
    name: "ReqSuite",
    displayName: "ReqSuite",
    description:
      "An equipment distribution system where an admin signs in with JWT and manages employee laptop assignment records in a paginated, responsive dashboard.",
    problem: "Tracking which equipment is assigned to which employee.",
    features: [
      "JWT + bcrypt authentication",
      "Laptop assignment records with a paginated dashboard",
      "Swagger-documented REST API",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Express", "PostgreSQL", "Prisma", "JWT"],
    category: "Full-Stack",
    github: "https://github.com/Hyguette07/ReqSuite",
    language: "JavaScript",
  },
  {
    name: "GovSalary-Engine",
    displayName: "GovSalary Engine",
    description:
      "A Spring Boot backend for a government ERP payroll workflow: employees, payroll processing, payslips, salary messages and JWT role security over PostgreSQL.",
    problem: "A clean, secure backend foundation for public-sector payroll.",
    features: [
      "Employee + payroll + payslip domain with Spring Data JPA",
      "Spring Security with JWT-based roles",
      "Swagger / OpenAPI documentation",
    ],
    tech: ["Java 17", "Spring Boot 3", "Spring Security", "JWT", "PostgreSQL", "Lombok"],
    category: "Backend",
    github: "https://github.com/Hyguette07/GovSalary-Engine",
    language: "Java",
  },
  {
    name: "Restful-template",
    displayName: "RESTful Template",
    description:
      "A reusable Next.js + TypeScript starter template for quickly bootstrapping RESTful application frontends.",
    problem: "Repeating the same project setup at the start of every build.",
    features: ["Next.js App Router setup", "TypeScript configuration", "Ready-to-extend structure"],
    tech: ["Next.js", "TypeScript", "React"],
    category: "Frontend",
    github: "https://github.com/Hyguette07/Restful-template",
    language: "TypeScript",
  },
  {
    name: "Mobile",
    displayName: "Mobile",
    description:
      "An early-stage TypeScript mobile application project — groundwork for cross-platform mobile development.",
    problem: "—",
    features: ["TypeScript project setup"],
    tech: ["TypeScript"],
    category: "Mobile",
    github: "https://github.com/Hyguette07/Mobile",
    language: "TypeScript",
    inProgress: true,
  },
  {
    name: "fireguard",
    displayName: "FireGuard Pro",
    description:
      "Enterprise fire-extinguisher management: a Next.js console backed by a Node.js / Express / Prisma / PostgreSQL API, organized as a monorepo.",
    problem: "Organizations losing track of safety-equipment inventory and servicing.",
    features: [
      "Next.js frontend console + Express API monorepo",
      "Prisma migrations and seeding over PostgreSQL",
      "Dockerized local database",
    ],
    tech: ["Next.js", "TypeScript", "Express", "Prisma", "PostgreSQL", "Docker"],
    category: "Full-Stack",
    github: "https://github.com/Hyguette07/fireguard",
    language: "TypeScript",
  },
  {
    name: "FireExtinguisher-Management-System",
    displayName: "Fireguard",
    description:
      "A full-stack fire-extinguisher management system with a React frontend and a microservices-ready Express API gateway: JWT auth, email OTP login, Swagger and PostgreSQL.",
    problem: "Fire-safety compliance tracking across many extinguishers and sites.",
    features: [
      "JWT authentication with email OTP login",
      "Microservices-ready API gateway with documented service boundaries",
      "Swagger documentation over a PostgreSQL data layer",
    ],
    tech: ["React", "Express", "PostgreSQL", "JWT", "Swagger"],
    category: "Full-Stack",
    github: "https://github.com/Hyguette07/FireExtinguisher-Management-System",
    language: "JavaScript",
  },
  {
    name: "PersonalFinanceManagement_system",
    displayName: "Personal Finance Manager",
    description:
      "A personal finance management system for tracking income, expenses and budgets — currently in the early planning stage.",
    problem: "Keeping personal income and spending organized.",
    features: ["Project scaffold — implementation in progress"],
    tech: ["—"],
    category: "Backend",
    github: "https://github.com/Hyguette07/PersonalFinanceManagement_system",
    language: "Java",
    inProgress: true,
  },
];

export interface TimelineEntry {
  organization: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

/** Replace with real experience. If you have none, keep the project-based entry. */
export const experience: TimelineEntry[] = [
  {
    organization: "Independent projects",
    role: "Full-Stack Developer",
    period: "[ADD PERIOD, e.g. 2024 — present]",
    description:
      "Designed and built 17 public repositories spanning payroll ERPs, parking and utility systems, safety management and e-commerce.",
    highlights: [
      "Shipped secure Spring Boot backends with JWT auth, role-based access and audit logging",
      "Built full-stack apps with React/Next.js frontends over Express and Spring APIs",
      "Worked across PostgreSQL, MySQL and MongoDB with Prisma and Spring Data JPA",
      "Documented every API with Swagger / OpenAPI",
    ],
  },
  {
    organization: "[ADD ORGANIZATION]",
    role: "[ADD POSITION — internship, freelance or leadership]",
    period: "[ADD DATES]",
    description: "[DESCRIBE WHAT YOU DID]",
    highlights: ["[ADD A KEY ACHIEVEMENT]"],
  },
];

export const education: TimelineEntry[] = [
  {
    organization: "[ADD YOUR INSTITUTION]",
    role: "[ADD YOUR PROGRAM / DEGREE]",
    period: "[ADD DATES]",
    description: "[ADD RELEVANT COURSEWORK]",
    highlights: ["[ADD AN ACADEMIC ACHIEVEMENT]"],
  },
];

export interface Activity {
  organization: string;
  role: string;
  period: string;
  contribution: string;
}

export const leadership: Activity[] = [
  {
    organization: "[ADD CLUB / ORGANIZATION — e.g. coding club, robotics, debate]",
    role: "[ADD YOUR POSITION]",
    period: "[ADD DATES]",
    contribution: "[DESCRIBE YOUR IMPACT, NOT JUST MEMBERSHIP]",
  },
];

export interface Achievement {
  title: string;
  issuer: string;
  year: string;
  detail?: string;
}

export const achievements: Achievement[] = [
  {
    title: "[ADD AWARD / COMPETITION / CERTIFICATION]",
    issuer: "[ISSUING ORGANIZATION]",
    year: "[YEAR]",
    detail: "[ONE LINE OF CONTEXT]",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];
