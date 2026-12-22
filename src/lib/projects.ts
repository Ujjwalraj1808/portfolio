/** The project cards and case-study pages, in display order. Hidden while repoUrl is empty. */
import { workflowtrim, weatherApp, devopsCopilot, portfolioProject, type Media } from "../data/profile";

export interface Project {
  slug: string;
  name: string;
  short: string;
  metrics: { value: string; label: string }[];
  /** Figures for the home page card; `metrics` is used when absent. */
  cardMetrics?: { value: string; label: string }[];
  /** Short technology list for the home page card. */
  stack: string[];
  /** Note about a free-hosted demo that may need waking. */
  demoNote?: string;
  /** Short recording of the project, shown on its case-study page when opened. */
  demo?: { src: string; alt: string; caption: string; width: number; height: number };
  media: Media[];
  tags: string[];
  links: [string, string][];
}

const entries: (Omit<Project, "links"> & { repoUrl: string; extra?: [string, string] })[] = [
  { ...workflowtrim, extra: ["DOI", workflowtrim.doiUrl] },
  { ...weatherApp, extra: ["Live", weatherApp.liveUrl] },
  devopsCopilot,
  portfolioProject,
];

export const projects: Project[] = entries
  .filter((p) => p.repoUrl !== "")
  .map((p) => ({ ...p, links: [["Repo", p.repoUrl], ...(p.extra ? [p.extra] : [])] }));
