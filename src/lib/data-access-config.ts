const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export interface AppConfig {
  title: string;
}

export async function getTitle(): Promise<string> {
  const res = await fetch(`${API_BASE}/api/config`);
  if (!res.ok) throw new Error('Failed to fetch config');
  const data = (await res.json()) as AppConfig;
  return data.title;
}
