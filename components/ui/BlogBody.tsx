import type { BlogSection } from '@/types';

interface BlogBodyProps {
  sections: BlogSection[];
}

export function BlogBody({ sections }: BlogBodyProps) {
  return (
    <div className="space-y-6 font-sans text-body text-ink-soft">
      {sections.map((section, i) => {
        switch (section.type) {
          case 'paragraph':
            return (
              <p key={i} className="max-w-prose leading-relaxed">
                {section.content}
              </p>
            );

          case 'heading':
            return (
              <h2 key={i} className="font-hand text-hand-heading text-ink mt-10 first:mt-0">
                {section.content}
              </h2>
            );

          case 'list':
            return (
              <div key={i}>
                {section.content && <p className="mb-3 max-w-prose leading-relaxed">{section.content}</p>}
                <ul className="space-y-2.5 pl-1">
                  {section.items?.map((item, j) => (
                    <li key={j} className="flex gap-3 font-sans text-body-sm text-ink">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-pen" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );

          case 'code':
            return (
              <div key={i} className="relative overflow-hidden border-2 border-ink shadow-crisp-sm">
                {section.language && (
                  <div className="border-b border-ink/20 bg-ink px-4 py-1.5 font-mono text-mono-tag text-paper/70">
                    {section.language}
                  </div>
                )}
                <pre className="overflow-x-auto bg-ink/95 p-5 font-mono text-sm leading-relaxed text-paper/90">
                  <code>{section.content}</code>
                </pre>
              </div>
            );

          case 'quote':
            return (
              <blockquote
                key={i}
                className="relative border-l-4 border-pen bg-card pl-5 pr-4 py-4 font-hand text-hand-note text-ink shadow-crisp-sm"
              >
                <span className="absolute -top-3 -left-1 font-hand text-5xl text-pen/30 select-none" aria-hidden="true">
                  "
                </span>
                {section.content}
              </blockquote>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
