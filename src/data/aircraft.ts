/**
 * Aircraft data layer: uses Sanity CMS when SANITY_PROJECT_ID and SANITY_DATASET are set,
 * otherwise falls back to static data below.
 */

import {
  isSanityConfigured,
  fetchAllAircraftFromSanity,
  fetchAircraftBySlugFromSanity,
} from '../lib/sanity';
import type { Aircraft, FeaturedAircraft } from '../types/aircraft';
import type { AircraftType } from '../types/aircraft';

export const aircraft: Aircraft[] = [
  // Sample listings removed Dec 2026. Real listings come from Sanity; this list is only a fallback when Sanity is not configured.
];

async function getAircraftList(): Promise<Aircraft[]> {
  if (isSanityConfigured()) {
    try {
      return await fetchAllAircraftFromSanity();
    } catch (e) {
      console.warn('Sanity fetch failed, using fallback aircraft data:', e);
      return aircraft;
    }
  }
  return aircraft;
}

/** Get all aircraft (from Sanity or static data). */
export async function getAllAircraft(): Promise<Aircraft[]> {
  return getAircraftList();
}

/** Get featured aircraft for homepage (from Sanity or static). */
export async function getFeaturedAircraft(): Promise<FeaturedAircraft[]> {
  const list = await getAircraftList();
  return list
    .filter((a) => a.featured && a.status !== 'sold')
    .slice(0, 3)
    .map((a) => ({
      slug: a.slug,
      title: a.title,
      shortDescription: a.shortDescription,
      image: a.images[0]?.url || '',
      status: a.status,
      price: a.price,
      type: a.type,
    }));
}

/** Get aircraft by slug (from Sanity or static). */
export async function getAircraftBySlug(slug: string): Promise<Aircraft | undefined> {
  if (isSanityConfigured()) {
    try {
      const doc = await fetchAircraftBySlugFromSanity(slug);
      return doc ?? undefined;
    } catch (e) {
      console.warn('Sanity fetch by slug failed, falling back to static:', e);
    }
  }
  return aircraft.find((a) => a.slug === slug);
}

/** Get all unique manufacturers (from current data source). */
export async function getManufacturers(): Promise<string[]> {
  const list = await getAircraftList();
  return [...new Set(list.map((a) => a.manufacturer))].sort();
}

/** Get all unique aircraft types (from current data source). */
export async function getAircraftTypes(): Promise<AircraftType[]> {
  const list = await getAircraftList();
  return [...new Set(list.map((a) => a.type))];
}
