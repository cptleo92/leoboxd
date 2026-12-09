import { z } from "zod";

export const SORT_OPTIONS = ["popularity.desc", "popularity.asc"] as const;
export type SortOption = (typeof SORT_OPTIONS)[number];

/** Minimum vote count when "exclude low votes" is checked. */
export const MIN_VOTE_COUNT = 50;

/**
 * Filter state, parsed from URL search params and validated again on the
 * server. Missing or invalid values fall back to their defaults.
 */
export const movieFiltersSchema = z.object({
	/** Genre ids; a movie must match ALL of them (TMDB `with_genres=a,b`). */
	genres: z.array(z.number().int()).catch([]),
	/** TMDB `sort_by`. */
	sort: z.enum(SORT_OPTIONS).catch("popularity.desc"),
	/** When true, maps to TMDB `vote_count.gte=MIN_VOTE_COUNT`. */
	excludeLowVotes: z.boolean().catch(false),
});

export type MovieFilters = z.infer<typeof movieFiltersSchema>;

export const DEFAULT_FILTERS: MovieFilters = movieFiltersSchema.parse({});

/** Maps filters to TMDB `GET /discover/movie` query params (page 1 only). */
export const toDiscoverQuery = (
	filters: MovieFilters,
): Record<string, string> => {
	const query: Record<string, string> = {
		sort_by: filters.sort,
		// defaults
		page: "1",
		include_adult: "false",
		include_video: "false",
		language: "en-US",
	};
	if (filters.genres.length > 0) {
		query.with_genres = filters.genres.join(",");
	}
	if (filters.excludeLowVotes) {
		query["vote_count.gte"] = String(MIN_VOTE_COUNT);
	}
	return query;
};
