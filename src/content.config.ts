import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Pre-owned aircraft listings.
 * One Markdown file per aircraft in src/content/aircraft/. The file name becomes the URL:
 *   src/content/aircraft/2010-jabiru-j230-sp-n730j.md -> /aircraft-for-sale/2010-jabiru-j230-sp-n730j
 * The body of the file is the "Why This One" copy. See src/content/aircraft/_TEMPLATE.md.
 */
const aircraft = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/aircraft' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    manufacturer: z.string(),
    model: z.string(),
    registration: z.string().optional(),
    serialNumber: z.string().optional(),
    type: z
      .enum(['light-sport', 'experimental', 'ultralight', 'amphibious', 'gyroplane'])
      .default('light-sport'),

    // available | pending (shows "Contract Pending") | sold
    status: z.enum(['available', 'pending', 'sold']).default('available'),
    // Set to true to take a listing off the site without deleting its file
    hidden: z.boolean().default(false),
    // Show on the homepage "Featured Aircraft" section
    featured: z.boolean().default(false),
    listedDate: z.coerce.date(),

    price: z.number().optional(), // leave out for "Call for price"
    summary: z.string(),

    // The six headline figures under the title
    stats: z
      .object({
        totalTime: z.number().optional(),
        engineTime: z.number().optional(),
        lastAnnual: z.string().optional(),
        usefulLoad: z.string().optional(),
        fuelBurn: z.string().optional(),
        location: z.string().optional(),
      })
      .default({}),

    // Grouped bullet lists: Times & History, Avionics, Engine & Airframe, etc.
    specs: z.array(z.object({ group: z.string(), items: z.array(z.string()) })).default([]),

    // First image is the card and hero photo. src can be /images/aircraft/<listing>/photo.jpg
    images: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() }))
      .default([]),

    // YouTube link for the walkaround video
    video: z.string().url().optional(),
  }),
});

export const collections = { aircraft };
