export type ViewState = 'home' | 'guide' | 'tools' | 'improver' | 'resources';

export enum ToolCategory {
  ALL = 'All',
  TEXT = 'Text & Writing',
  IMAGE = 'Image Gen',
  VIDEO = 'Video',
  CODING = 'Coding',
  AUDIO = 'Audio',
  INTEGRATION = 'Integration & APIs',
  PRODUCTIVITY = 'Productivity',
}

export interface AITool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  url: string;
  iconUrl?: string;
  isIntegrated?: boolean;
  pricing: 'Free' | 'Freemium' | 'Paid' | 'Open Source';
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  type: 'Guide' | 'Library' | 'Course' | 'Reference';
}

export interface PromptImprovementResult {
  improvedPrompt: string;
  explanation: string;
  keyChanges: string[];
}

export interface Chapter {
  id: string;
  title: string;
  subtitle: string;
  content: Array<{
    heading: string;
    text: string;
    basicPrompt?: string;
    expertPrompt?: string;
    tip?: string;
  }>;
  motivation: string;
  recommendedTools?: string[];
}