import { ArrowLeft } from 'lucide-react';
import { formatEditorialDate, getAllBlogPosts } from '../lib/content';
import { ProseMarkdownRenderer } from './LiteraryRenderer';

interface BlogDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function BlogDetailPage({ slug, onNavigate }: BlogDetailPageProps) {
  const posts = getAllBlogPosts();
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <main className="max-w-[960px] mx-auto px-6 md:px-10 py-20">
        <p className="text-xs text-[var(--muted)] mb-2">404</p>
        <h1 className="font-serif-editorial text-3xl font-medium text-[var(--ink)] mb-4">
          Post not found
        </h1>
        <button
          type="button"
          onClick={() => onNavigate('/blog')}
          className="text-sm font-medium text-[var(--accent)] underline underline-offset-4 cursor-pointer"
        >
          Return to Blog →
        </button>
      </main>
    );
  }

  const currentIndex = posts.findIndex((item) => item.slug === slug);
  const nextPost = posts[(currentIndex + 1) % posts.length];

  return (
    <main className="max-w-[960px] mx-auto px-6 md:px-10 py-14">
      <button
        type="button"
        onClick={() => onNavigate('/blog')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)] mb-10 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>All posts</span>
      </button>

      <article>
        <header className="max-w-[65ch] pb-8 mb-10 border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)] mb-4 tabular-nums">
            <time dateTime={post.pubDate}>{formatEditorialDate(post.pubDate)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
            {post.tags.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span>{post.tags.join(' · ')}</span>
              </>
            )}
          </div>

          <h1 className="font-serif-editorial text-3xl md:text-[2.45rem] font-medium leading-[1.18] text-[var(--ink)] text-balance mb-4">
            {post.title}
          </h1>

          <p className="font-serif-editorial italic text-base md:text-lg text-[var(--muted)] leading-relaxed">
            {post.summary}
          </p>
        </header>

        <ProseMarkdownRenderer body={post.body} />

        {nextPost && nextPost.slug !== post.slug && (
          <footer className="max-w-[65ch] mt-16 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[var(--muted)] mb-1">Next essay</p>
              <a
                href={`/blog/${nextPost.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${nextPost.slug}`);
                }}
                className="font-serif-editorial text-lg font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
              >
                {nextPost.title} →
              </a>
            </div>
            <span className="text-xs text-[var(--muted)] tabular-nums">
              {formatEditorialDate(nextPost.pubDate)}
            </span>
          </footer>
        )}
      </article>
    </main>
  );
}
