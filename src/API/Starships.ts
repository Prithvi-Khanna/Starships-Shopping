import { Starship, BASE } from '../Constants';

export async function fetchStarships(
  skip = 1, // skips the number of items, not pages. So for 11th item, skip should be 10
): Promise<{
  products: Starship[];
  skip: number;
  total: number;
  limit: number;
}> {
  try {
    const res = await fetch(`${BASE}/products/?skip=${skip}&limit=10`);
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
  } catch (err) {
    console.error('Error fetching starships:', err);
    throw new Error('Failed to fetch');
  }
}

export async function searchStarships(
  query: string,
  page = 1,
): Promise<{ results: Starship[]; next: string | null }> {
  try {
    // DummyJSON supports product search at /products/search?q=...
    const res = await fetch(
      `${BASE}products/search?q=${encodeURIComponent(query)}&limit=20&skip=${(page - 1) * 20}`,
    );
    if (!res.ok) throw new Error('Failed to search');
    const json = await res.json();
    // normalize to { results, next }
    return { results: json.products ?? [], next: null };
  } catch (err) {
    // console.error('Error fetching starships:', err);
    throw new Error('Failed to search');
  }
}
