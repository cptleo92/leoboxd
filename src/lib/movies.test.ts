import { describe, expect, it } from "vitest";
import { DEFAULT_FILTERS, movieFiltersSchema } from "./movies";

describe("movieFiltersSchema", () => {
	it("falls back to defaults for missing or invalid URL params", () => {
		expect(movieFiltersSchema.parse({})).toEqual(DEFAULT_FILTERS);
		expect(
			movieFiltersSchema.parse({
				genres: "action",
				sort: "rating.desc",
				excludeLowVotes: "yes",
			}),
		).toEqual(DEFAULT_FILTERS);
	});
});
