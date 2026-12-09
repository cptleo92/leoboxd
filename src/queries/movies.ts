import { queryOptions } from "@tanstack/react-query";
import type { MovieFilters } from "#/lib/movies";
import { getDiscoverMovies, getGenres } from "#/server/movies";

export const discoverMoviesQueryOptions = (filters: MovieFilters) => {
	return queryOptions({
		queryKey: ["movies", "discover", filters],
		queryFn: () => getDiscoverMovies({ data: filters }),
		staleTime: 5 * 60 * 1000,
	});
};

export const genresQueryOptions = () => {
	return queryOptions({
		queryKey: ["genres"],
		queryFn: () => getGenres(),
		staleTime: Number.POSITIVE_INFINITY,
	});
};
