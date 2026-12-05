import { useState } from 'react';
import { Check, Rss } from 'lucide-react';
import { PODCAST_CONFIG } from '../config';

interface PodcastCardProps {
  onNavigate?: (path: string) => void;
  compact?: boolean;
}

export function PodcastCard({ onNavigate, compact = true }: PodcastCardProps) {
  const [email, setEmail] = useState(() => {
    try {
      return localStorage.getItem('sb-podcast-notify') || '';
    } catch {
      return '';
    }
  });
  const [subscribed, setSubscribed] = useState(() => {
    try {
      return Boolean(localStorage.getItem('sb-podcast-notify'));
    } catch {
      return false;
    }
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedRss, setCopiedRss] = useState(false);

  const handleCopyRss = async () => {
    try {
      await navigator.clipboard.writeText(PODCAST_CONFIG.feedPlaceholder);
      setCopiedRss(true);
      setTimeout(() => setCopiedRss(false), 2400);
    } catch {
      setCopiedRss(true);
      setTimeout(() => setCopiedRss(false), 2400);
    }
  };

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setSubscribed(true);
    try {
      localStorage.setItem('sb-podcast-notify', trimmed);
    } catch {
      // ignore storage failure
    }
  };

  const handleReset = () => {
    setSubscribed(false);
    setEmail('');
    try {
      localStorage.removeItem('sb-podcast-notify');
    } catch {
      // ignore
    }
  };

  return (
    <div className="border border-[var(--border)] bg-[var(--surface)]/55 rounded-lg p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 text-xs text-[var(--muted)] mb-2">
            <span>{PODCAST_CONFIG.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>{PODCAST_CONFIG.plannedCadence}</span>
          </div>

          <h3 className="font-serif-editorial text-2xl font-medium text-[var(--ink)] mb-2">
            {PODCAST_CONFIG.title}
          </h3>

          <p className="text-[15px] leading-relaxed text-[var(--muted)] mb-5">
            {PODCAST_CONFIG.premise}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyRss}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-md border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface)] text-xs font-medium text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedRss ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>RSS URL copied</span>
                </>
              ) : (
                <>
                  <Rss className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy RSS feed URL</span>
                </>
              )}
            </button>

            {compact && onNavigate && (
              <a
                href="/podcast"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/podcast');
                }}
                className="inline-flex items-center px-2 py-2 min-h-[40px] text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Show notes &amp; format →
              </a>
            )}
          </div>
        </div>

        {/* Minimalist static editorial acoustic motif + notify form */}
        <div className="md:w-72 shrink-0 flex flex-col justify-between gap-4">
          <div
            className="flex items-end gap-1.5 h-10 px-3 py-2 border border-[var(--border)] rounded-md bg-[var(--bg)]/70"
            aria-hidden="true"
          >
            {[38, 65, 48, 86, 54, 72, 92, 60, 44, 78, 52, 34, 68, 82, 46, 58, 36].map(
              (height, idx) => (
                <span
                  key={`bar-${idx}`}
                  className="flex-1 rounded-xs bg-[var(--muted)]/45"
                  style={{ height: `${height}%` }}
                />
              )
            )}
          </div>

          {subscribed ? (
            <div className="text-xs leading-relaxed text-[var(--ink)] bg-[var(--bg)] border border-[var(--border)] rounded-md px-3.5 py-2.5">
              <p className="font-medium">Saved for launch notice</p>
              <p className="text-[var(--muted)] mt-0.5 truncate">{email}</p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-1.5 text-[var(--accent)] underline underline-offset-2 cursor-pointer"
              >
                Use a different address
              </button>
            </div>
          ) : (
            <form onSubmit={handleNotifySubmit} noValidate className="space-y-2">
              <label
                htmlFor={compact ? 'podcast-email-home' : 'podcast-email-page'}
                className="block text-xs font-medium text-[var(--muted)]"
              >
                Notify me when Episode 01 drops
              </label>
              <div className="flex gap-2">
                <input
                  id={compact ? 'podcast-email-home' : 'podcast-email-page'}
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="reader@domain.com"
                  className="w-full min-w-0 px-3 py-2 min-h-[40px] text-xs rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 min-h-[40px] rounded-md bg-[var(--ink)] text-[var(--bg)] hover:opacity-90 text-xs font-medium transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Notify
                </button>
              </div>
              {errorMsg && (
                <p className="text-xs text-red-700 dark:text-red-400" role="alert">
                  {errorMsg}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
