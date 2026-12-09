import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_FILTERS } from "../movies";
import discoverFixture from "./__fixtures__/discover.json";
import { discoverMovies } from "./client.server";

const API_KEY = "test-key-123";
const fetchMock = vi.fn<typeof fetch>();

const respondWith = (body: unknown, status = 200) => {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), { status }),
	);
};

/** Query params of the URL passed to the most recent fetch call. */
const lastRequestParams = () => {
	const [url] = fetchMock.mock.lastCall ?? [];
	return Object.fromEntries(new URL(String(url)).searchParams);
};

beforeEach(() => {
	vi.stubGlobal("fetch", fetchMock);
	vi.stubEnv("TMDB_API_KEY", API_KEY);
});

afterEach(() => {
	fetchMock.mockReset();
	vi.unstubAllGlobals();
	vi.unstubAllEnvs();
});

describe("discoverMovies", () => {
	it("requests page 1 with the default filters", async () => {
		respondWith(discoverFixture);
		await discoverMovies(DEFAULT_FILTERS);

		expect(lastRequestParams()).toEqual({
			api_key: API_KEY,
			page: "1",
			include_adult: "false",
			include_video: "false",
			language: "en-US",
			sort_by: "popularity.desc",
		});
	});

	it("maps genres (AND), sort and the low-vote filter to TMDB params", async () => {
		respondWith(discoverFixture);
		await discoverMovies({
			genres: [28, 12],
			sort: "popularity.asc",
			excludeLowVotes: true,
		});

		expect(lastRequestParams()).toMatchObject({
			with_genres: "28,12",
			sort_by: "popularity.asc",
			"vote_count.gte": "50",
		});
	});

	it("returns movies trimmed to the fields the UI uses", async () => {
		respondWith(discoverFixture);
		const data = await discoverMovies(DEFAULT_FILTERS);

		expect(data.results).toHaveLength(discoverFixture.results.length);
		expect(Object.keys(data.results[0]).sort()).toEqual([
			"id",
			"overview",
			"poster_path",
			"release_date",
			"title",
			"vote_average",
			"vote_count",
		]);
	});

	it("fails with a setup hint when the API key is missing", async () => {
		vi.stubEnv("TMDB_API_KEY", "");

		await expect(discoverMovies(DEFAULT_FILTERS)).rejects.toThrow(
			/TMDB_API_KEY is not set/,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it.each([
		[401, /rejected the API key/],
		[429, /rate limit/],
		[500, /status 500/],
	])("maps HTTP %i to a readable error without leaking the key", async (status, message) => {
		respondWith({ status_message: "nope" }, status);
		const error = await discoverMovies(DEFAULT_FILTERS).catch((e) => e);

		expect(error.message).toMatch(message);
		expect(error.message).not.toContain(API_KEY);
	});

	it("drops malformed movies and keeps the rest", async () => {
		const [first, second, ...rest] = discoverFixture.results;
		respondWith({
			...discoverFixture,
			results: [
				{ ...first, release_date: null },
				{ ...second, title: undefined },
				...rest,
			],
		});
		const data = await discoverMovies(DEFAULT_FILTERS);

		expect(data.results).toHaveLength(discoverFixture.results.length - 1);
		expect(data.results[0]).toMatchObject({ id: first.id, release_date: null });
		expect(data.results.map((m) => m.id)).not.toContain(second.id);
	});

	it("falls back to an empty overview when TMDB omits it", async () => {
		const [first, ...rest] = discoverFixture.results;
		respondWith({
			...discoverFixture,
			results: [{ ...first, overview: undefined }, ...rest],
		});
		const data = await discoverMovies(DEFAULT_FILTERS);

		expect(data.results[0]).toMatchObject({ id: first.id, overview: "" });
	});

	it("maps a non-JSON body to a readable error", async () => {
		fetchMock.mockResolvedValueOnce(
			new Response("<html>Bad gateway</html>", { status: 200 }),
		);

		await expect(discoverMovies(DEFAULT_FILTERS)).rejects.toThrow(
			/TMDB sent an unreadable response/,
		);
	});

	it("rejects a response that doesn't match the expected shape", async () => {
		respondWith({ results: "not an array" });

		await expect(discoverMovies(DEFAULT_FILTERS)).rejects.toThrow(
			/Unexpected TMDB response shape/,
		);
	});
});
