/**
 * Category filter query helpers shared by the Work and Insights listing
 * routes. Only categories derived from visible items are accepted; anything
 * else (unknown, differently cased or hidden draft categories) falls back to
 * showing all items. No state is stored client-side.
 */
export function resolveActiveCategory(
  value: string | string[] | undefined,
  categories: readonly string[],
): string | null {
  const candidate = Array.isArray(value) ? value[0] : value;

  if (!candidate) {
    return null;
  }

  return categories.includes(candidate) ? candidate : null;
}

export function countItemsByCategory(
  items: readonly { category: string }[],
  categories: readonly string[],
): Record<string, number> {
  const counts: Record<string, number> = {};

  for (const category of categories) {
    counts[category] = items.filter((item) => item.category === category).length;
  }

  return counts;
}
