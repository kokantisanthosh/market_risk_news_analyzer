import { XMLParser } from "fast-xml-parser";
import { cleanText } from "./text.js";

export async function fetchHeadlines(rssUrl, limit = 5) {
  const response = await fetch(rssUrl);

  if (!response.ok) {
    throw new Error(`RSS fetch failed: ${response.status} ${response.statusText}`);
  }

  const xml = await response.text();

  const parser = new XMLParser({
    ignoreAttributes: false,
  });

  const parsed = parser.parse(xml);
  const items = parsed?.rss?.channel?.item ?? [];

  return items.slice(0, limit).map((item) => ({
    title: cleanText(item.title),
    link: item.link,
    source: item.source?.["#text"] ?? "Google News",
    publishedAt: item.pubDate ?? null,
  }));
}