import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dir: string) => glob({ pattern: '**/*.md', base: `./src/content/${dir}` });

const people = defineCollection({
  loader: md('people'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    group: z.enum(['lead', 'student', 'alumni']),
    order: z.number().default(100),
    photo: z.string().optional(),
    topics: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

// Research themes. The file name (without .md) is the theme id.
const themes = defineCollection({
  loader: md('themes'),
  schema: z.object({ title: z.string(), order: z.number() }),
});

const projects = defineCollection({
  loader: md('projects'),
  schema: z.object({
    title: z.string(),
    theme: z.string(),
    order: z.number().default(100),
    image: z.string().optional(),
    wideImage: z.boolean().default(false), // true: image goes below the text, full width
    alt: z.string().default(''),
    caption: z.string().optional(),
    methods: z.array(z.string()).default([]),
    recent: z.boolean().default(false), // true: shown under Recent research
    papers: z.array(z.string()).default([]), // ids from publications.yaml
  }),
});

const publications = defineCollection({
  loader: file('./src/content/publications.yaml'),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    venue: z.string(),
    year: z.number(),
    theme: z.string(),
    url: z.string().optional(),
  }),
});

const courses = defineCollection({
  loader: file('./src/content/courses.yaml'),
  schema: z.object({
    title: z.string(),
    order: z.number().default(100),
    code: z.string().optional(),
    term: z.string().optional(),
    description: z.string().optional(),
    url: z.string().optional(),
  }),
});

const news = defineCollection({
  loader: md('news'),
  schema: z.object({
    title: z.string(),
    when: z.string().optional(), // shown on the page
    sort: z.string(), // YYYY-MM, only used for ordering
    images: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
  }),
});

export const collections = { people, themes, projects, publications, courses, news };
