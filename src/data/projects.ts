import { tr, profile, type Copy } from "./profile";
export interface Project {
  id: string;
  title: Copy;
  category: Copy;
  description: Copy;
  tech: string[];
  features: Copy[];
  githubUrl?: string;
  demoUrl?: string;
  vertical?: boolean;
  images?: { src: string; alt: Copy }[];
}
export const projects: Project[] = [
  {
    id: "papelaria",
    title: tr(
      "Sistema Comercial para Papelaria",
      "Stationery Store Management System",
    ),
    category: tr(
      "Back-end / Projeto profissional",
      "Back-end / Professional project",
    ),
    tech: [
      "Python",
      "Django",
      "Django REST Framework",
      "React",
      "Docker",
      "Docker Compose",
      "Celery",
      "Redis",
      "WhatsApp Business API",
    ],
    description: tr(
      "Sistema de gestão comercial desenvolvido durante meu estágio na UBTech para atender às necessidades de uma papelaria. Minha atuação foi concentrada no back-end, com desenvolvimento de APIs REST, implementação de regras de negócio, automação de notificações e containerização da aplicação.",
      "Business management system built for a stationery store during my internship at UBTech’s Fábrica de Software. I focused on the back end, building REST APIs, implementing business rules, automating notifications and containerizing the application.",
    ),
    features: [
      tr("Gestão de clientes", "Customer management"),
      tr("Registro de vendas e pagamentos", "Sales and payment records"),
      tr("Controle de contas a receber", "Accounts receivable"),
      tr("Controle de parcelas", "Installment tracking"),
      tr(
        "Notificações automáticas de vencimento",
        "Automated due date notifications",
      ),
      tr("Integração com WhatsApp Business", "WhatsApp Business integration"),
      tr("Processamento assíncrono", "Asynchronous processing"),
      tr("Containerização dos serviços", "Service containerization"),
    ],
  },
  {
    id: "portal-solicitacoes",
    title: tr("Portal de Solicitações Internas", "Internal Requests Portal"),
    category: tr("Full Stack / Microsserviços", "Full Stack / Microservices"),
    tech: [
      "Java",
      "Spring Boot",
      "React",
      "PostgreSQL",
      "Docker",
      "Docker Compose",
      "APIs REST",
      "JWT",
    ],
    description: tr(
      "Aplicação Full Stack desenvolvida para centralizar o gerenciamento de solicitações internas, utilizando uma arquitetura de microsserviços com separação entre os serviços de autenticação e gerenciamento de solicitações.",
      "Full-stack application centralizing internal requests, with separate microservices for authentication and request management.",
    ),
    features: [
      tr("Autenticação de usuários", "User authentication"),
      tr("Gerenciamento de solicitações", "Request management"),
      tr(
        "Separação de responsabilidades entre serviços",
        "Separation of service responsibilities",
      ),
      tr(
        "Integração entre front-end e APIs REST",
        "Front-end integration with REST APIs",
      ),
      tr("Persistência de dados", "Data persistence"),
      tr(
        "Execução dos serviços com Docker Compose",
        "Services running with Docker Compose",
      ),
    ],
    githubUrl: profile.github + "/bit-Portal-Solicitacoes-Internas",
  },
  {
    id: "cardapiu",
    title: tr(
      "Cardapiu — Plataforma de Cardápio Digital",
      "Cardapiu — Digital Menu Platform",
    ),
    category: tr("Full Stack / Aplicação Web", "Full Stack / Web application"),
    tech: ["Node.js", "Express", "React", "PostgreSQL", "Prisma", "JWT"],
    description: tr(
      "Plataforma de cardápio digital desenvolvida para permitir que estabelecimentos disponibilizem seus produtos por meio de QR Codes, facilitando a consulta de cardápios e o gerenciamento de pedidos.",
      "Digital menu platform that lets businesses share products through QR codes, making it easier to browse menus and manage orders.",
    ),
    features: [
      tr(
        "Cadastro e autenticação de usuários",
        "User registration and authentication",
      ),
      tr("Gerenciamento de estabelecimentos", "Business management"),
      tr("Cadastro de produtos", "Product registration"),
      tr("Gerenciamento de pedidos", "Order management"),
      tr("Acesso ao cardápio por QR Code", "Menu access via QR code"),
      tr("Upload de imagens", "Image uploads"),
      tr("Integração com banco de dados", "Database integration"),
    ],
    images: [
      {
        src: "/images/projects/cardapiu/01-inicio.webp",
        alt: tr(
          "Página inicial do Cardapiu para restaurantes",
          "Cardapiu landing page for restaurants",
        ),
      },
      {
        src: "/images/projects/cardapiu/02-catalogo.webp",
        alt: tr(
          "Busca e catálogo de restaurantes em destaque",
          "Search and featured restaurant listings",
        ),
      },
      {
        src: "/images/projects/cardapiu/03-mesa.webp",
        alt: tr(
          "Cardápio do Brasa do Mucuripe com a mesa 04 selecionada",
          "Brasa do Mucuripe menu with table 04 selected",
        ),
      },
      {
        src: "/images/projects/cardapiu/04-celular.webp",
        alt: tr(
          "No celular, o cliente escolhe a mesa, adiciona um prato e confere o pedido",
          "Mobile views of table selection, dish details and checkout",
        ),
      },
      {
        src: "/images/projects/cardapiu/05-carrinho.webp",
        alt: tr(
          "Carrinho com três pratos e confirmação do pedido na mesa",
          "Cart with three dishes and dine-in order confirmation",
        ),
      },
      {
        src: "/images/projects/cardapiu/06-atendimento.webp",
        alt: tr(
          "Configuração do delivery e cadastro de mesas no perfil do restaurante",
          "Delivery settings and table management in the restaurant profile",
        ),
      },
      {
        src: "/images/projects/cardapiu/07-editor.webp",
        alt: tr(
          "Editor de cardápio com prévia do modelo Bistrô",
          "Menu editor with a preview of the Bistro template",
        ),
      },
      {
        src: "/images/projects/cardapiu/08-comanda.webp",
        alt: tr(
          "Comanda digital com pedidos pendentes e em preparo",
          "Digital order board showing pending orders and dishes in preparation",
        ),
      },
      {
        src: "/images/projects/cardapiu/09-vendas.webp",
        alt: tr(
          "Estatísticas de demonstração com faturamento, ticket médio e vendas por restaurante",
          "Sample dashboard with revenue, average order value and sales by restaurant",
        ),
      },
    ],
    githubUrl: profile.github + "/Plataforma_Cardapio_Digital",
  },
  {
    id: "cardapiu-mobile",
    vertical: true,
    title: tr(
      "Cardapiu Mobile — Sistema de Delivery",
      "Cardapiu Mobile — Delivery System",
    ),
    category: tr("Mobile / Full Stack", "Mobile / Full Stack"),
    tech: [
      "Flutter",
      "Dart",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Firebase",
      "JWT",
    ],
    description: tr(
      "Aplicação mobile voltada à consulta de cardápios e ao gerenciamento de entregas, desenvolvida com Flutter e integrada a APIs REST construídas com Spring Boot.",
      "A Flutter mobile application for browsing menus and managing deliveries, integrated with REST APIs built with Spring Boot.",
    ),
    features: [
      tr("Interface mobile", "Mobile interface"),
      tr("Autenticação de usuários", "User authentication"),
      tr("Consulta de cardápios", "Menu browsing"),
      tr("Integração com APIs REST", "REST API integration"),
      tr(
        "Gerenciamento de pedidos e entregas",
        "Order and delivery management",
      ),
      tr("Integração com Firebase", "Firebase integration"),
    ],
    githubUrl: profile.github + "/Cardapiu_Mobile",
  },
];
export function imagesFor(p: Project) {
  return (
    p.images ??
    (__images__[p.id] ?? []).map((src, i) => ({
      src,
      alt: tr(
        p.title["pt-BR"] + " — Tela " + (i + 1),
        p.title.en + " — Screen " + (i + 1),
      ),
    }))
  );
}
