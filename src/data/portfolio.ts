import type { Certification, Education, NavLink, Project, Stat } from "../types";
import profilePicture from "../assets/profile.png";

export const PROFILE_PICTURE_URL = profilePicture;

export const RESUME_URL = "/resume.pdf";

export const STUDENT = {
  name: "Bhuvan V Kunte",
  title: "Full Stack Developer",
  tagline: "Crafting scalable web experiences with clean code and thoughtful design.",
  email: "bvkunte@gmail.com",
  location: "Bangalore, India",
  primaryDomain: "Web Development",
  availability: "Open for opportunities",
  ctaMessage: "Let's build something great together",
  typingRoles: ["Full Stack Developer", "React Engineer", "Problem Solver", "Java Developer"],
  shortAbout:
    "Motivated Full Stack Developer seeking a challenging role where I can apply modern web technologies, contribute to impactful products, and grow alongside a high-performing engineering team.",
  detailedAbout: `I'm Bhuvan V Kunte, a Full Stack Developer based in Bangalore with a passion for building clean, scalable web applications. I specialize in Web Development — from responsive frontends with React and Tailwind CSS to robust backends using Java and Spring Boot.

Through academic and personal projects, I've built everything from e-commerce platforms to job portal applications. I enjoy turning ideas into polished products, writing maintainable code, and continuously learning new tools — including AI-assisted development with Cursor, Claude, and ChatGPT.

I'm actively seeking opportunities where I can contribute to meaningful products, collaborate with strong teams, and grow as an engineer.`,
  social: {
    linkedin: "https://linkedin.com/in/bhuvanvkunte",
    github: "https://github.com/bhuvanvkunte-ux",
  },
} as const;

export const STATS: Stat[] = [
  { value: "3+", label: "Projects Built" },
  { value: "2", label: "Certifications" },
  { value: "10+", label: "Technologies" },
  { value: "100%", label: "Dedication" },
];

export const SKILLS: Record<string, string[]> = {
  Frontend: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React"],
  Backend: ["Java", "Spring Boot", "Servlets", "JSP"],
  Databases: ["SQL", "MySQL", "JDBC"],
  Tools: ["Git", "VS Code", "Eclipse", "IntelliJ IDEA"],
  "AI Tools": ["ChatGPT", "Claude", "Perplexity", "Cursor"],
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Fashion Store E-Commerce",
    status: "Completed",
    category: "Web App",
    description:
      "Full-stack e-commerce platform with authentication, shopping cart, and order management. Responsive UI with secure backend and dynamic product catalog.",
    techStack: ["Java", "JSP", "Servlets", "MySQL", "Tailwind CSS"],
    accent: "from-violet-500 to-fuchsia-600",
  },
  {
    id: 2,
    title: "Job Portal",
    status: "Completed",
    category: "Web App",
    description:
      "A web-based job portal connecting job seekers with employers. Includes job listings, application management, user authentication, and role-based access for candidates and recruiters.",
    techStack: ["Java", "Spring Boot", "MySQL", "HTML", "CSS", "JavaScript"],
    accent: "from-amber-500 to-orange-600",
  },
  {
    id: 3,
    title: "Student Database System",
    status: "Completed",
    category: "Mobile",
    description:
      "A user-friendly application to manage student records with full CRUD operations, JDBC connectivity, and consistent data handling for seamless information management.",
    techStack: ["Java", "JDBC", "MySQL"],
    accent: "from-cyan-500 to-blue-600",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Java Full Stack Developer",
    issuer: "TAP Academy",
  },
  {
    title: "Introduction to Modern AI",
    issuer: "Cisco Networking Academy",
  },
];

export const EDUCATION: Education[] = [
  {
    degree: "B.E. Information Science & Engineering",
    institute: "Jain Institute of Technology",
    location: "Davanagere, India",
    status: "Graduated 2026",
  },
  {
    degree: "PCMB (Pre-University)",
    institute: "Vaishnavi Chetana PU College",
    location: "Davanagere, India",
    status: "2022",
  },
];

export const NAV_LINKS: NavLink[] = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export const SECTION_IDS = NAV_LINKS.map((l) => l.href.slice(1));
