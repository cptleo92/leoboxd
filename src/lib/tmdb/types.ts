import type { z } from "zod";
import type {
	discoverResponseSchema,
	genreSchema,
	movieSchema,
} from "./schemas";

/** A movie as returned by TMDB `GET /discover/movie` (trimmed). */
export type DiscoverMovie = z.infer<typeof movieSchema>;

export type DiscoverResponse = z.infer<typeof discoverResponseSchema>;

/** A genre as returned by TMDB `GET /genre/movie/list`. */
export type Genre = z.infer<typeof genreSchema>;
