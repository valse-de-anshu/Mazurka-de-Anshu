import type { BentoTile, TileCategory } from '../data/profile';

/**
 * Filter bento tiles by active category while keeping original editorial order.
 */
export function filterTiles(tiles: BentoTile[], category: TileCategory): BentoTile[] {
  if (category === 'all') {
    return tiles;
  }
  return tiles.filter((tile) => tile.categories.includes(category));
}

/**
 * Intentional, hole-free asymmetrical bento spans per active category.
 * On desktop (4 columns), every category packs cleanly with varied card silhouettes.
 */
const CATEGORY_SPAN_OVERRIDES: Partial<Record<TileCategory, Record<string, { desktop: string; mobile: string }>>> = {
  watch: {
    youtube: { desktop: 'md:col-span-2 md:row-span-2', mobile: 'col-span-2 row-span-2' },
    vinyl: { desktop: 'md:col-span-2 md:row-span-2', mobile: 'col-span-2 row-span-2' },
    discord: { desktop: 'md:col-span-2 md:row-span-1', mobile: 'col-span-2 row-span-1' },
    github: { desktop: 'md:col-span-2 md:row-span-1', mobile: 'col-span-2 row-span-1' },
  },
  social: {
    youtube: { desktop: 'md:col-span-2 md:row-span-2', mobile: 'col-span-2 row-span-2' },
    instagram: { desktop: 'md:col-span-2 md:row-span-1', mobile: 'col-span-2 row-span-2' },
    email: { desktop: 'md:col-span-2 md:row-span-1', mobile: 'col-span-2 row-span-1' },
    discord: { desktop: 'md:col-span-2 md:row-span-1', mobile: 'col-span-2 row-span-1' },
    x: { desktop: 'md:col-span-1 md:row-span-1', mobile: 'col-span-1 row-span-1' },
    pinterest: { desktop: 'md:col-span-1 md:row-span-1', mobile: 'col-span-1 row-span-1' },
  },
  vibe: {
    vinyl: { desktop: 'md:col-span-2 md:row-span-2', mobile: 'col-span-2 row-span-2' },
    polaroid: { desktop: 'md:col-span-1 md:row-span-2', mobile: 'col-span-1 row-span-2' },
    'solitude-crowd': { desktop: 'md:col-span-1 md:row-span-2', mobile: 'col-span-1 row-span-2' },
    instagram: { desktop: 'md:col-span-2 md:row-span-2', mobile: 'col-span-2 row-span-2' },
    note: { desktop: 'md:col-span-1 md:row-span-1', mobile: 'col-span-1 row-span-1' },
    pinterest: { desktop: 'md:col-span-1 md:row-span-1', mobile: 'col-span-1 row-span-1' },
    coffee: { desktop: 'md:col-span-1 md:row-span-1', mobile: 'col-span-1 row-span-1' },
    'solitude-vision': { desktop: 'md:col-span-1 md:row-span-1', mobile: 'col-span-1 row-span-1' },
    journal: { desktop: 'md:col-span-4 md:row-span-1', mobile: 'col-span-2 row-span-1' },
  },
};

export function getTileSpanClasses(tile: BentoTile, category: TileCategory): string {
  const override = CATEGORY_SPAN_OVERRIDES[category]?.[tile.id];
  if (override) {
    return `${override.mobile} ${override.desktop}`;
  }
  return `${tile.mobileSpan} ${tile.desktopSpan}`;
}

/**
 * Count how many tiles belong to each category for accessibility/state helpers.
 */
export function countTilesByCategory(tiles: BentoTile[]): Record<TileCategory, number> {
  const counts: Record<TileCategory, number> = {
    all: tiles.length,
    watch: 0,
    social: 0,
    vibe: 0,
  };

  for (const tile of tiles) {
    for (const cat of tile.categories) {
      counts[cat] += 1;
    }
  }

  return counts;
}

/**
 * Safely extract a clean display domain from an external link URL.
 */
export function extractDomain(rawUrl?: string): string {
  if (!rawUrl) return '';
  if (rawUrl.startsWith('mailto:')) {
    return rawUrl.slice('mailto:'.length);
  }
  try {
    const parsed = new URL(rawUrl);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return rawUrl;
  }
}

/**
 * Build a clean shareable label without exposing query noise.
 */
export function getShareText(name: string, handle: string): string {
  return `${name} (${handle}) — links & corners`;
}
