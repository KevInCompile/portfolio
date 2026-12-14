import type { Lang } from "./types";

export const ui: Record<
  Lang,
  {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    education: string;
    showMore: string;
    showLess: string;
    downloadCv: string;
    copied: string;
    language: string;
    technologies: string;
    copyEmail: string;
    call: string;
    visitProfile: string;
    viewCompany: string;
    viewProject: string;
    viewRepo: string;
  }
> = {
  es: {
    about: "Sobre mí",
    experience: "Experiencia",
    projects: "Proyectos",
    skills: "Habilidades",
    education: "Educación",
    showMore: "Ver más",
    showLess: "Ver menos",
    downloadCv: "Descargar CV",
    copied: "¡Copiado!",
    language: "Idioma",
    technologies: "Tecnologías",
    copyEmail: "Copiar correo",
    call: "Llamar a",
    visitProfile: "Ver perfil en",
    viewCompany: "Ver",
    viewProject: "Ver",
    viewRepo: "Ver repositorio en GitHub",
  },
  en: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
    showMore: "Show more",
    showLess: "Show less",
    downloadCv: "Download CV",
    copied: "Copied!",
    language: "Language",
    technologies: "Technologies",
    copyEmail: "Copy email",
    call: "Call",
    visitProfile: "Visit profile on",
    viewCompany: "View",
    viewProject: "View",
    viewRepo: "View repository on GitHub",
  },
};
