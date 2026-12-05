import { ArrowLeft } from 'lucide-react';
import { PODCAST_CONFIG } from '../config';
import { PodcastCard } from './PodcastCard';

interface PodcastPageProps {
  onNavigate: (path: string) => void;
}

const PLANNED_SEGMENTS = [
  {
    number: '01',
    title: 'Desk & Workbench',
    description:
      'Ten minutes on the physical notebooks, plain-text editors, and tiny custom scripts a guest relies on daily.',
  },
  {
    number: '02',
    title: 'The Cut Line',
    description:
      'Dissecting one scene, stanza, or software feature that had to be thrown away so the finished work could breathe.',
  },
  {
    number: '03',
    title: 'Small Tools, Long Shelves',
    description:
      'How independent makers keep work alive across decades without chasing platform scale.',
  },
];

export function PodcastPage({ onNavigate }: PodcastPageProps) {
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
        <p className="text-xs text-[var(--muted)] mb-2">{PODCAST_CONFIG.kicker}</p>
        <h1 className="font-serif-editorial text-3xl md:text-4xl font-medium text-[var(--ink)] mb-3">
          {PODCAST_CONFIG.title}
        </h1>
        <p className="font-serif-editorial text-base md:text-lg text-[var(--muted)] max-w-[60ch] leading-relaxed">
          {PODCAST_CONFIG.premise}
        </p>
      </header>

      <PodcastCard compact={false} />

      <section className="mt-14">
        <h2 className="font-serif-editorial text-2xl font-medium text-[var(--ink)] mb-6">
          Planned Show Format
        </h2>
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {PLANNED_SEGMENTS.map((segment) => (
            <div
              key={segment.number}
              className="py-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8"
            >
              <span className="font-mono-code text-xs text-[var(--muted)] tabular-nums sm:w-16 shrink-0">
                {segment.number}.
              </span>
              <div>
                <h3 className="font-serif-editorial text-lg font-medium text-[var(--ink)]">
                  {segment.title}
                </h3>
                <p className="text-sm text-[var(--muted)] mt-1 leading-relaxed max-w-[60ch]">
                  {segment.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
