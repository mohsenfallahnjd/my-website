import { XMLParser } from "fast-xml-parser";
import { blog } from "./profile";

export type Article = { title: string; link: string; date: string };

export function parseArticles(xml: string): Article[] {
  if (/<!DOCTYPE/i.test(xml)) {
    throw new Error("Unexpected RSS document type");
  }
  const parser = new XMLParser({ parseTagValue: false, isArray: (_, path) => path === "rss.channel.item" });
  const items = parser.parse(xml)?.rss?.channel?.item ?? [];
  const posts = new Map<string, Article>();
  for (const { title, link, pubDate } of items) {
    if (typeof title !== "string" || !title.trim() || typeof link !== "string" || !link.startsWith(blog + "/p/")) {
      continue;
    }
    const date = Date.parse(pubDate);
    if (!Number.isFinite(date) || !new URL(link).pathname.startsWith("/p/")) {
      continue;
    }
    posts.set(link, { title, link, date: new Date(date).toISOString() });
  }
  return Array.from(posts.values())
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
}

export async function latestArticles(): Promise<Article[]> {
  try {
    const response = await fetch(blog + "/rss.xml", {
      next: { revalidate: 259200 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      throw new Error("RSS status " + response.status);
    }
    return parseArticles(await response.text());
  } catch (error) {
    console.warn("Bitlyst feed unavailable", error);
    return [];
  }
}
