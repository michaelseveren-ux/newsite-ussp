/**
 * Pre-owned aircraft listings, read from the Markdown files in src/content/aircraft.
 * Hidden listings are left out. Newest listings come first.
 */

import { getCollection, type CollectionEntry } from 'astro:content';
import type { Aircraft, AircraftType, FeaturedAircraft } from '../types/aircraft';

function toAircraft(entry: CollectionEntry<'aircraft'>): Aircraft {
  const d = entry.data;
  return {
    slug: entry.id,
    title: d.title,
    manufacturer: d.manufacturer,
    model: d.model,
    year: d.year,
    registration: d.registration,
    serialNumber: d.serialNumber,
    status: d.status,
    type: d.type,
    price: d.price,
    shortDescription: d.summary,
    fullDescription: entry.body ?? '',
    features: [],
    images: d.images.map((img) => ({ url: img.src, alt: img.alt, caption: img.caption })),
    specs: {},
    totalTime: d.stats.totalTime,
    engineTime: d.stats.engineTime,
    stats: d.stats,
    specGroups: d.specs,
    video: d.video,
    featured: d.featured,
    createdAt: d.listedDate.toISOString(),
  };
}

async function getAircraftList(): Promise<Aircraft[]> {
  const entries = await getCollection('aircraft', (e) => !e.data.hidden);
  return entries
    .sort((a, b) => b.data.listedDate.getTime() - a.data.listedDate.getTime())
    .map(toAircraft);
}

/** All visible listings, newest first. */
export async function getAllAircraft(): Promise<Aircraft[]> {
  return getAircraftList();
}

/** Up to three featured, unsold listings for the homepage. */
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

export async function getAircraftBySlug(slug: string): Promise<Aircraft | undefined> {
  const list = await getAircraftList();
  return list.find((a) => a.slug === slug);
}

export async function getManufacturers(): Promise<string[]> {
  const list = await getAircraftList();
  return [...new Set(list.map((a) => a.manufacturer))].sort();
}

export async function getAircraftTypes(): Promise<AircraftType[]> {
  const list = await getAircraftList();
  return [...new Set(list.map((a) => a.type))];
}
