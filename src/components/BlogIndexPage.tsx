import { ArrowLeft, ArrowRight } from 'lucide-react';
import { formatEditorialDate, getAllBlogPosts } from '../lib/content';

interface BlogIndexPageProps {
  onNavigate: (path: string) => void;
}

export function BlogIndexPage({ onNavigate }: BlogIndexPageProps) {
  const posts = getAllBlogPosts();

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

      <header className="pb-10 border-b border-[var(--border)] mb-4">
        <p className="text-xs text-[var(--muted)] mb-2">Essays &amp; Field Notes</p>
        <h1 className="font-serif-editorial text-3xl md:text-4xl font-medium text-[var(--ink)] mb-3">
          Blog
        </h1>
        <p className="font-serif-editorial text-base md:text-lg text-[var(--muted)] max-w-[60ch]">
          Notes on building small software tools, theatrical craft, and plain-text publishing.
        </p>
      </header>

      <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
        {posts.map((post) => (
          <a
            key={post.slug}
            href={`/blog/${post.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/blog/${post.slug}`);
            }}
            className="group py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8 hover:bg-[var(--surface)]/45 px-2 -mx-2 rounded transition-colors"
          >
            <time
              dateTime={post.pubDate}
              className="text-xs text-[var(--muted)] tabular-nums sm:w-32 shrink-0"
            >
              {formatEditorialDate(post.pubDate)}
            </time>

            <div className="min-w-0 flex-1">
              <h2 className="font-serif-editorial text-xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                {post.title}
              </h2>
              <p className="text-sm text-[var(--muted)] mt-1.5 leading-relaxed">
                {post.summary}
              </p>
              {post.tags.length > 0 && (
                <p className="text-xs text-[var(--muted)] mt-2">
                  {post.tags.join(' · ')}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-[var(--muted)] tabular-nums shrink-0">
              <span>{post.readTime}</span>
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
