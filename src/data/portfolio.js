const asset = (file) => `${import.meta.env.BASE_URL}${file.replace(/^\//, '')}`;

export const profile = {
  name: "Manasi Bhagyoday Sulebhavi",
  firstName: "Manasi",
  lastName: "Sulebhavi",
  role: "Software Developer",
  secondaryRole: "Automation & Robotics Engineer",
  location: "Hubballi, India",
  current: {
    title: "Intern",
    company: "StringStack.ai",
    period: "2026 — Present",
  },
  email: "artistictints2@gmail.com",
  tagline: "Engineering mind. Developer heart.",
  intro:
    "I started in Automation & Robotics, building things that move in the real world. Today, I build software and AI-powered solutions — with the same curiosity, care, and hands-on mindset.",
  aboutLong: [
    "From designing mBaja ATVs and working on Toyota's shop floor to building full-stack apps and AI tools, I love turning real problems into working solutions.",
  ],
  socials: {
    linkedin: "https://www.linkedin.com/", // TODO: replace with your LinkedIn URL
    github: "https://github.com/artistictints",
    instagram: "https://www.instagram.com/artistic_tints_2?fqnt=cGx2OWYwNG5yeW93",
  },
  resumeUrl: asset("resume.pdf"), // TODO: add your resume PDF to public/resume.pdf
  portrait: asset("profile-source.jpeg"),
  portraitAlt: "Portrait of Manasi Bhagyoday Sulebhavi",
};

export const navLinks = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Beyond Code", href: "#beyond" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  {
    id: "ai-dev",
    title: "AI & Development",
    description: "Smart features for real-world use.",
    items: ["AI Integration", "Prompt Engineering", "LLM", "RAG"],
  },
  {
    id: "languages",
    title: "Languages & Frameworks",
    description: "My core stack for building products.",
    items: ["Java", "JavaScript", "HTML", "CSS", "React", "Spring Boot", "REST APIs"],
  },
  {
    id: "data-tools",
    title: "Database & Tools",
    description: "The tools I use every day.",
    items: ["MySQL", "Git", "GitHub", "VS Code"],
  },
  {
    id: "engineering",
    title: "Engineering",
    description: "Where my problem-solving began.",
    items: ["PLC", "C", "C++", "SolidWorks", "ANSYS"],
  },
];

