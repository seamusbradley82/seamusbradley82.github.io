import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getAllApps } from '../lib/content';
import { ProseMarkdownRenderer } from './LiteraryRenderer';

interface AppsPageProps {
  onNavigate: (path: string) => void;
}

export function AppsPage({ onNavigate }: AppsPageProps) {
  const apps = getAllApps();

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

      <header className="pb-10 border-b border-[var(--border)] mb-10">
        <p className="text-xs text-[var(--muted)] mb-2">Software &amp; Utilities</p>
        <h1 className="font-serif-editorial text-3xl md:text-4xl font-medium text-[var(--ink)] mb-3">
          Small Web Tools
        </h1>
        <p className="font-serif-editorial text-base md:text-lg text-[var(--muted)] max-w-[60ch] leading-relaxed">
          Compact, single-purpose browser applications built with minimal dependencies and plain-text persistence.
        </p>
      </header>

      <div className="space-y-8">
        {apps.map((app) => (
          <article
            key={app.slug}
            className="border border-[var(--border)] bg-[var(--surface)]/45 rounded-lg p-6 md:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-3">
              <h2 className="font-sans-ui text-xl font-semibold text-[var(--ink)]">
                {app.title}
              </h2>
              <p className="font-mono-code text-xs text-[var(--muted)]">
                {app.techStack.join(' · ')}
              </p>
            </div>

            <p className="text-[15px] leading-relaxed text-[var(--muted)] mb-5">
              {app.description}
            </p>

            {app.body && (
              <div className="pt-4 border-t border-[var(--border)] mb-5">
                <ProseMarkdownRenderer body={app.body} />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium pt-2">
              <a
                href={app.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline underline-offset-4"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={app.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--muted)] hover:text-[var(--ink)] hover:underline underline-offset-4 transition-colors"
              >
                GitHub Code
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
