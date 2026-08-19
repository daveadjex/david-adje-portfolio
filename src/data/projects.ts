import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    id: "bookit",
    number: "01",
    title: "BookIt / OSLO",
    category: "SaaS Platform",
    description:
      "A business management and appointment platform designed for service-based businesses. The platform brings bookings, staff, customers and business operations into one digital workspace.",
    technologies: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    status: "Personal Project",
    github: "https://github.com/daveadjex",
  },

  {
    id: "businessos",
    number: "02",
    title: "BusinessOS AI",
    category: "AI / Full-Stack",
    description:
      "An AI-focused business operations platform exploring intelligent agents, dashboards, authentication and API-driven workflows.",
    technologies: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Python",
      "PostgreSQL",
    ],
    status: "Personal Project",
    github: "https://github.com/daveadjex",
  },

  {
    id: "laundry",
    number: "03",
    title: "Laundry Management System",
    category: "Business Software",
    description:
      "A management system designed to help a laundry business organise customers, employees, orders and day-to-day operational workflows.",
    technologies: [
      "React",
      "TypeScript",
      "REST API",
      "Database",
    ],
    status: "Personal Project",
    github: "https://github.com/daveadjex",
  },

  {
    id: "hospital",
    number: "04",
    title: "Hospital Management System",
    category: "Management System",
    description:
      "A software system designed to organise administrative and operational processes within a healthcare environment.",
    technologies: [
      "React",
      "TypeScript",
      "Backend API",
      "Database",
    ],
    status: "Personal Project",
    github: "https://github.com/daveadjex",
  },

  {
    id: "cinevault",
    number: "01",
    title: "CineVault",
    category: "Full-Stack Web Application",
    description:
      "A full-stack movie application built with a separate frontend and backend, exploring modern web development, API integration and application architecture.",
    technologies: [
      "TypeScript",
      "Frontend",
      "Backend",
      "REST API",
    ],
    status: "Personal Project",
    github: "https://github.com/daveadjex/CineVault",
  },

  {
    id: "omnifood",
    number: "02",
    title: "OmniFood",
    category: "Food / Backend Application",
    description:
      "A food-focused application project with a dedicated backend, built as part of my practical software development work.",
    technologies: [
      "Python",
      "Backend",
      "API",
      "Database",
    ],
    status: "Personal Project",
    github: "https://github.com/daveadjex/OmniFood",
  },
];