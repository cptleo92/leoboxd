import { Checkbox, Group, MultiSelect, SegmentedControl } from "@mantine/core";
import { useHydrated } from "@tanstack/react-router";
import {
	type MovieFilters as Filters,
	MIN_VOTE_COUNT,
	type SortOption,
} from "#/lib/movies";
import type { Genre } from "#/lib/tmdb/types";

interface MovieFiltersProps {
	genres: Genre[];
	value: Filters;
	onChange: (patch: Partial<Filters>) => void;
}

const SORT_DATA: { value: SortOption; label: string }[] = [
	{ value: "popularity.desc", label: "Most popular" },
	{ value: "popularity.asc", label: "Least popular" },
];

export const MovieFilters = ({
	genres,
	value,
	onChange,
}: MovieFiltersProps) => {
	const genreData = genres.map((g) => ({ value: String(g.id), label: g.name }));
	// The server-rendered controls are visible before React has hydrated and
	// attached handlers. Clicks then only toggle the DOM, which React reverts
	// on hydration, so keep the controls disabled until they can respond.
	const disabled = !useHydrated();

	return (
		<Group gap="md" align="center" wrap="wrap">
			<MultiSelect
				aria-label="Filter by genre"
				placeholder={value.genres.length ? undefined : "All genres"}
				data={genreData}
				value={value.genres.map(String)}
				onChange={(ids) => onChange({ genres: ids.map(Number) })}
				searchable
				clearable
				hidePickedOptions
				nothingFoundMessage="No genres found"
				w={{ base: "100%", sm: 320 }}
				disabled={disabled}
			/>
			<SegmentedControl
				aria-label="Sort by popularity"
				data={SORT_DATA}
				value={value.sort}
				onChange={(sort) => onChange({ sort: sort as SortOption })}
				disabled={disabled}
			/>
			<Checkbox
				label={`Hide movies with fewer than ${MIN_VOTE_COUNT} votes`}
				checked={value.excludeLowVotes}
				onChange={(e) => onChange({ excludeLowVotes: e.currentTarget.checked })}
				disabled={disabled}
			/>
		</Group>
	);
};
