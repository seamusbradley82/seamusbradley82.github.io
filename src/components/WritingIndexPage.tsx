import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { formatYear, getAllWriting, type WritingCategory } from '../lib/content';

type FilterTab = 'All' | 'Plays' | 'Short Stories' | 'Poetry';

const TABS: { label: FilterTab; category?: WritingCategory }[] = [
  { label: 'All' },
  { label: 'Plays', category: 'Play' },
  { label: 'Short Stories', category: 'Short Story' },
  { label: 'Poetry', category: 'Poetry' },
];

interface WritingIndexPageProps {
  onNavigate: (path: string) => void;
}

export function WritingIndexPage({ onNavigate }: WritingIndexPageProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const entries = getAllWriting();

  const currentTab = TABS.find((t) => t.label === activeTab);
  const filtered = currentTab?.category
    ? entries.filter((e) => e.category === currentTab.category)
    : entries;

  return (
    <main className="max-w-[960px] mx-auto px-6 md:px-10 py-14">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)] mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to home</span>
      </button>

      <header className="pb-8 border-b border-[var(--border)] mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs text-[var(--muted)] mb-2">Literary Archive</p>
          <h1 className="font-serif-editorial text-3xl md:text-4xl font-medium text-[var(--ink)] mb-2">
            Plays, Stories &amp; Verse
          </h1>
          <p className="font-serif-editorial text-base text-[var(--muted)] max-w-[55ch]">
            Each piece opens in a dedicated reader formatted specifically for its form.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter literary works"
          className="inline-flex items-center gap-1 p-1 rounded-md border border-[var(--border)] bg-[var(--surface)]/65 self-start md:self-auto"
        >
          {TABS.map((tab) => {
            const selected = activeTab === tab.label;
            return (
              <button
                key={tab.label}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.label)}
                className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-[var(--bg)] text-[var(--ink)] border border-[var(--border)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)] border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
        {filtered.map((piece) => (
          <a
            key={piece.slug}
            href={`/writing/${piece.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/writing/${piece.slug}`);
            }}
            className="group py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 hover:bg-[var(--surface)]/45 px-2 -mx-2 rounded transition-colors"
          >
            <div className="min-w-0 max-w-2xl">
              <h2 className="font-serif-editorial text-xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                {piece.title}
              </h2>
              <p className="text-sm text-[var(--muted)] mt-1 leading-relaxed">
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
                className="w-3.5 h-3.5 group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
