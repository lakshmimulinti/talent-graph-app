export interface NodeData {
  id: string;
  name: string;
  label: 'User' | 'Job' | 'Skill' | 'Company';
  [key: string]: any;
}

export interface LinkData {
  source: string;
  target: string;
  type?: string;
}

export interface GraphResponse {
  nodes: NodeData[];
  links: LinkData[];
}

export interface SearchResult {
  candidate: { id: string; name: string; role: string };
  skill: { name: string };
}

export interface JobRecommendation {
  id: string;
  title: string;
  company: string;
  matchPercentage: number;
  skills: string[];
}

export type ActiveTab = 'dashboard' | 'graphExplorer' | 'organizations' | 'auditLogs';