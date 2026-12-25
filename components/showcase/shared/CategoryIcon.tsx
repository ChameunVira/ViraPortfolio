import {
  CircleDollarSign,
  CreditCard,
  GitCommitHorizontal,
  GraduationCap,
  LayoutGrid,
} from 'lucide-react';
import type { ComponentCategory } from '@/data/componentTypes';

interface CategoryIconProps {
  category: 'all' | ComponentCategory;
  className?: string;
}

export function CategoryIcon({ category, className = 'h-3.5 w-3.5 shrink-0' }: CategoryIconProps) {
  switch (category) {
    case 'payment':
      return <CreditCard className={className} aria-hidden="true" />;
    case 'input':
      return <CircleDollarSign className={className} aria-hidden="true" />;
    case 'feedback':
      return <GitCommitHorizontal className={className} aria-hidden="true" />;
    case 'layout':
      return <GraduationCap className={className} aria-hidden="true" />;
    default:
      return <LayoutGrid className={className} aria-hidden="true" />;
  }
}
