export const TIMELINE = [
  {
    org: "Bitwise Extended",
    year: "March 2026 – December 2026",
    role: "AI Developer",
    note: "Integrated adaptive quizzes and instant feedback into a CS education platform, built a real-time progress dashboard, and improved response accuracy while reducing API token use by 30% through prompt workflow redesign.",
    dot: "#3B82F6",
  },
  {
    org: "whATSnext",
    year: "November 2026 – December 2026",
    role: "Solo Developer · Personal Project",
    note: "Built a zero-backend ATS resume builder with structured JSON schema import/export, ATS-friendly formatting, schema validation, and safe input and URL handling for malformed AI outputs and untrusted links.",
    dot: "#06B6D4",
  },
  {
    org: "Trimly",
    year: "September 2025 – December 2025",
    role: "Backend Developer",
    note: "Built authentication, Supabase schemas and queries, cancellation and notification flows, and protections against XSS, CSRF, and SQL injection; coordinated live and async work across a three-developer team.",
    dot: "#F59E0B",
  },
  {
    org: "InternTrack",
    year: "September 2025 – December 2025",
    role: "Business Analyst · Agile Software Simulation",
    note: "Authored user stories and acceptance criteria for internship hours, document submissions, adviser approvals, and company evaluations; reviewed project artifacts with a co-BA and aligned scope with the Product Owner, Scrum Master, and developers to keep sprint deliverables realistic and avoid last-minute rewrites.",
    dot: "#8B5CF6",
  },
  {
    org: "Cebu Institute of Technology – University",
    year: "Expected June 2027",
    role: "BS Information Technology",
    note: "Pursuing a BS in Information Technology, with coursework in information and project management, system administration, and ServiceNow industry trends.",
    dot: "#10B981",
  },
]

export const PROJECTS = [
  {
    name: "Bitwise Extended",
    url: "https://bitwise-ui.vercel.app/",
    previewUrl: "https://bitwise-ui.vercel.app/",
    desc: "AI-enhanced CS education platform featuring adaptive quizzes, instant feedback, and a real-time progress dashboard; redesigned prompt workflows to improve response accuracy and cut API token use by 30%.",
    tags: [
      { label: "TypeScript", color: "#3B82F6" }, // Blue
      { label: "NestJS", color: "#EF4444" }, // Red
      { label: "React 19", color: "#06B6D4" }, // Cyan
      { label: "PostgreSQL", color: "#0EA5E9" }, // Sky
      { label: "Prisma", color: "#8B5CF6" }, // Violet
    ],
    accent: "#5B6CF9",
  },
  {
    name: "whATSnext",
    url: "https://jace54321.github.io/wh-ats-next/",
    previewUrl: "https://jace54321.github.io/wh-ats-next/",
    desc: "Zero-backend ATS resume builder with structured JSON schema import/export and ATS-friendly formatting. Added schema validation and safe input and URL handling so malformed AI outputs or untrusted links fail gracefully.",
    tags: [
      { label: "HTML", color: "#F97316" },
      { label: "CSS", color: "#3B82F6" },
      { label: "JavaScript", color: "#EAB308" },
      { label: "JSON Schema", color: "#8B5CF6" },
    ],
    accent: "#06B6D4",
  },
  {
    name: "Trimly",
    url: "https://github.com/jace54321/CSIT327-G7-Trimly",
    desc: "Full-stack reservation system built across a three-developer team, delivering authentication, Supabase schemas and queries, cancellation and notification flows, and protections against XSS, CSRF, and SQL injection. Contributed to frontend design, coordinated live and async work, and helped realign the codebase after an overlapping AI-assisted commit broke authentication.",
    tags: [
      { label: "Python", color: "#3B82F6" },
      { label: "Django", color: "#10B981" },
      { label: "Supabase", color: "#22C55E" },
    ],
    accent: "#F2B733",
  },
  {
    name: "InternTrack",
    url: "https://github.com/aceuda/CSIT327-G2-InternTrack",
    desc: "Internship tracking system with requirements for internship hours, document submissions, adviser approvals, and company evaluations. Authored user stories and acceptance criteria, reviewed flowcharts, ERDs, and sprint demos with a co-BA, and aligned scope with the Product Owner, Scrum Master, and developers. Pushed back on over-complex requests to keep sprint deliverables realistic after a developer became unavailable.",
    tags: [
      { label: "Agile / Scrum", color: "#3B82F6" },
      { label: "Jira", color: "#06B6D4" },
      { label: "Figma", color: "#EC4899" },
    ],
    accent: "#8B5CF6",
  },
]

