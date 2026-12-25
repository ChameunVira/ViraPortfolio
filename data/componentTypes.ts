export type ComponentCategory = 'payment' | 'input' | 'feedback' | 'layout';
export type ComponentStatus = 'ready' | 'building';

export interface ComponentTechItem {
  id: string;
  name: string;
  icon: string;
}

export interface ComponentPropDoc {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export interface ComponentEventDoc {
  name: string;
  description: string;
}

export interface ComponentSnippet {
  id: string;
  label: string;
  filename: string;
  code: string;
}

export interface PortfolioComponentItem {
  slug: string;
  index: string;
  title: string;
  brandTag: string;
  subtitle: string;
  category: ComponentCategory;
  status: ComponentStatus;
  sourceProject?: string;
  techStack: ComponentTechItem[];
  version: string;
  highlights: string[];
  installCommands: {
    pnpm: string;
    npm: string;
    bun: string;
  };
  snippets: ComponentSnippet[];
  props: ComponentPropDoc[];
  events: ComponentEventDoc[];
  cssSnippet: string;
  accessibility: string[];
}

export const COMPONENT_CATEGORIES: { id: 'all' | ComponentCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'payment', label: 'Payment' },
  // { id: 'input', label: 'Input' },
  // { id: 'feedback', label: 'Feedback' },
  // { id: 'layout', label: 'Layout' },
];
