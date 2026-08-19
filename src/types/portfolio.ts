export type ProjectStatus =
  | "Personal Project"
  | "Active Development"
  | "Live";

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  github?: string;
  demo?: string;
}