import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';

interface NextUpLinkProps {
  href: string;
  title: string;
  ariaLabel: string;
  className?: string;
}

export function NextUpLink({ href, title, ariaLabel, className }: NextUpLinkProps) {
  return (
    <nav aria-label={ariaLabel} className={cn('border-t border-ink pt-6', className)}>
      <Link
        href={href}
        className="group flex items-center font-hand text-3xl text-ink underline-offset-4 hover:underline"
      >
        next up: {title}{' '}
        <ChevronRight size={24} className="group-hover:translate-x-2 transition-transform duration-300" />
      </Link>
    </nav>
  );
}
