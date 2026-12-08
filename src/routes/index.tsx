import { Box, Container, Group, Text, Title } from "@mantine/core";
import {
	createFileRoute,
	type SearchSchemaInput,
	stripSearchParams,
} from "@tanstack/react-router";
import { MovieFilters } from "#/components/MovieFilters";
import { MovieGrid } from "#/components/MovieGrid";
import {
	DEFAULT_FILTERS,
	type MovieFilters as Filters,
	getMovies,
	SORT_OPTIONS,
} from "#/lib/movies";
import { MOVIE_GENRES } from "#/lib/tmdb/genres";
import classes from "./index.module.css";

/**
 * Parses URL search params into filters, falling back to defaults for anything
 * missing or invalid. `SearchSchemaInput` marks every param as optional for
 * links and navigation.
 */
function validateSearch(
	search: Partial<Record<keyof Filters, unknown>> & SearchSchemaInput,
): Filters {
	const genres = Array.isArray(search.genres)
		? search.genres.filter((id): id is number => Number.isInteger(id))
		: DEFAULT_FILTERS.genres;
	const sort =
		SORT_OPTIONS.find((option) => option === search.sort) ??
		DEFAULT_FILTERS.sort;
	const excludeLowVotes =
		typeof search.excludeLowVotes === "boolean"
			? search.excludeLowVotes
			: DEFAULT_FILTERS.excludeLowVotes;

	return { genres, sort, excludeLowVotes };
}

export const Route = createFileRoute("/")({
	validateSearch,
	// Keep the URL clean: params equal to their default are left out.
	search: { middlewares: [stripSearchParams(DEFAULT_FILTERS)] },
	component: Home,
});

function Home() {
	const filters = Route.useSearch();
	const navigate = Route.useNavigate();
	const movies = getMovies(filters);

	const setFilters = (next: Filters) =>
		navigate({ search: next, replace: true, resetScroll: false });

	return (
		<>
			<Box component="header" className={classes.header}>
				<Container size="xl" py="sm">
					<Group justify="space-between" align="center" gap="md">
						<Title order={1} className={classes.wordmark}>
							leoboxd
						</Title>
						<MovieFilters
							genres={MOVIE_GENRES}
							value={filters}
							onChange={(patch) => setFilters({ ...filters, ...patch })}
						/>
					</Group>
				</Container>
			</Box>

			<Container component="main" size="xl" py="lg">
				<Text size="sm" c="dimmed" mb="md" aria-live="polite">
					{movies.length} {movies.length === 1 ? "movie" : "movies"}
				</Text>
				<MovieGrid
					movies={movies}
					onResetFilters={() => setFilters(DEFAULT_FILTERS)}
				/>
			</Container>
		</>
	);
}
