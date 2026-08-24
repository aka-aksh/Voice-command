import { LOCAL_PRODUCTS } from '../data/products';
import type { ParsedCommand, Product } from '../types';

export interface SearchFilterOptions {
  query?: string;
  brand?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  organic?: boolean;
}

export function searchLocalProducts(opts: SearchFilterOptions): Product[] {
  const query = opts.query?.toLowerCase().trim();
  const brand = opts.brand?.toLowerCase().trim();
  const category = opts.category?.toLowerCase().trim();

  return LOCAL_PRODUCTS.filter((product) => {
    // 1. Text Query (name or tags)
    if (query) {
      const matchName = product.name.toLowerCase().includes(query);
      const matchTag = product.tags.some((tag) => tag.toLowerCase().includes(query));
      const matchCat = product.category.toLowerCase().includes(query);
      if (!matchName && !matchTag && !matchCat) {
        return false;
      }
    }

    // 2. Brand
    if (brand && !product.brand.toLowerCase().includes(brand)) {
      return false;
    }

    // 3. Category
    if (category && product.category.toLowerCase() !== category) {
      return false;
    }

    // 4. Min Price
    if (opts.minPrice !== undefined && product.price < opts.minPrice) {
      return false;
    }

    // 5. Max Price
    if (opts.maxPrice !== undefined && product.price > opts.maxPrice) {
      return false;
    }

    // 6. Organic
    if (opts.organic && !product.organic) {
      return false;
    }

    return true;
  });
}

export function searchCatalogFromCommand(cmd: ParsedCommand): Product[] {
  return searchLocalProducts({
    query: cmd.item,
    brand: cmd.brand,
    minPrice: cmd.minPrice,
    maxPrice: cmd.maxPrice,
    organic: cmd.organic,
    category: cmd.category
  });
}

/**
 * Optional additive Open Food Facts query with guaranteed 2.5s timeout.
 * Always fails gracefully and returns an empty array on any failure.
 */
export async function searchOpenFoodFactsAdditive(query: string): Promise<Product[]> {
  if (!query || query.trim().length < 2) return [];

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2500);

  try {
    const encoded = encodeURIComponent(query.trim());
    const res = await fetch(
      `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encoded}&search_simple=1&action=process&json=1&page_size=5`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (!res.ok) return [];
    const data = await res.json();
    if (!data.products || !Array.isArray(data.products)) return [];

    return data.products
      .filter((p: { product_name?: string }) => p.product_name && p.product_name.trim().length > 0)
      .slice(0, 4)
      .map((p: { code?: string; product_name: string; brands?: string; categories_tags?: string[]; labels_tags?: string[] }, idx: number) => {
        const isOrganic = (p.labels_tags || []).some((l: string) => l.toLowerCase().includes('organic') || l.toLowerCase().includes('bio'));
        return {
          id: `off-${p.code || idx}`,
          name: p.product_name,
          brand: p.brands || 'Open Food Facts',
          category: 'Grocery',
          price: 120, // estimated price for external products
          unit: 'packs',
          tags: [query, 'open-food-facts'],
          organic: isOrganic,
          inStock: true
        };
      });
  } catch {
    // Silently fall back
    clearTimeout(timeoutId);
    return [];
  }
}
