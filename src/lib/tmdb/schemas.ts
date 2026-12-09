import { z } from "zod";

/**
 * A movie from TMDB `GET /discover/movie`, trimmed to the fields the UI uses.
 * Zod strips everything else, which keeps the SSR payload small.
 */
export const movieSchema = z.object({
	id: z.number(),
	title: z.string(),
	// Shown on the back of the card. TMDB sends "" when it has none.
	overview: z.string().catch(""),
	poster_path: z.string().nullable(),
	vote_average: z.number(),
	vote_count: z.number(),
	// TMDB sends null or omits it for some unreleased or obscure titles.
	release_date: z.string().nullish(),
});

export const discoverResponseSchema = z.object({
	page: z.number(),
	// Drop malformed movies instead of failing the whole page over one of them.
	results: z.array(z.unknown()).transform((items) =>
		items.flatMap((item) => {
			const movie = movieSchema.safeParse(item);
			return movie.success ? [movie.data] : [];
		}),
	),
	total_pages: z.number(),
	total_results: z.number(),
});

export const genreSchema = z.object({
	id: z.number(),
	name: z.string(),
});

/** TMDB `GET /genre/movie/list`. */
export const genreListSchema = z.object({
	genres: z.array(genreSchema),
});
