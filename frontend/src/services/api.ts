import { GraphResponse, SearchResult } from '../types';

const API_BASE = 'https://talent-graph-app.onrender.com/api/graph';

export const fetchGraphData = async (): Promise<GraphResponse> => {
  const response = await fetch(`${API_BASE}/full`);

  if (!response.ok) {
    throw new Error(`Failed to fetch graph data: ${response.statusText}`);
  }

  return await response.json();
};

export const searchReferrals = async (
  userId: string,
  skill: string
): Promise<SearchResult[]> => {
  const response = await fetch(
    `${API_BASE}/search?userId=${encodeURIComponent(userId)}&skill=${encodeURIComponent(skill)}`
  );

  if (!response.ok) {
    throw new Error(`Failed to search referrals: ${response.statusText}`);
  }

  return await response.json();
};