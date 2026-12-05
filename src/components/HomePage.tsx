import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SITE } from '../config';
import {
  formatEditorialDate,
  formatYear,
  getAllApps,
  getAllBlogPosts,
  getAllWriting,
  type WritingCategory,
} from '../lib/content';
import { PodcastCard } from './PodcastCard';

type FilterTab = 'All' | 'Plays' | 'Short Stories' | 'Poetry';

const FILTER_TABS: { label: FilterTab; category?: WritingCategory }[] = [
  { label: 'All' },
  { label: 'Plays', category: 'Play' },
  { label: 'Short Stories', category: 'Short Story' },
  { label: 'Poetry', category: 'Poetry' },
];

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');

  const featuredApps = getAllApps().filter((app) => app.featured);
  const allWriting = getAllWriting();
  const recentPosts = getAllBlogPosts().slice(0, 3);

  const selectedTabDef = FILTER_TABS.find((t) => t.label === activeTab);
  const filteredWriting = selectedTabDef?.category
    ? allWriting.filter((entry) => entry.category === selectedTabDef.category)
    : allWriting;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="max-w-[960px] mx-auto px-6 md:px-10">
      {/* 1. Hero Section */}
      <section className="pt-14 pb-16 md:pt-20 md:pb-20 border-b border-[var(--border)]">
        <p className="text-xs font-medium tracking-wide text-[var(--muted)] mb-4">
          {SITE.heroKicker}
        </p>

        <h1 className="font-serif-editorial text-[clamp(2.15rem,4.3vw,3.35rem)] font-medium leading-[1.16] tracking-[-0.02em] text-[var(--ink)] max-w-[24ch] text-balance mb-6">
          {SITE.heroHeadline}
        </h1>

        <p className="font-serif-editorial text-lg leading-[1.7] text-[var(--muted)] max-w-[62ch] mb-8">
          {SITE.heroBio}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
          <button
            type="button"
            onClick={() => scrollToSection('apps')}
            className="inline-flex items-center gap-1.5 py-2 text-[var(--ink)] hover:text-[var(--accent)] underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore web apps</span>
            <span aria-hidden="true">↓</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('writing')}
            className="inline-flex items-center gap-1.5 py-2 text-[var(--muted)] hover:text-[var(--ink)] underline decoration-transparent hover:decoration-[var(--border)] underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Selected writing</span>
            <span aria-hidden="true">↓</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('blog')}
            className="inline-flex items-center gap-1.5 py-2 text-[var(--muted)] hover:text-[var(--ink)] underline decoration-transparent hover:decoration-[var(--border)] underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Essays &amp; notes</span>
            <span aria-hidden="true">↓</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('podcast')}
            className="inline-flex items-center gap-1.5 py-2 text-[var(--muted)] hover:text-[var(--ink)] underline decoration-transparent hover:decoration-[var(--border)] underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Podcast preview</span>
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      </section>

      {/* 2. Featured Web Apps Grid */}
      <section id="apps" className="py-16 border-b border-[var(--border)]">
        <div className="flex items-baseline justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif-editorial text-2xl md:text-[1.75rem] font-medium text-[var(--ink)]">
              Featured Web Apps
            </h2>
            <p className="text-sm text-[var(--muted)] mt-1">
              Focused single-purpose browser tools crafted in plain TypeScript.
            </p>
          </div>
          <a
            href="/apps"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/apps');
            }}
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            All apps →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredApps.map((app) => (
            <article
              key={app.slug}
              className="border border-[var(--border)] bg-[var(--surface)]/45 hover:bg-[var(--surface)]/80 rounded-lg p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <h3 className="font-sans-ui text-lg font-semibold tracking-tight text-[var(--ink)] mb-2">
                  {app.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[var(--muted)] mb-4">
                  {app.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border)] space-y-3">
                <p className="font-mono-code text-xs text-[var(--muted)]">
                  {app.techStack.join(' · ')}
                </p>

                <div className="flex items-center gap-5 text-xs font-medium">
                  <a
                    href={app.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 py-1 text-[var(--accent)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={app.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 py-1 text-[var(--muted)] hover:text-[var(--ink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>GitHub Code</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Selected Writing Index */}
      <section id="writing" className="py-16 border-b border-[var(--border)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif-editorial text-2xl md:text-[1.75rem] font-medium text-[var(--ink)]">
              Selected Writing
            </h2>
            <p className="text-sm text-[var(--muted)] mt-1">
              Stage plays, short fiction, and metrical verse formatted for calm reading.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter writing by category"
            className="inline-flex items-center gap-1 p-1 rounded-md border border-[var(--border)] bg-[var(--surface)]/65 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab.label;
              return (
                <button
                  key={tab.label}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveTab(tab.label)}
                  className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--bg)] text-[var(--ink)] border border-[var(--border)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {filteredWriting.map((piece) => (
            <a
              key={piece.slug}
              href={`/writing/${piece.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/writing/${piece.slug}`);
              }}
              className="group py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 hover:bg-[var(--surface)]/45 px-2 -mx-2 rounded transition-colors"
            >
              <div className="min-w-0">
                <span className="font-serif-editorial text-lg font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {piece.title}
                </span>
                <p className="text-sm text-[var(--muted)] mt-0.5 line-clamp-1">
                  {piece.summary}
                </p>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-[var(--muted)] shrink-0 tabular-nums">
                <span className="text-[var(--ink)] font-medium">{piece.category}</span>
                <span aria-hidden="true">·</span>
                <span>{formatYear(piece.pubDate)}</span>
                <span aria-hidden="true">·</span>
                <span>{piece.readTime}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[var(--muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-5 flex justify-end">
          <a
            href="/writing"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/writing');
            }}
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-colors"
          >
            Browse full writing archive →
          </a>
        </div>
      </section>

      {/* 4. Recent Blog Posts */}
      <section id="blog" className="py-16 border-b border-[var(--border)]">
        <div className="flex items-baseline justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif-editorial text-2xl md:text-[1.75rem] font-medium text-[var(--ink)]">
              Recent Blog Posts
            </h2>
            <p className="text-sm text-[var(--muted)] mt-1">
              Essays on small software, rehearsal rooms, and literary typography.
            </p>
          </div>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            View all posts →
          </a>
        </div>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {recentPosts.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/blog/${post.slug}`);
              }}
              className="group py-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8 hover:bg-[var(--surface)]/45 px-2 -mx-2 rounded transition-colors"
            >
              <time
                dateTime={post.pubDate}
                className="text-xs text-[var(--muted)] tabular-nums sm:w-32 shrink-0"
              >
                {formatEditorialDate(post.pubDate)}
              </time>
              <div className="min-w-0 flex-1">
                <h3 className="font-serif-editorial text-lg font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-[var(--muted)] mt-1 leading-relaxed">
                  {post.summary}
                </p>
              </div>
              <span className="text-xs text-[var(--muted)] tabular-nums shrink-0">
                {post.readTime}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 5. Future Podcast / Audio Slot */}
      <section id="podcast" className="pt-16 pb-4">
        <PodcastCard onNavigate={onNavigate} compact />
      </section>
    </main>
  );
}
