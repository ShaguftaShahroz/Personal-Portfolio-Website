// Single source of truth for all portfolio content.
// Update copy here without touching the components.

export const profile = {
  name: "Shagufta Shahroz",
  firstName: "Shagufta",
  role: "SDE2 (Associate) @ Goldman Sachs",
  tagline: "Backend Engineer · Distributed Systems · GenAI",
  valueProp: "I build resilient, high-performance backend systems for global finance.",
  location: "Bengaluru, India",
  email: "hello@shagufta-shahroz.com",
  resumeUrl: "/resume.pdf",
  personalTagline: "Backend engineer by day. Traveler, painter, and writer the rest of the time.",
  socials: {
    linkedin: "https://www.linkedin.com/in/shagufta-shahroz-webdesign/",
    github: "https://github.com/ShaguftaShahroz",
    instagram: "https://www.instagram.com/___shagufta____/",
    instagramHandle: "___shagufta____",
  },
} as const;

export const about = {
  paragraphs: [
    "I'm a software engineer with 3+ years spent deep in the plumbing of fintech and payments \u2014 the kind of systems where a dropped request or a slow query has real consequences.",
    "My path runs through Trustt, PhonePe, and Visa, where I worked on everything from migrating databases without downtime to shipping passwordless authentication at the scale of millions of users. Today I'm at Goldman Sachs as an SDE2 (Associate), continuing to build backend systems where reliability isn't optional.",
    "I care about system design, distributed systems, and lately, how large language models can quietly make backend workflows smarter. I like problems that are equal parts messy and mathematical.",
  ],
} as const;

export type Experience = {
  company: string;
  role: string;
  dates: string;
  current?: boolean;
  teaser: string;
  highlights: string[];
  stack: string[];
};

// Ordered most-recent first.
export const experiences: Experience[] = [
  {
    company: "Goldman Sachs",
    role: "SDE2 (Associate)",
    dates: "May 2026 \u2014 Present",
    current: true,
    teaser: "Building backend systems for global finance, where reliability is table stakes.",
    highlights: [
      "Engineering backend services within one of the world's leading investment banks.",
      "Focused on scalable, resilient systems and clean system design.",
    ],
    stack: ["Java", "Distributed Systems", "System Design"],
  },
  {
    company: "Visa",
    role: "Software Developer",
    dates: "Feb 2025 \u2014 May 2026",
    teaser: "Shipping passwordless authentication at planetary scale with Visa Passkey.",
    highlights: [
      "Built seamless, secure passwordless experiences with Visa Passkey for millions of users.",
      "Worked on user-first authentication flows shaping the future of digital payments.",
      "Contributed to scalable, secure backend services in a high-stakes payments environment.",
    ],
    stack: ["Java", "Spring Boot", "Passkey", "Authentication", "Payments"],
  },
  {
    company: "PhonePe",
    role: "Software Engineer",
    dates: "Oct 2024 \u2014 Feb 2025",
    teaser: "Custom merchant integrations, debugging automation, and CI/CD glue.",
    highlights: [
      "Partnered with merchants to understand requirements and build customized integration solutions.",
      "Diagnosed and resolved integration issues with Python scripts for debugging and automation.",
      "Automated merchant onboarding with scalable scripts, Dropwizard, and Jenkins CI/CD pipelines.",
    ],
    stack: ["Java", "Python", "Dropwizard", "Jenkins", "Distributed Systems"],
  },
  {
    company: "Trustt (formerly Novopay)",
    role: "Software Developer",
    dates: "Jun 2023 \u2014 Oct 2024",
    teaser: "A zero-drama MySQL \u2192 Yugabyte migration and a lot of Spring Boot microservices.",
    highlights: [
      "Migrated MySQL databases to Yugabyte \u2014 30% performance gain plus fault tolerance for high-volume financial transactions.",
      "Designed high-performance distributed systems with Java, Spring Boot, and PostgreSQL in a microservices architecture.",
      "Led REST API development and implemented Spring Batch jobs for reliable, automated data processing.",
      "Integrated Jenkins CI/CD and Elasticsearch/Kibana monitoring for seamless operations.",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "Yugabyte", "Spring Batch", "Jenkins", "Elasticsearch"],
  },
  {
    company: "Trustt (formerly Novopay)",
    role: "SDE Intern",
    dates: "Oct 2022 \u2014 May 2023",
    teaser: "Where the distributed-systems obsession started.",
    highlights: [
      "Helped design and maintain distributed systems with Spring Boot and PostgreSQL.",
      "Delivered features in an Agile environment and learned SDLC best practices firsthand.",
      "Built API endpoints and JUnit tests, plus Python/shell automation to speed up the team.",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "JUnit", "Python"],
  },
  {
    company: "Solo Securities",
    role: "Frontend Web Developer",
    dates: "Jun 2020 \u2014 Jul 2020",
    teaser: "Designed and built a startup's first website.",
    highlights: [
      "Designed and built the startup's website from scratch.",
      "Used HTML, CSS, Bootstrap, and jQuery for a responsive experience.",
    ],
    stack: ["HTML", "CSS", "Bootstrap", "jQuery"],
  },
  {
    company: "EdJustice People's Campaign",
    role: "Web Designer",
    dates: "May 2020 \u2014 Jul 2020",
    teaser: "Web design for a non-profit reforming public education in India.",
    highlights: [
      "Contributed web design work for a non-profit focused on education reform.",
    ],
    stack: ["HTML", "CSS", "Design"],
  },
];

