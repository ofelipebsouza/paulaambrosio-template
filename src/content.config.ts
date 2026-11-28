import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const seoFields = {
	seoTitle: z.string().optional(),
	seoDescription: z.string().optional(),
};

const faqSchema = z.array(
	z.object({
		question: z.string().min(1),
		answer: z.string().min(1),
	}),
);

/** Per-entry CTA labels (the plan's red instruction markers, now real config). */
const ctaSchema = z
	.object({
		primary: z.string().min(1),
		secondary: z.string().min(1).optional(),
		secondaryHref: z.string().min(1).optional(),
		bannerTitle: z.string().min(1).optional(),
		bannerBody: z.string().min(1).optional(),
	})
	.optional();

const projectsCollection = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			draft: z.boolean().default(false),
			location: z.string().optional(),
			propertyType: z.string().optional(),
			projectType: z.string().optional(),
			year: z.number().int().optional(),
			services: z.array(z.string()).default([]),
			description: z.string().min(1),
			featuredImage: image(),
			imageAlt: z.string().optional(),
			heroImageCaption: z.string().optional(),
			gallery: z.array(image()).default([]),
			galleryAlt: z.array(z.string().trim().min(1)).default([]),
			// Gallery grouped by contiguous sector slices (render studies: Club Room / Living / Master).
			sectors: z.array(z.object({ name: z.string(), images: z.number().int().positive() })).default([]),
			credits: z.string().optional(),
			relatedServices: z.array(z.string()).default([]),
			relatedLocations: z.array(z.string()).default([]),
			...seoFields,
		}).superRefine(({ gallery, galleryAlt }, ctx) => {
			if (galleryAlt.length && (galleryAlt.length !== gallery.length || new Set(galleryAlt).size !== galleryAlt.length)) {
				ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['galleryAlt'], message: 'Provide one distinct description for every gallery image, in gallery order.' });
			}
		}),
});

const spacesCollection = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/spaces' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			draft: z.boolean().default(false),
			intro: z.string().min(1),
			heroImage: image(),
			heroAlt: z.string().optional(),
			// Editorial mix: photos curated by hand from several projects' galleries.
			// `project` is the source project id and renders as a credit link back to it.
			gallery: z
				.array(
					z.object({
						image: image(),
						alt: z.string().min(1),
						project: z.string().optional(),
					}),
				)
				.default([]),
			...seoFields,
		}),
});

const journalCollection = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/journal' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			draft: z.boolean().default(false),
			date: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			author: z.string().default('Paula Ambrosio'),
			category: z.string(),
			excerpt: z.string().min(1),
			featuredImage: image(),
			imageAlt: z.string().optional(),
			relatedServices: z.array(z.string()).default([]),
			relatedLocations: z.array(z.string()).default([]),
			relatedProjects: z.array(z.string()).default([]),
			faqs: faqSchema.default([]),
			canonical: z.string().url().optional(),
			...seoFields,
		}),
});

const servicesCollection = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			draft: z.boolean().default(false),
			introduction: z.string().min(1),
			heroSubheadline: z.string().optional(),
			featuredImage: image(),
			imageAlt: z.string().optional(),
			// Editorial mix: photos curated by hand from several projects' galleries.
			// `project` is the source project id and renders as a credit link back to it.
			gallery: z
				.array(
					z.object({
						image: image(),
						alt: z.string().min(1),
						project: z.string().optional(),
					}),
				)
				.default([]),
			faqs: faqSchema.default([]),
			ctas: ctaSchema,
			...seoFields,
		}),
});

const locationsCollection = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/locations' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			draft: z.boolean().default(false),
			introduction: z.string().min(1),
			heroSubheadline: z.string().optional(),
			heroTitle: z.string().optional(),
			featuredImage: image(),
			imageAlt: z.string().optional(),
			heroImageCaption: z.string().optional(),
			faqs: faqSchema.default([]),
			ctas: ctaSchema,
			...seoFields,
		}),
});

export const collections = {
	projects: projectsCollection,
	spaces: spacesCollection,
	journal: journalCollection,
	services: servicesCollection,
	locations: locationsCollection,
};
