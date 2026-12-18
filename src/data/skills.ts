import { tr } from "./profile";
export const mainSkills = [
  "Python",
  "Django",
  "Django REST Framework",
  "Java",
  "Spring Boot",
  "Docker",
  "React",
  "PostgreSQL",
];
export const groups = [
  {
    title: tr("Linguagens", "Languages"),
    items: ["Python", "Java", "JavaScript", "TypeScript", "Dart", "SQL"],
  },
  {
    title: tr("Back-end", "Back end"),
    items: [
      "Django",
      "Django REST Framework",
      "Spring Boot",
      "Node.js",
      "APIs REST",
      "Microsserviços",
      "JWT",
    ],
  },
  {
    title: tr("Front-end e mobile", "Front end and mobile"),
    items: ["React", "Flutter", "Material UI", "JavaScript", "TypeScript"],
  },
  {
    title: tr("Banco de dados e serviços", "Databases and services"),
    items: ["PostgreSQL", "SQLite", "Firebase", "Redis"],
  },
  {
    title: tr("Ferramentas e automação", "Tools and automation"),
    items: [
      "Docker",
      "Docker Compose",
      "Git",
      "GitHub",
      "Celery",
      "Trello",
      "Kanban",
    ],
  },
];