type StackItem = {
  label: string
  color: string
  category: string
}

export const STACK: StackItem[] = [
  { label: "Python", color: "#3B82F6", category: "Languages" },
  { label: "Java", color: "#EF4444", category: "Languages" },
  { label: "JavaScript", color: "#EAB308", category: "Languages" },
  { label: "SQL", color: "#0EA5E9", category: "Languages" },
  { label: "HTML", color: "#F97316", category: "Languages" },
  { label: "TypeScript", color: "#2563EB", category: "Languages" },
  { label: "C", color: "#64748B", category: "Languages" },
  { label: "React.js", color: "#06B6D4", category: "Frameworks" },
  { label: "NestJS", color: "#EF4444", category: "Frameworks" },
  { label: "Django", color: "#10B981", category: "Frameworks" },
  { label: "Spring Boot", color: "#22C55E", category: "Frameworks" },
  { label: "Bootstrap", color: "#8B5CF6", category: "Frameworks" },
  { label: "MySQL", color: "#3B82F6", category: "Data & Cloud" },
  { label: "PostgreSQL", color: "#0EA5E9", category: "Data & Cloud" },
  { label: "Supabase", color: "#22C55E", category: "Data & Cloud" },
  { label: "Power BI", color: "#EAB308", category: "Data & Cloud" },
  { label: "Git", color: "#F97316", category: "Tools & Platforms" },
  { label: "Figma", color: "#EC4899", category: "Tools & Platforms" },
  { label: "Jira", color: "#06B6D4", category: "Tools & Platforms" },
  { label: "ServiceNow", color: "#10B981", category: "Tools & Platforms" },
  { label: "Linux", color: "#EAB308", category: "Tools & Platforms" },
]

export const CERTS = [
  {
    title: "AWS Academy Graduate - Cloud Architecting",
    desc: "AWS Academy Cloud Architecting",
    issuer: "Amazon Web Services Training and Certification",
    color: "#FF9900",
    featured: true,
    image:
      "https://images.credly.com/images/fcafd0c9-42da-4703-a191-0c397203dc1b/blob",
    url: "https://www.credly.com/badges/eabc447f-a7b3-4254-b985-a62ca345c1a0/public_url",
  },
  {
    title: "AWS Academy Graduate - Cloud Foundations",
    desc: "AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services Training and Certification",
    color: "#FF9900",
    featured: true,
    image:
      "https://images.credly.com/images/e3541a0c-dd4a-4820-8052-5001006efc85/blob",
    url: "https://www.credly.com/badges/f18fb4ca-71c8-4ff4-8809-569e41fdc9a0/public_url",
  },
  {
    title: "AWS Academy Graduate - Generative AI Foundations",
    desc: "AWS Academy Generative AI Foundations",
    issuer: "Amazon Web Services Training and Certification",
    color: "#FF9900",
    image:
      "https://images.credly.com/images/7fa09e71-4149-4d59-9066-14fc8a3e0f39/blob",
    url: "https://www.credly.com/badges/0d71a4b4-8d92-4bba-9c04-f1a598ae5c89/public_url",
  },
  {
    title: "Data Visualization",
    desc: "charts that say something",
    issuer: "Kaggle",
    color: "#F2B733",
  },
  {
    title: "AI Ready ASEAN",
    desc: "foundations of applied AI",
    issuer: "ASEAN Foundation",
    color: "#5B6CF9",
  },
  {
    title: "Artificial Intelligence Fundamentals",
    desc: "machine learning, deep learning, & neural networks",
    issuer: "IBM SkillsBuild",
    color: "#B57BEE",
    image:
      "https://images.credly.com/images/82b908e1-fdcd-4785-9d32-97f11ccbcf08/image.png",
    url: "https://www.credly.com/badges/1650c2dc-9b65-4075-b69c-1f5a694ab364/public_url",
  },
  {
    title: "Cybersecurity Fundamentals",
    desc: "cyber threats, security strategies, cryptography, & incident response",
    issuer: "IBM SkillsBuild",
    color: "#0F62FE",
    featured: true,
    image:
      "https://images.credly.com/images/50b96632-6cbb-40b7-ac0e-b83f49ff7f94/image.png",
    url: "https://www.credly.com/badges/63c30a7c-76fe-4015-afa9-5041fbcbd15b/public_url",
  },
]
