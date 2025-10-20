import { Starship, BASE } from '../Constants';

export async function fetchStarships(
  page = 1,
): Promise<{ results: Starship[]; next: string | null }> {
  try {
    const res = await fetch(`${BASE}/starships/?page=${page}`);
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
  } catch (err) {
    // console.error('Error fetching starships:', err);
    throw new Error('Failed to fetch');
  }
}

export async function searchStarships(
  query: string,
  page = 1,
): Promise<{ results: Starship[]; next: string | null }> {
  try {
    const res = await fetch(
      `${BASE}/starships/?search=${encodeURIComponent(query)}&page=${page}`,
    );
    if (!res.ok) throw new Error('Failed to search');
    return res.json();
  } catch (err) {
    // console.error('Error fetching starships:', err);
    throw new Error('Failed to search');
  }
}
