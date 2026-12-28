import { latestArticles } from "../articles";
import { blog, description, featured, github, linkedin, title, url } from "../profile";

export const dynamic = "force-static";

export const revalidate = 259200;
export async function GET() {
  const articles = await latestArticles();
  return new Response(
    [
      "# " + title,
      "",
      "> " + description,
      "",
      "## Portfolio",
      `- [Experience](${url}#experience): Roles and employment dates`,
      `- [Contact](${url}#contact)`,
      `- [GitHub](${github})`,
      `- [LinkedIn](${linkedin})`,
      "",
      "## Writing on Bitlyst",
      `- [All articles](${blog}/posts)`,
      ...articles.map(({ title, link }) => `- [${title}](${link})`),
      "",
      "## Selected work",
      ...featured.map(
        ({ label, demo, repo, description }) => `- [${label}](${demo}): ${description} [Source code](${repo})`
      ),
      "",
    ].join("\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } }
  );
}