export type Project = {
  name: string;
  blurb: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    name: "WhatsShop",
    blurb: "A full-featured MERN eCommerce platform, built from scratch.",
    description:
      "A complete online store with user auth, a full shopping cart, product reviews and ratings, search, an admin dashboard for products and orders, and PayPal / credit card checkout.",
    stack: ["React", "Redux", "Express", "MongoDB", "Node.js", "PayPal"],
    liveUrl: "https://whatsshopease.herokuapp.com/",
    githubUrl: "https://github.com/ShaguftaShahroz",
  },
  {
    name: "ConfessionsApp",
    blurb: "Post your confessions to the web, anonymously.",
    description:
      "A web app for anonymous confessions with full CRUD and authenticated, anonymous posting \u2014 built with Node.js, Mongoose, and Passport.js.",
    stack: ["Node.js", "Express", "Mongoose", "MongoDB", "Passport.js"],
    githubUrl: "https://github.com/ShaguftaShahroz/ConfessionsApp",
  },
];

export type SkillGroup = {
  label: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["Java", "Python", "SQL", "Bash", "JavaScript"],
  },
  {
    label: "Frameworks",
    skills: ["Spring Boot", "Spring Batch", "Dropwizard", "React", "Node.js"],
  },
  {
    label: "Infrastructure",
    skills: ["PostgreSQL", "MySQL", "Yugabyte", "MongoDB", "Jenkins", "Elasticsearch", "Kibana"],
  },
  {
    label: "Concepts",
    skills: [
      "Distributed Systems",
      "Microservices",
      "System Design",
      "CI/CD",
      "REST APIs",
      "Fault Tolerance",
      "GenAI / LLMs",
      "Prompt Engineering",
    ],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  url: string;
};

export const certifications: Certification[] = [
  {
    name: "SQL (Advanced)",
    issuer: "HackerRank",
    url: "https://www.hackerrank.com/certificates/67100c15e85d",
  },
  {
    name: "Java",
    issuer: "HackerRank",
    url: "https://www.hackerrank.com/certificates/34147387e8bc",
  },
  {
    name: "Problem Solving",
    issuer: "HackerRank",
    url: "https://www.hackerrank.com/certificates/2064ff0a79c8",
  },
  {
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    url: "https://freecodecamp.org/certification/shaguftashahroz/responsive-web-design",
  },
];

export const education = {
  degree: "B.Tech, Computer Science & Engineering",
  school: "Haldia Institute of Technology",
  detail: "9.11 CGPA",
  dates: "2019 \u2014 2023",
} as const;
