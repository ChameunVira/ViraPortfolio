import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import type { ReactNode } from 'react';

interface BackLinkProps {
  href: string;
  children: ReactNode;
}

export function BackLink({ href, children }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="group flex items-center font-hand text-3xl text-ink underline-offset-4 hover:underline"
    >
      <ChevronLeft size={24} className="group-hover:-translate-x-2 transition-transform duration-300" />
      {children}
    </Link>
  );
}
