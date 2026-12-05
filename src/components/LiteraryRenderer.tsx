import React from 'react';
import type { WritingCategory } from '../lib/content';

function renderInlineMarkdown(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|(?<!\w)_[^_]+_(?!\w)|`[^`]+`|\[([^\]]+)\]\((https?:\/\/[^)]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold text-[var(--ink)]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (
      (token.startsWith('*') && token.endsWith('*')) ||
      (token.startsWith('_') && token.endsWith('_'))
    ) {
      nodes.push(
        <em key={`${keyPrefix}-i-${idx}`} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="font-mono-code text-[0.88em] px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (match[2] && match[3]) {
      nodes.push(
        <a
          key={`${keyPrefix}-a-${idx}`}
          href={match[3]}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--accent)] text-[var(--accent)] transition-colors"
        >
          {match[2]}
        </a>
      );
    }

    lastIndex = match.index + token.length;
    idx += 1;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function renderPlayTextSegment(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]|\([^)]+\))/g);
  return parts.map((part, idx) => {
    if (
      (part.startsWith('[') && part.endsWith(']')) ||
      (part.startsWith('(') && part.endsWith(')'))
    ) {
      return (
        <span key={`${keyPrefix}-dir-${idx}`} className="play-stage-direction">
          {part}
        </span>
      );
    }
    return (
      <React.Fragment key={`${keyPrefix}-txt-${idx}`}>
        {renderInlineMarkdown(part, `${keyPrefix}-in-${idx}`)}
      </React.Fragment>
    );
  });
}

export function LiteraryRenderer({
  body,
  category,
}: {
  body: string;
  category: WritingCategory;
}) {
  if (category === 'Poetry') {
    const stanzas = body.split(/\n{2,}/);
    return (
      <div className="literary-poetry text-[var(--ink)]">
        {stanzas.map((stanza, index) => (
          <div key={`stanza-${index}`} className="stanza-block">
            {stanza}
          </div>
        ))}
      </div>
    );
  }

  if (category === 'Play') {
    const blocks = body.split(/\n{2,}/);
    return (
      <div className="literary-play text-[var(--ink)]">
        {blocks.map((block, index) => {
          const trimmed = block.trim();
          if (!trimmed) return null;

          const headingMatch = trimmed.match(/^#{1,3}\s+(.*)$/);
          if (headingMatch) {
            const headingText = headingMatch[1].replace(/\*\*/g, '').trim();
            return (
              <h2
                key={`play-h-${index}`}
                className="font-sans-ui text-xs font-semibold tracking-widest uppercase text-[var(--muted)] mt-8 mb-3 pt-4 border-t border-[var(--border)] first:mt-0 first:pt-0 first:border-t-0"
              >
                {headingText}
              </h2>
            );
          }

          if (trimmed.startsWith('- ')) {
            return (
              <p key={`play-li-${index}`} className="play-dialogue-line pl-4">
                {renderInlineMarkdown(trimmed.slice(2), `play-li-${index}`)}
              </p>
            );
          }

          // Match either "MARA: line" or "**AMY** : line" or "**BETH:** line"
          const boldSpeakerMatch = trimmed.match(
            /^\*\*([A-Z][A-Z0-9\s.'-]{0,28}?)\s*:?\*\*\s*:?\s*([\s\S]*)$/
          );
          if (boldSpeakerMatch) {
            const character = boldSpeakerMatch[1].replace(/:$/, '').trim();
            const rest = boldSpeakerMatch[2];
            return (
              <p key={`play-block-${index}`} className="play-dialogue-line">
                <span className="play-character">{character}</span>
                <span className="mr-2 text-[var(--muted)]">:</span>
                {renderPlayTextSegment(rest, `play-${index}`)}
              </p>
            );
          }

          const speakerMatch = trimmed.match(/^([A-Z][A-Z0-9\s.'-]{1,28}):\s*([\s\S]*)$/);
          if (speakerMatch) {
            const character = speakerMatch[1].trim();
            const rest = speakerMatch[2];
            return (
              <p key={`play-block-${index}`} className="play-dialogue-line">
                <span className="play-character">{character}</span>
                <span className="mr-2 text-[var(--muted)]">:</span>
                {renderPlayTextSegment(rest, `play-${index}`)}
              </p>
            );
          }

          return (
            <p key={`play-block-${index}`} className="play-dialogue-line">
              {renderPlayTextSegment(trimmed, `play-${index}`)}
            </p>
          );
        })}
      </div>
    );
  }

  // Short Story
  const blocks = body.split(/\n{2,}/);
  return (
    <div className="literary-short-story text-[var(--ink)]">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (trimmed === '* * *' || trimmed === '***' || trimmed === '---') {
          return (
            <div
              key={`story-break-${index}`}
              className="my-8 text-center tracking-[0.45em] text-sm text-[var(--muted)] select-none"
              aria-hidden="true"
            >
              * * *
            </div>
          );
        }

        return (
          <p key={`story-p-${index}`} className="mb-5">
            {renderInlineMarkdown(trimmed, `story-${index}`)}
          </p>
        );
      })}
    </div>
  );
}

export function ProseMarkdownRenderer({ body }: { body: string }) {
  const blocks = body.split(/\n{2,}/);

  return (
    <div className="font-serif-editorial max-w-[65ch] text-[1.0625rem] leading-[1.78] text-[var(--ink)] space-y-5">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith('### ')) {
          return (
            <h3
              key={`prose-h3-${index}`}
              className="font-serif-editorial text-xl font-semibold text-[var(--ink)] pt-3"
            >
              {renderInlineMarkdown(trimmed.slice(4), `h3-${index}`)}
            </h3>
          );
        }

        if (trimmed.startsWith('## ')) {
          return (
            <h2
              key={`prose-h2-${index}`}
              className="font-serif-editorial text-2xl font-semibold text-[var(--ink)] pt-4"
            >
              {renderInlineMarkdown(trimmed.slice(3), `h2-${index}`)}
            </h2>
          );
        }

        if (trimmed.startsWith('> ')) {
          const quoteText = trimmed
            .split('\n')
            .map((l) => l.replace(/^>\s?/, ''))
            .join(' ');
          return (
            <blockquote
              key={`prose-q-${index}`}
              className="my-6 py-4 border-y border-[var(--border)] italic text-lg text-[var(--muted)]"
            >
              {renderInlineMarkdown(quoteText, `q-${index}`)}
            </blockquote>
          );
        }

        const lines = trimmed.split('\n');
        if (lines.every((line) => line.trim().startsWith('- '))) {
          return (
            <ul
              key={`prose-ul-${index}`}
              className="list-disc pl-6 space-y-2 text-[var(--ink)]"
            >
              {lines.map((line, liIdx) => (
                <li key={`prose-li-${index}-${liIdx}`}>
                  {renderInlineMarkdown(line.trim().slice(2), `li-${index}-${liIdx}`)}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={`prose-p-${index}`}>
            {renderInlineMarkdown(trimmed, `p-${index}`)}
          </p>
        );
      })}
    </div>
  );
}
