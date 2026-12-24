import type { BlogTag } from '@/types';

const TAG_STYLES: Record<BlogTag, string> = {
  dev: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  backend: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  frontend: 'bg-sky-50 text-sky-700 border-sky-200',
  career: 'bg-amber-50 text-amber-700 border-amber-200',
  tools: 'bg-purple-50 text-purple-700 border-purple-200',
  thoughts: 'bg-rose-50 text-rose-700 border-rose-200',
  tutorial: 'bg-teal-50 text-teal-700 border-teal-200',
};

const VARIANT_CLASSES = {
  card: {
    list: 'mb-3 flex flex-wrap gap-1.5',
    item: 'px-2 py-0.5 text-[10px]',
  },
  detail: {
    list: 'mb-4 flex flex-wrap gap-1.5',
    item: 'px-2.5 py-0.5 text-[11px]',
  },
} as const;

interface BlogTagListProps {
  tags: readonly BlogTag[];
  variant?: keyof typeof VARIANT_CLASSES;
  ariaLabel?: string;
}

export function BlogTagList({ tags, variant = 'card', ariaLabel = 'Blog tags' }: BlogTagListProps) {
  const classes = VARIANT_CLASSES[variant];

  return (
    <ul className={classes.list} aria-label={ariaLabel}>
      {tags.map((tag) => (
        <li
          key={tag}
          className={`border ${classes.item} font-mono uppercase tracking-widest ${TAG_STYLES[tag] ?? 'bg-card text-ink-soft border-ink/20'}`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
