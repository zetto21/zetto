import type { ArticleSection } from "@/data/writing";

export function parseBody(body: string) {
  const sections: ArticleSection[] = [];
  for (const block of body.trim().split(/\r?\n\s*\r?\n/)) {
    const lines = block.trim().split(/\r?\n/);
    for (const line of lines) {
      if (line.startsWith("## ")) {
        sections.push({ heading: line.slice(3).trim(), paragraphs: [] });
      } else if (line.trim()) {
        if (!sections.length) sections.push({ heading:"", paragraphs:[] });
        sections[sections.length-1].paragraphs.push(line);
      }
    }
  }
  return sections;
}
