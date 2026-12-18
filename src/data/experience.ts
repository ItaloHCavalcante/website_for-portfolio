import { tr } from "./profile";
export const experience = [
  {
    role: tr(
      "Estagiário de Desenvolvimento Back-end",
      "Back-end Development Intern",
    ),
    company: "Fábrica de Software — UBTech",
    project: tr("Sistema comercial", "Business management system"),
    description: tr(
      "Atuação no desenvolvimento de um sistema de gestão para uma papelaria, com foco na implementação de funcionalidades back-end, integração de serviços e automação de processos.",
      "Developed a management system for a stationery store, focusing on back-end features, service integration and process automation.",
    ),
    tasks: [
      tr(
        "Desenvolvimento de APIs REST utilizando Python, Django e Django REST Framework.",
        "Built REST APIs using Python, Django and Django REST Framework.",
      ),
      tr(
        "Implementação de rotinas de notificação de faturas vencidas e próximas ao vencimento.",
        "Implemented reminders for upcoming and overdue invoices.",
      ),
      tr(
        "Integração com a API oficial do WhatsApp Business.",
        "Integrated the official WhatsApp Business API.",
      ),
      tr(
        "Automação de tarefas assíncronas e agendadas utilizando Celery e Redis.",
        "Automated asynchronous and scheduled tasks with Celery and Redis.",
      ),
      tr(
        "Containerização de aplicações Django e React utilizando Docker e Docker Compose.",
        "Containerized Django and React applications using Docker and Docker Compose.",
      ),
      tr(
        "Configuração de serviços de processamento assíncrono.",
        "Configured asynchronous processing services.",
      ),
      tr(
        "Colaboração em equipe utilizando Git e gerenciamento de branches.",
        "Collaborated with teammates using Git and managed branches.",
      ),
      tr(
        "Organização e acompanhamento de tarefas utilizando Trello e metodologia Kanban.",
        "Organized and tracked tasks using Trello and Kanban.",
      ),
    ],
    tech: [
      "Python",
      "Django",
      "Django REST Framework",
      "React",
      "Celery",
      "Redis",
      "Docker",
      "Docker Compose",
      "Git",
      "Trello",
    ],
  },
];
