export interface NodeItem {
  id: string;
  label: string;
  name: string;
  [key: string]: any;
}

export interface RelationshipItem {
  source: string;
  target: string;
  type: string;
}

export interface GraphData {
  nodes: NodeItem[];
  links: RelationshipItem[];
}