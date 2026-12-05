export interface NavItem {
  label: string;
  href: string;
  route: 'apps' | 'writing' | 'blog' | 'podcast';
}

export const SITE = {
  title: 'Seamus Bradley',
  siteUrl: 'https://seamusbradley82.github.io',
  description:
    'Builder of small web tools & writer of plays, stories, and verse.',
  heroKicker: 'Seamus Bradley · Digital Garden & Portfolio',
  heroHeadline:
    'Builder of small web tools & writer of plays, stories, and verse.',
  heroBio:
    'I design focused, quiet software utilities for writers and curious makers, and spend my evenings drafting stage plays, coastal short fiction, and metrical verse. Everything here lives in plain text and ships without trackers or clutter.',
  author: 'Seamus Bradley',
  email: 'hello@seamusbradley.example',
  githubUrl: 'https://github.com/seamusbradley82',
  rssUrl: 'https://seamusbradley82.github.io/rss.xml',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Apps', href: '/apps', route: 'apps' },
  { label: 'Writing', href: '/writing', route: 'writing' },
  { label: 'Blog', href: '/blog', route: 'blog' },
  { label: 'Podcast', href: '/podcast', route: 'podcast' },
];

export const PODCAST_CONFIG = {
  kicker: 'Audio · Coming Soon',
  title: 'Marginalia & Mechanics',
  premise:
    'Unscripted conversations with playwrights, poets, and independent software makers on craft, deliberate constraints, and finishing what you start.',
  plannedCadence: 'Bi-weekly · ~35 min episodes',
  feedPlaceholder: 'https://seamusbradley82.github.io/podcast/rss.xml',
} as const;
