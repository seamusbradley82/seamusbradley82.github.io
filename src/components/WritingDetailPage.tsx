import { ArrowLeft } from 'lucide-react';
import { formatEditorialDate, getAllWriting } from '../lib/content';
import { LiteraryRenderer } from './LiteraryRenderer';

interface WritingDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function WritingDetailPage({ slug, onNavigate }: WritingDetailPageProps) {
  const entries = getAllWriting();
  const entry = entries.find((item) => item.slug === slug);

  if (!entry) {
    return (
      <main className="max-w-[960px] mx-auto px-6 md:px-10 py-20">
        <p className="text-xs text-[var(--muted)] mb-2">404</p>
        <h1 className="font-serif-editorial text-3xl font-medium text-[var(--ink)] mb-4">
          Piece not found
        </h1>
        <button
          type="button"
          onClick={() => onNavigate('/writing')}
          className="text-sm font-medium text-[var(--accent)] underline underline-offset-4 cursor-pointer"
        >
          Return to Selected Writing →
        </button>
      </main>
    );
  }

  const currentIndex = entries.findIndex((item) => item.slug === slug);
  const nextEntry = entries[(currentIndex + 1) % entries.length];

  return (
    <main className="max-w-[960px] mx-auto px-6 md:px-10 py-14">
      <button
        type="button"
        onClick={() => onNavigate('/writing')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)] mb-10 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>All writing</span>
      </button>

      <article>
        <header className="max-w-[65ch] pb-8 mb-10 border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)] mb-4 tabular-nums">
            <span className="text-[var(--ink)] font-medium">{entry.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={entry.pubDate}>{formatEditorialDate(entry.pubDate)}</time>
            <span aria-hidden="true">·</span>
            <span>{entry.readTime}</span>
          </div>

          <h1 className="font-serif-editorial text-3xl md:text-[2.5rem] font-medium leading-[1.18] text-[var(--ink)] text-balance mb-4">
            {entry.title}
          </h1>

          <p className="font-serif-editorial italic text-base md:text-lg text-[var(--muted)] leading-relaxed">
            {entry.summary}
          </p>
        </header>

        <LiteraryRenderer body={entry.body} category={entry.category} />

        {nextEntry && nextEntry.slug !== entry.slug && (
          <footer className="max-w-[65ch] mt-16 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[var(--muted)] mb-1">Next in the reading room</p>
              <a
                href={`/writing/${nextEntry.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/writing/${nextEntry.slug}`);
                }}
                className="font-serif-editorial text-lg font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
              >
                {nextEntry.title} →
              </a>
            </div>
            <span className="text-xs text-[var(--muted)]">
              {nextEntry.category} · {nextEntry.readTime}
            </span>
          </footer>
        )}
      </article>
    </main>
  );
}
