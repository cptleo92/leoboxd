import sample from "#/data/sample-discover.json";
import type { DiscoverMovie, DiscoverResponse } from "./tmdb/types";

export const SORT_OPTIONS = ["popularity.desc", "popularity.asc"] as const;
export type SortOption = (typeof SORT_OPTIONS)[number];

/** Minimum vote count when "exclude low votes" is checked. */
export const MIN_VOTE_COUNT = 50;

export interface MovieFilters {
	/** Genre ids; a movie must match ALL of them (TMDB `with_genres=a,b`). */
	genres: number[];
	/** TMDB `sort_by`. */
	sort: SortOption;
	/** When true, maps to TMDB `vote_count.gte=MIN_VOTE_COUNT`. */
	excludeLowVotes: boolean;
}

export const DEFAULT_FILTERS: MovieFilters = {
	genres: [],
	sort: "popularity.desc",
	excludeLowVotes: false,
};

/**
 * Returns movies matching the filters.
 *
 * Stand-in: filters and sorts the sample `/discover/movie` response in memory.
 * Issue #2 replaces the body with a server-side TMDB call taking the same input.
 */
export function getMovies(filters: MovieFilters): DiscoverMovie[] {
	const { results } = sample as DiscoverResponse;
	const direction = filters.sort === "popularity.asc" ? 1 : -1;

	return results
		.filter((movie) =>
			filters.genres.every((id) => movie.genre_ids.includes(id)),
		)
		.filter(
			(movie) => !filters.excludeLowVotes || movie.vote_count >= MIN_VOTE_COUNT,
		)
		.sort((a, b) => direction * (a.popularity - b.popularity));
}
