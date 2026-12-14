import type { CvContent, Lang } from "./types";

const github = "https://github.com/KevInCompile";
const minimarket = "https://github.com/KevInCompile/minimarket";
const linkedin = "https://www.linkedin.com/in/kevin-bar%C3%B3n-94278b266/";
const ibero = "https://www.ibero.edu.co/";
const sena = "https://www.sena.edu.co/es-co/Paginas/default.aspx";
const inxait = "https://www.inxaitcorp.com/";
const educar = "https://educar.com.co";
const labbrands = "https://labbrands.com";

const stack =
  "Stack: Next.js, React, TypeScript, PostgreSQL, Prisma, NextAuth, TailwindCSS, shadcn/ui, Recharts, Vitest.";

const sharedBasics = {
  name: "Kevin Barón",
  image: "/photo.jpeg",
  email: "01kevinesteban@gmail.com",
  phone: "+57 313 465 2605",
  phoneHref: "tel:+573134652605",
  location: "Mosquera, Cundinamarca, Colombia",
  profiles: [
    { network: "LinkedIn", url: linkedin },
    { network: "GitHub", url: github },
  ],
};

export const content: Record<Lang, CvContent> = {
  es: {
    basics: {
      ...sharedBasics,
      label: "Desarrollador Full-Stack / Frontend Senior",
      metaDescription:
        "Desarrollador Full-Stack / Frontend Senior con experiencia en React, Next.js, Node.js y TypeScript, construyendo APIs y servicios.",
      summary:
        "Desarrollador Full-Stack / Frontend Senior con experiencia en React, Next.js, Node.js y TypeScript, construyendo APIs y servicios. He liderado proyectos de ecommerce y plataformas académicas de alto tráfico, integrando pasarelas de pago (Stripe, Mercado Pago), autenticación multiproveedor y arquitecturas orientadas al rendimiento y al SEO técnico. Implemento pipelines de CI/CD (GitHub Actions, Docker) con testing automatizado y trabajo con desarrollo asistido por IA (GitHub Copilot, MCP, Claude, Opencode) para acelerar el ciclo de desarrollo. Busco un equipo donde aportar en frontend, backend o full-stack.",
    },
    work: [
      {
        name: "Inxait",
        url: inxait,
        position: "Senior Frontend Developer",
        start: "Dic 2024",
        end: "Actualidad",
        startDate: "2024-12",
        groups: [
          {
            items: [
              "Desarrollo un ecommerce especializado en productos de golf con Next.js, con foco en rendimiento, SEO técnico y experiencia de usuario.",
              "Implemento optimizaciones de caching y renderizado eficiente (SSR / ISR), junto con buenas prácticas de UX/UI: loading states, error boundaries y manejo centralizado de errores.",
              "Integro Stripe como pasarela de pago, Shippo para la gestión de envíos y Algolia para la búsqueda y el filtrado de productos dentro del marketplace, sobre infraestructura en Google Cloud.",
              "Implemento un sistema de autenticación múltiple con Apple, Facebook, Google y email/contraseña.",
              "Impulso la mejora continua del marketplace mediante la optimización de flujos existentes y la evolución constante de funcionalidades.",
            ],
          },
        ],
        skills: ["Next.js", "SSR / ISR", "Stripe", "Shippo", "Algolia", "Google Cloud"],
      },
      {
        name: "Educar Editores",
        url: educar,
        position: "Programador",
        start: "Oct 2021",
        end: "Dic 2024",
        startDate: "2021-10",
        endDate: "2024-12",
        groups: [
          {
            title: "Proyecto: Plataforma académica",
            items: [
              "Participé en la migración y el desarrollo de la plataforma académica hacia React, optimizando la arquitectura y mejorando la mantenibilidad del código.",
              "Diseñé e implementé componentes reutilizables para los módulos de aula virtual, librería y panel administrativo.",
              "Mejoré el rendimiento general de la aplicación mediante optimización de estados, carga diferida (lazy loading) y reducción de peticiones innecesarias, logrando una experiencia de usuario más fluida y estable.",
            ],
          },
          {
            title: "Proyecto: Ecommerce corporativo",
            items: [
              "Desarrollé el ecommerce de la empresa con Next.js, aplicando estrategias de SEO técnico, caching y optimización de renderizado.",
              "Implementé Mercado Pago como pasarela de pago, integrando el flujo completo de compra y validación.",
              "Apliqué principios SOLID y prácticas de arquitectura limpia para asegurar un código escalable y fácil de mantener.",
              "Diseñé una interfaz centrada en la experiencia de usuario, con loading states, manejo de errores y flujos de pago claros.",
            ],
          },
          {
            title: "Otras funciones",
            items: [
              "Colaboré con el equipo backend para optimizar consultas y endpoints, mejorando los tiempos de respuesta del sistema.",
              "Realicé mantenimiento y gestión de bases de datos, asegurando la integridad y disponibilidad de la información.",
              "Diagnostiqué y solucioné errores en ambientes de desarrollo y producción.",
              "Participé en la documentación técnica y el soporte de las aplicaciones desarrolladas.",
            ],
          },
        ],
        skills: ["React", "Next.js", "Mercado Pago"],
      },
      {
        name: "Labbrands",
        url: labbrands,
        position: "IT Assistant",
        start: "2019",
        end: "2020",
        startDate: "2019",
        endDate: "2020",
        groups: [
          {
            items: [
              "Configuré equipos, instalé programas y actualicé sistemas operativos, asegurando su correcto funcionamiento.",
              "Brindé soporte técnico, administración de redes y respaldo y recuperación de datos.",
            ],
          },
        ],
        skills: [],
      },
    ],
    projects: [
      {
        name: "Mi Caja – Gestión de caja diaria",
        description:
          "En producción en mi negocio. Aplicación web multi-tenant que reemplaza el Excel de control de caja diaria de una tienda: gastos, retiros, transferencias, cierre diario con acumulados y descuadres, con roles y trazabilidad por usuario.",
        highlights: [stack],
        github: minimarket,
        url: minimarket,
        isActive: true,
      },
    ],
    skills: [
      {
        name: "Lenguajes",
        items: ["JavaScript", "TypeScript", "PHP", "HTML", "CSS"],
      },
      {
        name: "Frontend",
        items: [
          "React",
          "Next.js (SSR / ISR)",
          "TailwindCSS",
          "Figma",
          "Caching",
          "Lazy loading",
          "UX/UI (loading states, error boundaries, manejo centralizado de errores)",
        ],
      },
      {
        name: "Backend",
        items: [
          "Node.js",
          "PHP",
          "Laravel",
          "Construcción de APIs y servicios",
          "Optimización de consultas y endpoints",
        ],
      },
      {
        name: "Bases de datos",
        items: ["PostgreSQL", "MySQL"],
      },
      {
        name: "Pagos e integraciones",
        items: [
          "Stripe SDK",
          "Mercado Pago SDK",
          "Shippo (gestión de envíos)",
          "Algolia (búsqueda y filtrado)",
        ],
      },
      {
        name: "Autenticación",
        items: [
          "JWT",
          "OAuth2",
          "Autenticación multiproveedor (Apple, Facebook, Google y email/contraseña)",
        ],
      },
      {
        name: "Cloud y DevOps",
        items: ["AWS Amplify", "Azure", "Google Cloud", "Docker", "GitHub Actions", "Git", "GitHub"],
      },
      {
        name: "Desarrollo asistido por IA",
        items: ["GitHub Copilot", "Claude", "Opencode", "MCP (Model Context Protocol)"],
      },
      {
        name: "Calidad y arquitectura",
        items: ["Testing automatizado", "Principios SOLID", "Arquitectura limpia", "SEO técnico"],
      },
    ],
    education: [
      {
        institution: "Universidad Iberoamericana",
        url: ibero,
        area: "Ingeniería de Software",
        note: "En curso",
        dates: "2024 – Actualidad",
      },
      {
        institution: "SENA",
        url: sena,
        area: "Tecnólogo en Análisis y Desarrollo de Sistemas de Información",
        note: "Certificado en septiembre de 2022",
        dates: "Marzo 2020 – Octubre 2022",
      },
      {
        institution: "SENA",
        url: sena,
        area: "Técnico en Programación de Software",
        note: "Certificado en septiembre de 2019",
        dates: "Febrero 2018 – Febrero 2019",
      },
    ],
  },
  en: {
    basics: {
      ...sharedBasics,
      label: "Full-Stack / Senior Frontend Developer",
      metaDescription:
        "Full-Stack / Senior Frontend Developer with experience in React, Next.js, Node.js, and TypeScript, building APIs and services.",
      summary:
        "Full-Stack / Senior Frontend Developer with experience in React, Next.js, Node.js, and TypeScript, building APIs and services. I have led ecommerce projects and high-traffic academic platforms, integrating payment gateways (Stripe, Mercado Pago), multi-provider authentication, and architectures focused on performance and technical SEO. I set up CI/CD pipelines (GitHub Actions, Docker) with automated testing, and I use AI-assisted development (GitHub Copilot, MCP, Claude, Opencode) to speed up the development cycle. I'm looking for a team where I can contribute on the frontend, backend, or full stack.",
    },
    work: [
      {
        name: "Inxait",
        url: inxait,
        position: "Senior Frontend Developer",
        start: "Dec 2024",
        end: "Present",
        startDate: "2024-12",
        groups: [
          {
            items: [
              "I build a golf-products ecommerce site with Next.js, focused on performance, technical SEO, and user experience.",
              "I implement caching and efficient rendering (SSR / ISR), along with UX/UI practices: loading states, error boundaries, and centralized error handling.",
              "I integrate Stripe as the payment gateway, Shippo for shipping, and Algolia for product search and filtering in the marketplace, on Google Cloud.",
              "I implement multi-provider authentication with Apple, Facebook, Google, and email/password.",
              "I keep improving the marketplace by optimizing existing flows and steadily evolving its features.",
            ],
          },
        ],
        skills: ["Next.js", "SSR / ISR", "Stripe", "Shippo", "Algolia", "Google Cloud"],
      },
      {
        name: "Educar Editores",
        url: educar,
        position: "Programmer",
        start: "Oct 2021",
        end: "Dec 2024",
        startDate: "2021-10",
        endDate: "2024-12",
        groups: [
          {
            title: "Project: Academic platform",
            items: [
              "I took part in migrating and building the academic platform on React, improving the architecture and making the code easier to maintain.",
              "I designed and implemented reusable components for the virtual classroom, library, and admin panel.",
              "I improved overall performance by optimizing state, lazy loading, and cutting unnecessary requests, for a smoother and more stable experience.",
            ],
          },
          {
            title: "Project: Corporate ecommerce",
            items: [
              "I built the company's ecommerce site with Next.js, applying technical SEO, caching, and rendering optimization.",
              "I implemented Mercado Pago as the payment gateway, including the full purchase and validation flow.",
              "I applied SOLID principles and clean architecture so the code stays scalable and easy to maintain.",
              "I designed an interface centered on user experience, with loading states, error handling, and clear payment flows.",
            ],
          },
          {
            title: "Other responsibilities",
            items: [
              "I worked with the backend team to optimize queries and endpoints, improving response times.",
              "I maintained and managed databases, keeping the data consistent and available.",
              "I diagnosed and fixed errors in development and production.",
              "I contributed to technical documentation and support for the applications we built.",
            ],
          },
        ],
        skills: ["React", "Next.js", "Mercado Pago"],
      },
      {
        name: "Labbrands",
        url: labbrands,
        position: "IT Assistant",
        start: "2019",
        end: "2020",
        startDate: "2019",
        endDate: "2020",
        groups: [
          {
            items: [
              "I set up equipment, installed software, and updated operating systems so everything worked correctly.",
              "I provided technical support, network administration, and backup and data recovery.",
            ],
          },
        ],
        skills: [],
      },
    ],
    projects: [
      {
        name: "Mi Caja – Daily cash management",
        description:
          "In production at my business. A multi-tenant web app that replaces the Excel daily cash control of a store: expenses, withdrawals, transfers, a daily close with accumulated totals and discrepancies, with roles and per-user traceability.",
        highlights: [stack],
        github: minimarket,
        url: minimarket,
        isActive: true,
      },
    ],
    skills: [
      {
        name: "Languages",
        items: ["JavaScript", "TypeScript", "PHP", "HTML", "CSS"],
      },
      {
        name: "Frontend",
        items: [
          "React",
          "Next.js (SSR / ISR)",
          "TailwindCSS",
          "Figma",
          "Caching",
          "Lazy loading",
          "UX/UI (loading states, error boundaries, centralized error handling)",
        ],
      },
      {
        name: "Backend",
        items: [
          "Node.js",
          "PHP",
          "Laravel",
          "Building APIs and services",
          "Query and endpoint optimization",
        ],
      },
      {
        name: "Databases",
        items: ["PostgreSQL", "MySQL"],
      },
      {
        name: "Payments and integrations",
        items: [
          "Stripe SDK",
          "Mercado Pago SDK",
          "Shippo (shipping)",
          "Algolia (search and filtering)",
        ],
      },
      {
        name: "Authentication",
        items: [
          "JWT",
          "OAuth2",
          "Multi-provider authentication (Apple, Facebook, Google, and email/password)",
        ],
      },
      {
        name: "Cloud and DevOps",
        items: ["AWS Amplify", "Azure", "Google Cloud", "Docker", "GitHub Actions", "Git", "GitHub"],
      },
      {
        name: "AI-assisted development",
        items: ["GitHub Copilot", "Claude", "Opencode", "MCP (Model Context Protocol)"],
      },
      {
        name: "Quality and architecture",
        items: ["Automated testing", "SOLID principles", "Clean architecture", "Technical SEO"],
      },
    ],
    education: [
      {
        institution: "Universidad Iberoamericana",
        url: ibero,
        area: "Software Engineering",
        note: "In progress",
        dates: "2024 – Present",
      },
      {
        institution: "SENA",
        url: sena,
        area: "Technologist in Analysis and Development of Information Systems",
        note: "Certified in September 2022",
        dates: "March 2020 – October 2022",
      },
      {
        institution: "SENA",
        url: sena,
        area: "Software Programming Technician",
        note: "Certified in September 2019",
        dates: "February 2018 – February 2019",
      },
    ],
  },
};
