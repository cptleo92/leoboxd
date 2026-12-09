import {
	Alert,
	Box,
	Button,
	Container,
	Group,
	Loader,
	Text,
	Title,
} from "@mantine/core";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import {
	createFileRoute,
	type ErrorComponentProps,
	stripSearchParams,
	useLocation,
	useRouter,
	useRouterState,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { MovieFilters } from "#/components/MovieFilters";
import { MovieGrid } from "#/components/MovieGrid";
import {
	DEFAULT_FILTERS,
	type MovieFilters as Filters,
	movieFiltersSchema,
} from "#/lib/movies";
import type { Genre } from "#/lib/tmdb/types";
import {
	discoverMoviesQueryOptions,
	genresQueryOptions,
} from "#/queries/movies";
import classes from "./index.module.css";

const numberFormat = new Intl.NumberFormat("en-US");

export const Route = createFileRoute("/")({
	validateSearch: movieFiltersSchema,
	// Keep the URL clean: params equal to their default are left out.
	search: { middlewares: [stripSearchParams(DEFAULT_FILTERS)] },
	loaderDeps: ({ search }) => search,
	// While new filters load, the router keeps the current grid on screen.
	loader: ({ context: { queryClient }, deps }) =>
		Promise.all([
			queryClient.query(genresQueryOptions()),
			queryClient.query(discoverMoviesQueryOptions(deps)),
		]),
	component: Home,
	errorComponent: HomeError,
});

function Layout({
	header,
	children,
}: {
	header?: ReactNode;
	children: ReactNode;
}) {
	return (
		<>
			<Box component="header" className={classes.header}>
				<Container size="xl" py="sm">
					<Group justify="space-between" align="center" gap="md">
						<Title order={1} className={classes.wordmark}>
							leoboxd
						</Title>
						{header}
					</Group>
				</Container>
			</Box>
			<Container component="main" size="xl" py="lg">
				{children}
			</Container>
		</>
	);
}

function useFilterNavigation() {
	// Filters being navigated to: updates as soon as a control changes, so the
	// controls respond instantly. Parsing restores defaults stripped from the URL.
	const pendingFilters = movieFiltersSchema.parse(
		useLocation({ select: (location) => location.search }),
	);
	const navigate = Route.useNavigate();
	const setFilters = (next: Filters) =>
		navigate({ search: next, replace: true, resetScroll: false });
	return { pendingFilters, setFilters };
}

function FiltersHeader({ genres }: { genres: Genre[] }) {
	const { pendingFilters, setFilters } = useFilterNavigation();
	return (
		<MovieFilters
			genres={genres}
			value={pendingFilters}
			// Build on the pending filters so quick successive changes all apply.
			onChange={(patch) => setFilters({ ...pendingFilters, ...patch })}
		/>
	);
}

function Home() {
	// Filters whose results are on screen: updates once the loader finishes.
	const filters = Route.useSearch();
	const { setFilters } = useFilterNavigation();
	const { data: genres } = useSuspenseQuery(genresQueryOptions());
	const { data } = useSuspenseQuery(discoverMoviesQueryOptions(filters));
	const movies = data.results;
	// True while the loader fetches results for new filters. The router keeps
	// the previous results on screen meanwhile, so we dim them instead.
	const isLoading = useRouterState({ select: (s) => s.isLoading });

	return (
		<Layout header={<FiltersHeader genres={genres} />}>
			<Group gap="xs" mb="md" align="center">
				<Text size="sm" c="dimmed" aria-live="polite">
					{numberFormat.format(data.total_results)}{" "}
					{data.total_results === 1 ? "movie" : "movies"}
					{data.total_results > movies.length && ` (showing ${movies.length})`}
				</Text>
				{isLoading && <Loader size="xs" aria-label="Loading movies" />}
			</Group>
			<div
				className={classes.results}
				data-loading={isLoading || undefined}
				aria-busy={isLoading}
			>
				<MovieGrid
					movies={movies}
					onResetFilters={() => setFilters(DEFAULT_FILTERS)}
				/>
			</div>
		</Layout>
	);
}

function HomeError({ error }: ErrorComponentProps) {
	const router = useRouter();
	const { setFilters } = useFilterNavigation();
	// Keep the filters usable so the user can leave a failing combination: the
	// error view resets once a navigation loads successfully. Genres are
	// usually cached; if they failed too, the genre picker is just empty.
	const { data: genres = [] } = useQuery({
		...genresQueryOptions(),
		retry: false,
	});
	const isLoading = useRouterState({ select: (s) => s.isLoading });

	return (
		<Layout header={<FiltersHeader genres={genres} />}>
			<Alert color="red" title="Couldn't load movies" maw={560} mx="auto">
				<Text size="sm" mb="sm">
					{error instanceof Error ? error.message : "Something went wrong."}
				</Text>
				<Group gap="xs">
					<Button
						variant="light"
						color="red"
						loading={isLoading}
						onClick={() => router.invalidate()}
					>
						Try again
					</Button>
					<Button
						variant="subtle"
						color="gray"
						disabled={isLoading}
						onClick={() => setFilters(DEFAULT_FILTERS)}
					>
						Clear filters
					</Button>
				</Group>
			</Alert>
		</Layout>
	);
}
