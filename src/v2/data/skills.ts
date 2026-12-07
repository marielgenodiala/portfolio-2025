import { teamProjects, workProjects } from "./work";

export const categories = ["Languages", "Frameworks", "Data", "Tools"] as const;
export type Category = (typeof categories)[number];
export interface Skill {
  name: string;
  category: Category;
  logo?: string;
}

const group = (category: Category, items: [string, string?][]): Skill[] =>
  items.map(([name, file]) => ({ name, category, logo: file && `/images/skills-section/${file}.png` }));

export const skills: Skill[] = [
  ...group("Languages", [["Java", "java"], ["JavaScript", "javacript"], ["TypeScript", "typescript"], ["Python", "python"], ["PHP", "php"], ["C#", "csharp"]]),
  ...group("Frameworks", [["Next.js"], ["React", "react"], ["NestJS"], ["Node.js", "nodejs"], ["Spring Boot", "springboot"], [".NET", "dotnet"], ["jQuery", "jquery"], ["Tailwind CSS", "tailwindCSS"], ["WordPress", "wordpress"], ["Medusa", "medusa"]]),
  ...group("Data", [["MySQL", "mysql"], ["PostgreSQL", "postgreSQL"], ["Supabase", "supabase"]]),
  ...group("Tools", [["Docker", "docker"], ["GitHub", "github"], ["Azure DevOps", "azuredevops"], ["Figma", "figma"]]),
];

const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9#+]/g, "");

/** Project titles on this site that list the skill. */
export const usedIn = (name: string): string[] =>
  [
    ...teamProjects.map((p) => ({ title: p.title, tech: p.technologies })),
    ...workProjects.map((p) => ({ title: p.title, tech: p.tools })),
  ]
    .filter((p) => p.tech.some((t) => key(t) === key(name)))
    .map((p) => p.title);
