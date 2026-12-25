import type { ComponentTechItem } from '@/data/componentTypes';

interface TechIconListProps {
  items: ComponentTechItem[];
  variant?: 'compact' | 'labeled';
  label?: string;
}

export function TechIconList({
  items,
  variant = 'compact',
  label = 'Supported technologies',
}: TechIconListProps) {
  if (variant === 'labeled') {
    return (
      <ul aria-label={label} className="flex flex-wrap items-center gap-2">
        {items.map((tech) => (
          <li
            key={tech.id}
            className="inline-flex items-center gap-2 bg-card px-2.5 py-1.5 font-mono text-xs text-ink-soft"
          >
            <img
              src={tech.icon}
              alt=""
              aria-hidden="true"
              className="h-4 w-4 rounded-full bg-white object-contain p-0.5"
            />
            <span>{tech.name}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul aria-label={label} className="flex items-center -space-x-0.5">
      {items.map((tech) => (
        <li
          key={tech.id}
          title={tech.name}
          className="relative flex h-5 w-5 items-center justify-center rounded-full bg-white p-0.5 transition-transform hover:z-10 hover:-translate-y-0.5"
        >
          <img src={tech.icon} alt={tech.name} loading="lazy" className="h-full w-full object-contain" />
        </li>
      ))}
    </ul>
  );
}
