import { COMPONENT_DOCS_PART_1 } from './componentDocsPart1';
import { COMPONENT_DOCS_PART_2 } from './componentDocsPart2';
import type { ComponentDocEntry } from './types';

export type { ComponentDocEntry, PropDoc } from './types';

export const ALL_COMPONENT_DOCS: ComponentDocEntry[] = [
  ...COMPONENT_DOCS_PART_1,
  ...COMPONENT_DOCS_PART_2,
];

export function getComponentDocBySlug(slug: string): ComponentDocEntry | undefined {
  return ALL_COMPONENT_DOCS.find((c) => c.slug === slug);
}
