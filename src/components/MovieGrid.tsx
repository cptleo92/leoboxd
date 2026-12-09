import { Button, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import type { DiscoverMovie } from "#/lib/tmdb/types";
import { MovieCard } from "./MovieCard";

interface MovieGridProps {
	movies: DiscoverMovie[];
	onResetFilters: () => void;
}

export const MovieGrid = ({ movies, onResetFilters }: MovieGridProps) => {
	if (movies.length === 0) {
		return (
			<Stack align="center" gap="xs" py={80}>
				<Title order={3}>No movies match these filters</Title>
				<Text c="dimmed">
					Try removing a genre or including low-vote movies.
				</Text>
				<Button variant="light" mt="sm" onClick={onResetFilters}>
					Reset filters
				</Button>
			</Stack>
		);
	}

	return (
		<SimpleGrid
			cols={{ base: 2, xs: 3, sm: 4, md: 5, lg: 6 }}
			spacing={{ base: "sm", sm: "md" }}
			verticalSpacing={{ base: "md", sm: "lg" }}
		>
			{movies.map((movie) => (
				<MovieCard key={movie.id} movie={movie} />
			))}
		</SimpleGrid>
	);
};
