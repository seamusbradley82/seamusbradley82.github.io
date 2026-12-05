export type WritingCategory = 'Play' | 'Short Story' | 'Poetry';

export interface AppEntry {
  slug: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
  body: string;
}

export interface WritingEntry {
  slug: string;
  title: string;
  category: WritingCategory;
  pubDate: string;
  readTime: string;
  summary: string;
  body: string;
}

export interface BlogEntry {
  slug: string;
  title: string;
  pubDate: string;
  readTime: string;
  summary: string;
  tags: string[];
  body: string;
}

interface ParsedMarkdown {
  data: Record<string, unknown>;
  body: string;
}

function unquote(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

export function parseFrontmatter(raw: string): ParsedMarkdown {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, body: normalized.trim() };
  }

  const yamlBlock = match[1];
  const body = match[2].replace(/^\n+/, '').replace(/\n+$/, '');
  const data: Record<string, unknown> = {};

  const lines = yamlBlock.split('\n');
  let currentArrayKey: string | null = null;

  for (const line of lines) {
    const arrayItemMatch = line.match(/^\s*-\s+(.*)$/);
    if (arrayItemMatch && currentArrayKey) {
      const arr = (data[currentArrayKey] as string[]) || [];
      arr.push(unquote(arrayItemMatch[1]));
      data[currentArrayKey] = arr;
      continue;
    }

    const kvMatch = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (kvMatch) {
      const key = kvMatch[1];
      const rawVal = kvMatch[2].trim();

      if (rawVal === '') {
        currentArrayKey = key;
        data[key] = [];
      } else if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
        currentArrayKey = null;
        const inner = rawVal.slice(1, -1).trim();
        data[key] = inner
          ? inner.split(',').map((item) => unquote(item))
          : [];
      } else if (rawVal === 'true') {
        currentArrayKey = null;
        data[key] = true;
      } else if (rawVal === 'false') {
        currentArrayKey = null;
        data[key] = false;
      } else {
        currentArrayKey = null;
        data[key] = unquote(rawVal);
      }
    }
  }

  return { data, body };
}

function getSlugFromPath(filePath: string): string {
  const parts = filePath.split('/');
  const filename = parts[parts.length - 1] || '';
  return filename.replace(/\.md$/, '');
}

const appModules = import.meta.glob('../content/apps/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const writingModules = import.meta.glob('../content/writing/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const blogModules = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function getAllApps(): AppEntry[] {
  return Object.entries(appModules)
    .map(([filePath, raw]) => {
      const { data, body } = parseFrontmatter(raw);
      return {
        slug: getSlugFromPath(filePath),
        title: String(data.title ?? ''),
        description: String(data.description ?? ''),
        techStack: Array.isArray(data.techStack)
          ? data.techStack.map(String)
          : [],
        liveUrl: String(data.liveUrl ?? ''),
        repoUrl: String(data.repoUrl ?? ''),
        featured: Boolean(data.featured),
        body,
      };
    })
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title));
}

function parsePubDate(dateStr: string): Date | null {
  const trimmed = dateStr.trim();
  if (!trimmed) return null;
  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    return new Date(Date.UTC(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]), 12));
  }
  const usMatch = trimmed.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
  if (usMatch) {
    return new Date(Date.UTC(Number(usMatch[3]), Number(usMatch[1]) - 1, Number(usMatch[2]), 12));
  }
  const fallback = new Date(trimmed);
  return Number.isNaN(fallback.getTime()) ? null : fallback;
}

export function getAllWriting(): WritingEntry[] {
  return Object.entries(writingModules)
    .map(([filePath, raw]) => {
      const { data, body } = parseFrontmatter(raw);
      const rawCat = String(data.category ?? 'Short Story');
      const category: WritingCategory =
        rawCat === 'Play' || rawCat === 'Poetry' || rawCat === 'Short Story'
          ? rawCat
          : 'Short Story';
      return {
        slug: getSlugFromPath(filePath),
        title: String(data.title ?? ''),
        category,
        pubDate: String(data.pubDate ?? ''),
        readTime: String(data.readTime ?? ''),
        summary: String(data.summary ?? ''),
        body,
      };
    })
    .sort((a, b) => {
      const da = parsePubDate(a.pubDate)?.getTime() ?? 0;
      const db = parsePubDate(b.pubDate)?.getTime() ?? 0;
      return db - da;
    });
}

export function getAllBlogPosts(): BlogEntry[] {
  return Object.entries(blogModules)
    .map(([filePath, raw]) => {
      const { data, body } = parseFrontmatter(raw);
      return {
        slug: getSlugFromPath(filePath),
        title: String(data.title ?? ''),
        pubDate: String(data.pubDate ?? ''),
        readTime: String(data.readTime ?? ''),
        summary: String(data.summary ?? ''),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        body,
      };
    })
    .sort((a, b) => {
      const da = parsePubDate(a.pubDate)?.getTime() ?? 0;
      const db = parsePubDate(b.pubDate)?.getTime() ?? 0;
      return db - da;
    });
}

export function formatEditorialDate(dateStr: string): string {
  const date = parsePubDate(dateStr);
  if (!date) return dateStr;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatYear(dateStr: string): string {
  const date = parsePubDate(dateStr);
  if (!date) return dateStr;
  return String(date.getUTCFullYear());
}
