import type { ImageMetadata } from 'astro';
import meta from '../data/photos.json';
import { captions } from '../data/photo-captions';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/**/*.webp', { eager: true });

const byName = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  byName.set(path.split('/').pop()!, mod.default);
}
const altByName = new Map<string, string>();
for (const m of meta) altByName.set(m.file.split('/').pop()!, m.alt);

export interface Photo { src: ImageMetadata; alt: string; name: string; caption?: string }

export function photo(name: string): Photo {
  const src = byName.get(name);
  if (!src) throw new Error(`Missing photo ${name}`);
  return { src, alt: altByName.get(name) ?? '', name };
}

/** All photos for a project, hero (-1) first, in number order. */
export function photosFor(prefix: string): Photo[] {
  const names = [...byName.keys()].filter((n) => new RegExp(`^${prefix}-\\d+\\.webp$`).test(n));
  names.sort((a, b) => Number(a.match(/-(\d+)\.webp$/)![1]) - Number(b.match(/-(\d+)\.webp$/)![1]));
  return names.map((n) => ({ ...photo(n), caption: captions[prefix]?.[Number(n.match(/-(\d+)\.webp$/)![1]) - 1] }));
}

export const heroFor = (prefix: string) => photosFor(prefix)[0];
