import { portfolioData, type PortfolioSkillStatus } from "./portfolio";

export type SkillStatus = PortfolioSkillStatus;

export type SkillCategory = {
  id: string;
  number: string;
  title: string;
  description: string;
  technologies: Array<{
    id: string;
    name: string;
    status: SkillStatus;
    note?: string;
  }>;
};

export const skillCategories: SkillCategory[] = portfolioData.skills.map(
  (category) => ({
    ...category,
    technologies: category.technologies.map((tech) => ({ ...tech })),
  }),
);
