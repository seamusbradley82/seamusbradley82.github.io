import { SITE } from '../config';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] mt-20">
      <div className="max-w-[960px] mx-auto px-6 md:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--muted)]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-serif-editorial text-sm text-[var(--ink)]">
            {SITE.author}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{currentYear}</span>
          <span aria-hidden="true">·</span>
          <span>seamusbradley82.github.io</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href="/apps"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/apps');
            }}
            className="hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            Apps
          </a>
          <a
            href="/writing"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/writing');
            }}
            className="hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            Writing
          </a>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            Blog
          </a>
          <a
            href="/podcast"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/podcast');
            }}
            className="hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            Podcast
          </a>
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
