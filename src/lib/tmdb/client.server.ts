import type { z } from "zod";
import { type MovieFilters, toDiscoverQuery } from "../movies";
import { discoverResponseSchema, genreListSchema } from "./schemas";

// Server-only (enforced by the .server.ts name): reads the API key.
//
// TMDB v3 only accepts this key as the api_key query param, so the key is in
// the request URL. Never log `url` or forward fetch errors: they can include it.

const BASE_URL = "https://api.themoviedb.org/3";
const TIMEOUT_MS = 8000;

export class TmdbError extends Error {
	constructor(
		message: string,
		readonly status?: number,
	) {
		super(message);
		this.name = "TmdbError";
	}
}

const getApiKey = (): string => {
	const key = process.env.TMDB_API_KEY;
	if (!key) {
		throw new TmdbError(
			"TMDB_API_KEY is not set. Copy .env.example to .env and add your TMDB API key.",
		);
	}
	return key;
};

const tmdbFetch = async <T extends z.ZodType>(
	path: string,
	query: Record<string, string>,
	schema: T,
): Promise<z.infer<T>> => {
	const url = new URL(`${BASE_URL}${path}`);
	for (const [name, value] of Object.entries(query)) {
		url.searchParams.set(name, value);
	}
	url.searchParams.set("api_key", getApiKey());

	let response: Response;
	try {
		response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
	} catch {
		throw new TmdbError(`Could not reach TMDB (${path}).`);
	}

	if (!response.ok) {
		if (response.status === 401) {
			throw new TmdbError(
				"TMDB rejected the API key. Check TMDB_API_KEY.",
				401,
			);
		}
		if (response.status === 429) {
			throw new TmdbError("TMDB rate limit hit. Try again shortly.", 429);
		}
		throw new TmdbError(
			`TMDB request failed with status ${response.status} (${path}).`,
			response.status,
		);
	}

	let body: unknown;
	try {
		body = await response.json();
	} catch {
		// Non-JSON body (e.g. a proxy's HTML error page) or the timeout fired
		// mid-download.
		throw new TmdbError(`TMDB sent an unreadable response (${path}).`);
	}

	const parsed = schema.safeParse(body);
	if (!parsed.success) {
		throw new TmdbError(`Unexpected TMDB response shape (${path}).`);
	}
	return parsed.data;
};

export const discoverMovies = (filters: MovieFilters) => {
	return tmdbFetch(
		"/discover/movie",
		toDiscoverQuery(filters),
		discoverResponseSchema,
	);
};

export const getMovieGenres = async () => {
	const { genres } = await tmdbFetch(
		"/genre/movie/list",
		{ language: "en-US" },
		genreListSchema,
	);
	return genres;
};
