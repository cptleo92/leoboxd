import { createServerFn } from "@tanstack/react-start";
import { movieFiltersSchema } from "#/lib/movies";
import { discoverMovies, getMovieGenres } from "#/lib/tmdb/client.server";

/** Page 1 of TMDB `/discover/movie` for the given filters. */
export const getDiscoverMovies = createServerFn({ method: "GET" })
	.validator(movieFiltersSchema)
	.handler(({ data }) => discoverMovies(data));

/** TMDB's movie genre list. */
export const getGenres = createServerFn({ method: "GET" }).handler(() =>
	getMovieGenres(),
);