export const projects = [
  {
    id: "maint-assist",
    name: "Maint Assist",
    kind: "Project",
    tag: "Artificial Intelligence | Industrial Automation",
    summary: "An AI-powered troubleshooting assistant for industrial maintenance operations.",
    overview:
      "An AI-powered troubleshooting assistant designed to simplify industrial maintenance operations and help technicians identify and resolve equipment-related problems.",
    problem:
      "Industrial troubleshooting can be slow and knowledge-dependent. Maint Assist makes technical guidance faster, clearer, and easier to access.",
    role: "Designed and built the AI-assisted troubleshooting experience across the application.",
    contributions: [
      "Identifies potential machine faults from user-described problems.",
      "Provides step-by-step troubleshooting instructions.",
      "Suggests possible root causes and corrective actions.",
      "Provides safety precautions and recommended tools.",
      "Uses AI and Retrieval-Augmented Generation (RAG) for context-aware technical assistance using industrial manuals and SOPs.",
    ],
    technologies: ["React.js", "Java Spring Boot", "MySQL", "REST APIs", "AI/LLM", "RAG"],
    impact: null, // Optional: add real outcomes to display a Results & impact block
    image: null,
    imageAlt: "Maint Assist project screenshot",
    repositories: [
      { label: "AI Troubleshooting Frontend", url: "https://github.com/artistictints/AItroubleshootfrontend-" },
      { label: "AI Troubleshooting Backend", url: "https://github.com/artistictints/AItroubleshootbackend-" },
    ],
    github: null,
    live: null,
    accent: "#D2BEA2",
  },
  {
    id: "artistic-tints",
    name: "Artistic Tints",
    kind: "Project",
    tag: "Full-Stack Development | Entrepreneurship",
    summary: "A creative e-commerce and online art-learning platform for handmade art.",
    overview:
      "A creative e-commerce and online art-learning platform focused on handmade artwork, personalised gifts and art education.",
    problem:
      "Handmade businesses need more than social media to showcase products, take custom orders, and manage customer interactions in one place.",
    role: "Built the platform as a full-stack product, from storefront to backend and database.",
    contributions: [
      "Online art gallery and product catalogue.",
      "Custom artwork ordering and enquiry management.",
      "Art course information and registration.",
      "Customer authentication and profile management.",
      "Admin dashboard for managing products and website content.",
      "WhatsApp integration for customer enquiries and orders.",
    ],
    technologies: ["React.js", "Java Spring Boot", "MySQL", "REST APIs"],
    impact: null, // Optional: add real outcomes to display a Results & impact block
    image: asset("projects/artistic-tints.png"),
    imageAlt: "Artistic Tints e-commerce storefront",
    repositories: [
      { label: "Artistic Tints Frontend", url: "https://github.com/artistictints/ArtisticTintsFrontend" },
      { label: "Artistic Tints Backend", url: "https://github.com/artistictints/ArtisticTintsBackend" },
    ],
    github: null,
    live: null,
    accent: "#7A3B3C",
  },
  {
    id: "team-euros",
    name: "Team Euros Racing – BAJA SAE India",
    kind: "Project",
    tag: "Automotive Engineering | Robotics | CAE",
    summary: "Designed and developed an AWD IC-engine ATV for mBaja competition.",
    overview:
      "Worked as a multidisciplinary team member in designing, analysing and developing an All-Wheel Drive Internal Combustion Engine ATV for the mBaja competition.",
    problem:
      "Building a competition-ready ATV demands strong design, safety, performance, and teamwork under real engineering constraints.",
    role: "Design Engineer | CAE Engineer | Graphic Designer",
    contributions: [
      "Designed ATV body panels.",
      "Performed roll cage structural analysis using SolidWorks and ANSYS Workbench.",
      "Optimised roll cage weight from 37 kg to 26 kg.",
      "Worked on a Data Acquisition System to measure damper displacement and vehicle speed/RPM.",
      "Developed DAQ coding using calibrated potentiometer and SD card modules.",
    ],
    technologies: ["SolidWorks", "ANSYS Workbench", "DAQ", "Embedded Systems", "Mechanical Design"],
    impact: "Secured 5th All India Rank at mBaja 2025.",
    achievement: "5th All India Rank — mBaja 2025",
    image: null,
    imageAlt: "Team Euros Racing mBaja ATV",
    github: null,
    live: null,
    accent: "#B8A186",
  },
  {
    id: "water-bottle-robot",
    name: "Water Bottle Carrying Robot",
    kind: "Project",
    tag: "Robotics | Mechanical Design",
    summary: "A robotic system developed to carry and transport water bottles.",
    overview:
      "A robotic system developed to carry and transport water bottles, applying mechanical design and robotics principles to solve a practical automation problem.",
    problem:
      "Transporting everyday objects safely requires practical mechanical design and robotics thinking.",
    role: "Contributed to the robot's design and development.",
    contributions: [
      "Applied mechanical design and robotics principles to a practical transport problem.",
      "Developed a robot concept focused on carrying and transporting water bottles.",
    ],
    technologies: ["Robotics", "Mechanical Design"],
    impact: null, // Optional: add real outcomes to display a Results & impact block
    image: null,
    imageAlt: "Water bottle carrying robot",
    github: null,
    live: null,
    accent: "#E6D5BE",
  },
  {
    id: "toyota-experience",
    name: "Toyota Kirloskar Motors",
    kind: "Professional Experience",
    tag: "Professional Experience | Automotive Manufacturing",
    summary: "Hands-on industrial exposure in automotive manufacturing and maintenance.",
    overview:
      "Gained hands-on industrial exposure to automotive manufacturing, equipment maintenance, production systems and shop-floor operations.",
    problem:
      "Automotive manufacturing demands consistency, quality, safety, and equipment reliability at scale.",
    role: "Graduate Engineer Trainee (GET) – Maintenance Engineering",
    period: "Aug 2025 — 2026",
    contributions: [
      "Technical training in PLC, electrical systems, pneumatics and equipment maintenance.",
      "Exposure to Toyota Production System (TPS), 5S, Kaizen and industrial safety.",
      "Participated in assembly-line Gemba activities.",
      "Learned production improvement methodologies including Yamazumi, EIS, SWC and Andon systems.",
      "Observed assembly equipment, conveyor systems and fastening equipment.",
      "Developed an understanding of manufacturing efficiency, equipment reliability and shop-floor problem-solving.",
    ],
    technologies: ["PLC", "Electrical Systems", "Pneumatics", "TPS", "5S", "Kaizen"],
    impact: null, // Optional: add specific factual contributions to display Results & impact
    image: null,
    imageAlt: "Toyota Kirloskar Motors manufacturing experience",
    github: null,
    live: null,
    accent: "#5A1418",
  },
];

export const experience = [
  {
    id: "stringstream",
    period: "2026 — Present",
    title: "Intern",
    company: "StringStack.ai",
    location: null,
    type: "Current role",
    description: "Building real-world software and growing as a developer every day.",
  },
  {
    id: "toyota",
    period: "Aug 2025 — 2026",
    title: "Graduate Engineer Trainee",
    company: "Toyota Kirloskar Motors",
    location: null,
    type: "Industry",
    description: "Worked on automotive assembly processes, maintenance engineering exposure, and process improvement on the shop floor.",
  },
];

export const education = [
  {
    id: "kle",
    period: "B.E.",
    degree: "B.E. in Automation & Robotics Engineering",
    school: "KLE Technological University",
    location: "Hubballi",
    note: null, // Optional: add graduation year / GPA
  },
];

export const beyondCode = {
  title: "Beyond the Code",
  lead: "I'm an artist at heart.",
  body: [
    "I run Artistic Tints — a handmade art business where I turn blank surfaces into colorful, personal creations. Every piece is made with patience, detail, and a little bit of soul.",
    "Art keeps my creativity alive. Engineering gives it structure. Together, they shape how I design, build, and tell stories through my work.",
  ],
  instagram: "https://www.instagram.com/artistic_tints_2?fqnt=cGx2OWYwNG5yeW93",
  instagramHandle: "@artistic_tints_2",
  highlights: [
    { label: "Handmade", value: "Art made with care" },
    { label: "Creative", value: "My outlet beyond tech" },
    { label: "Business", value: "Artistic Tints" },
  ],
};
