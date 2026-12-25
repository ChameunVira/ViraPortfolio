import { buildingComponents } from './componentItems/buildingComponents';
import { qrkitKhqrComponent } from './componentItems/qrkitKhqr';
import type { PortfolioComponentItem } from './componentTypes';

export { COMPONENT_CATEGORIES } from './componentTypes';
export type {
  ComponentCategory,
  ComponentEventDoc,
  ComponentPropDoc,
  ComponentSnippet,
  ComponentStatus,
  ComponentTechItem,
  PortfolioComponentItem,
} from './componentTypes';

export const portfolioComponents: PortfolioComponentItem[] = [
  qrkitKhqrComponent,
  ...buildingComponents,
];

export function getComponentBySlug(slug: string): PortfolioComponentItem | undefined {
  return portfolioComponents.find((item) => item.slug === slug);
}
