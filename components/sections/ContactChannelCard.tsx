import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { ContactChannel } from '@/types';

interface ContactChannelCardProps {
  channel: ContactChannel;
  isCopied: boolean;
  onCopy: (id: string, text: string) => void;
}

export function ContactChannelCard({ channel, isCopied, onCopy }: ContactChannelCardProps) {
  const Icon = channel.icon;

  return (
    <div className="group flex flex-col justify-between shadow bg-card p-4 transition-transform hover:-translate-y-0.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-mono-tag text-ink-soft">{channel.label}</span>
        {channel.copyValue ? (
          <button
            type="button"
            onClick={() => onCopy(channel.id, channel.copyValue!)}
            aria-label={`Copy ${channel.label.toLowerCase()}`}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1 border px-1.5 py-0.5 font-mono text-mono-tag transition-colors',
              isCopied
                ? 'border-pen bg-pen text-paper'
                : 'border-ink/40 bg-paper text-ink-soft hover:border-ink hover:text-ink',
            )}
          >
            {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            {isCopied ? 'Copied' : 'Copy'}
          </button>
        ) : null}
      </div>

      <a
        href={channel.href}
        target={channel.external ? '_blank' : undefined}
        rel={channel.external ? 'noopener noreferrer' : undefined}
        className="mt-4 inline-flex items-center justify-between gap-2 border-t border-dashed border-ink/30 pt-3 font-mono text-mono-tag text-ink group-hover:text-pen"
      >
        <span className="inline-flex min-w-0 items-center gap-2.5">
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{channel.value}</span>
        </span>
        {channel.external ? <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
      </a>
    </div>
  );
}
