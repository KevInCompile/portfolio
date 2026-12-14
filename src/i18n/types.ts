export type Lang = "es" | "en";

export type Profile = {
  network: string;
  url: string;
};

export type Basics = {
  name: string;
  label: string;
  image: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  metaDescription: string;
  summary: string;
  profiles: Profile[];
};

export type BulletGroup = {
  title?: string;
  items: string[];
};

export type Job = {
  name: string;
  url?: string;
  position: string;
  start: string;
  end: string;
  startDate: string;
  endDate?: string;
  groups: BulletGroup[];
  skills: string[];
};

export type Project = {
  name: string;
  description: string;
  highlights: string[];
  github: string;
  url: string;
  isActive: boolean;
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type EducationItem = {
  institution: string;
  url: string;
  area: string;
  note?: string;
  dates: string;
};

export type CvContent = {
  basics: Basics;
  work: Job[];
  projects: Project[];
  skills: SkillGroup[];
  education: EducationItem[];
};
