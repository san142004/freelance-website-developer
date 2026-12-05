export type ProcessStep = {
  id: string;
  number: number;
  order: number;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  icon:
    "discovery" | "planning" | "design" | "development" | "testing" | "launch";
  developer: string;
  client?: string;
  deliverables: readonly string[];
  scope?: string;
};
