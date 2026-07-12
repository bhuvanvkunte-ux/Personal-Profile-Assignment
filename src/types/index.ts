export type ProjectCategory = "All" | "Web App" | "Mobile";

export interface Project {
  id: number;
  title: string;
  status: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  techStack: string[];
  liveDemo?: string;
  github?: string;
  accent: string;
}

export interface Education {
  degree: string;
  institute: string;
  location: string;
  status: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Certification {
  title: string;
  issuer: string;
}
