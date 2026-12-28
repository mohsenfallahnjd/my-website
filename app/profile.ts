import { experiences } from "@/public/content/experiences";
import { projects } from "@/public/content/projects";
import type { Article } from "./articles";
export const url = "https://themohsen.me/";
export const title = "Mohsen Fallahnejad — Frontend Engineer";
export const description =
  "Mohsen Fallahnejad leads frontend development at MilliPay. Explore his React, Next.js and TypeScript projects and engineering articles on Bitlyst.";
export const github = "https://github.com/mohsenfallahnjd";
export const blog = "https://bitlyst.blog";
export const linkedin = "https://www.linkedin.com/in/mohsenfallahnjd/";
export const resume = "/Mohammad-Mohsen-Fallahnejad-Resume-Dec2026.pdf";

export const featured = projects
  .filter((project) => ["Servu", "Qistly", "knock"].includes(project.name))
  .map((project) => ({ ...project, label: project.name === "knock" ? "Knock" : project.name }));
const author = { "@id": url + "#mohsen" };
export const profile = (articles: Article[]) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url,
  name: title,
  description,
  mainEntity: {
    ...author,
    "@type": "Person",
    name: "Mohsen Fallahnejad",
    url,
    image: url + "mohsen.jpeg",
    jobTitle: "Frontend Engineer",
    worksFor: experiences
      .filter((e) => e.endDate === "Present")
      .map((e) => ({ "@type": "Organization", name: e.company })),
    knowsAbout: ["React", "Next.js", "TypeScript", "Web accessibility", "Web performance"],
    sameAs: [github, linkedin, "https://x.com/themohsenme"],
  },
  hasPart: [
    ...articles.map(({ link, title, date }) => ({
      "@type": "TechArticle",
      name: title,
      url: link,
      datePublished: date,
      author,
    })),
    ...featured.map(({ label, repo, demo, description }) => ({
      "@type": "SoftwareSourceCode",
      name: label,
      codeRepository: repo,
      url: demo,
      description,
      author,
    })),
  ],
});
