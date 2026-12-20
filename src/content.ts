// All site copy lives here, so updating the site means editing one file.

export const profile = {
  name: "Aditya Kareer",
  role: "AI Engineer",
  location: "Stockholm, Sweden",
  current: { title: "AI Engineer", company: "Solvigo" },
  pitch:
    "I build AI systems that hold up in real operations: agents, retrieval and the software around them, taken from the first conversation with users to production.",
  email: "adityakareer01@gmail.com",
  linkedin: "https://www.linkedin.com/in/aditya-kareer-a88397159",
  github: "https://github.com/AdityaKareer",
};

export const about = [
  "I'm a product-minded engineer. I like working directly with the people who will use what I build: mapping how their work actually happens, deciding what is worth automating, then designing, building and shipping it myself.",
  "I grew up around my family's freight and logistics business, so I'm at home with messy, document-heavy operations where an AI system has to be checkable, not just clever. I'm also finishing an MSc in Data Science at Stockholm University, with a thesis in decision analysis.",
];

export type Role = {
  title: string;
  company: string;
  place: string;
  period: string;
  summary: string;
  stack?: string[];
};

export const experience: Role[] = [
  {
    title: "AI Engineer",
    company: "Solvigo",
    place: "Stockholm",
    period: "Mar 2026 – Present",
    summary:
      "AI consultancy. Client-facing engineering: discovery with stakeholders, scoping, and building and deploying production AI systems end to end.",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "GCP", "Vertex AI", "Docker", "Claude API", "Gemini"],
  },
  {
    title: "Product Manager & Data Science Intern",
    company: "HypeOn AI",
    place: "San Francisco, remote",
    period: "Nov 2025 – Feb 2026",
    summary:
      "Owned the AI feature roadmap and its success metrics, used product analytics to guide UX changes, and worked on the system design of the LLM integration.",
    stack: ["System design", "RAG", "Product analytics"],
  },
  {
    title: "IT Intern",
    company: "Jubilee Carrier LLP",
    place: "Mumbai",
    period: "Dec 2023 – Feb 2024",
    summary:
      "Family freight and logistics business. Automated manual operations and built the first version of a dangerous goods declaration tool.",
  },
];

export type Project = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  link?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    name: "LineSight",
    tagline: "Self-improving visual inspection with human sign-off",
    description:
      "A fast local script inspects every item on a production line. A Claude agent handles only the cases the script can't decide, then proposes new rule versions so it is needed less over time. A golden-set gate blocks any change that lets more defects through, and a quality engineer approves or rolls back every version.",
    stack: ["Python", "Claude API", "FastAPI", "SQLite", "Three.js", "pytest"],
    note: "Private repo, demo on request",
  },
  {
    name: "DG Declaration Assistant",
    tagline: "Grounded RAG for dangerous goods paperwork",
    description:
      "Turns a client email and the supplier's safety data sheet into a pre-filled Shipper's Declaration. Classification fields come only from a matched row of the dangerous goods list, never from the model, and anything ambiguous or missing is flagged for a person to complete and sign. Runs fully locally.",
    stack: ["Python", "Ollama", "ChromaDB", "Sentence Transformers", "FastAPI", "pdfplumber"],
    note: "Built for a freight business: 3–4 to 10–15 declarations a day",
  },
  {
    name: "Uplift",
    tagline: "What's being built near you, by place",
    description:
      "A development tracker for India. For any place down to village level it lists planned and ongoing highways, railways, industrial areas, land acquisition and rule changes, each with its stage, dates and a link to the official source.",
    stack: ["Next.js", "TypeScript", "FastAPI", "Pydantic", "Docker"],
    note: "In progress",
  },
  {
    name: "SecurityPro",
    tagline: "Network security assessment dashboard",
    description:
      "Runs Nmap and Nikto scans across many targets in parallel, keeps a scan history per host, charts the findings and generates PDF reports.",
    stack: ["Python", "Streamlit", "Plotly", "ReportLab", "Nmap", "Nikto"],
    link: "https://github.com/AdityaKareer/Securitypro",
  },
  {
    name: "Centralized Rehab Portal",
    tagline: "Smart India Hackathon 2023",
    description:
      "Admin dashboard for a network of drug rehabilitation centres: centre and patient records, analytics and reports in one place.",
    stack: ["React", "TypeScript", "Vite", "Sass"],
    link: "https://github.com/AdityaKareer/SIHmain",
  },
  {
    name: "Medical Tourism Platform",
    tagline: "Hospital discovery and appointment booking",
    description:
      "Full-stack platform for international patients to find hospitals and doctors, compare treatments and book appointments.",
    stack: ["Node.js", "Express", "MongoDB", "JWT", "React"],
    link: "https://github.com/AdityaKareer/Medical-Tourism",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI & LLMs",
    items: ["Claude API", "Gemini", "Vertex AI", "AI agents", "RAG", "MCP", "Ollama", "ChromaDB"],
  },
  {
    group: "Engineering",
    items: ["Python", "TypeScript", "FastAPI", "React", "Next.js", "PostgreSQL", "Docker", "GCP (Cloud Run, Cloud SQL)", "Git", "Playwright"],
  },
  {
    group: "Data & decisions",
    items: ["Decision analysis", "Statistical modelling", "Predictive analytics", "SQL", "Power BI", "Tableau"],
  },
  {
    group: "Product",
    items: ["Customer discovery", "Workflow mapping", "PRDs", "Prioritisation", "Success metrics", "Prototyping"],
  },
];

export const education = [
  {
    degree: "MSc in Data Science, Decision Analysis and Statistics",
    school: "Stockholm University",
    period: "2025 – 2027",
    detail: "Thesis in decision analysis",
  },
  {
    degree: "Bachelor of Engineering in Information Technology, with Distinction",
    school: "Don Bosco Institute of Technology, Mumbai",
    period: "2022 – 2025",
    detail: "Honours in Data Science",
  },
];

export const awards = [
  { year: "2025", title: "SSC Investment Championship, 1st place", detail: "Investerar-SM: top 300 of 3,036, +17.04% portfolio return" },
  { year: "2024", title: "Innovex Project Competition, 3rd place", detail: "Product strategy, market analysis and business case" },
  { year: "2023", title: "Smart India Hackathon, winner", detail: "National-level innovation competition" },
];

export const languages = "English (fluent), Swedish (A2/B1), Hindi and Marathi (native)";
