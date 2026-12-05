import React from 'react';

export interface PropDoc {
  name: string;
  type: string;
  defaultVal: string;
  description: string;
}

export interface CodeVariant {
  id: string;
  label: string;
  code: string;
}

export interface ComponentDocEntry {
  slug: string;
  name: string;
  figmaPage: string;
  category: 'Actions' | 'Inputs' | 'Selection' | 'Navigation' | 'Display' | 'Overlays' | 'Feedback' | 'Layout';
  summary: string;
  whenToUse: string;
  whenToUseList?: string[];
  whenNotToUse?: string[];
  importCode: string;
  usageCode: string;
  codeVariants?: CodeVariant[];
  tokensUsed: string[];
  props: PropDoc[];
  Preview: React.FC;
}
