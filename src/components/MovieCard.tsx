import { AspectRatio, Card, Center, Group, Image, Text } from "@mantine/core";
import { posterUrl } from "#/lib/tmdb/images";
import type { DiscoverMovie } from "#/lib/tmdb/types";
import classes from "./MovieCard.module.css";

const numberFormat = new Intl.NumberFormat("en-US");

export const MovieCard = ({ movie }: { movie: DiscoverMovie }) => {
	const src = posterUrl(movie.poster_path);
	const year = movie.release_date?.slice(0, 4);
	const votes = `${numberFormat.format(movie.vote_count)} ${movie.vote_count === 1 ? "vote" : "votes"}`;

	return (
		<Card component="article" padding={0} className={classes.card}>
			<AspectRatio ratio={2 / 3} className={classes.poster}>
				{src ? (
					<Image src={src} alt={`Poster for ${movie.title}`} loading="lazy" />
				) : (
					<Center className={classes.placeholder}>
						<Text size="sm" c="dimmed" ta="center" px="sm">
							No poster
						</Text>
					</Center>
				)}
			</AspectRatio>

			<div className={classes.body}>
				<Text fw={600} size="sm" lineClamp={2} title={movie.title}>
					{movie.title}
				</Text>
				{year && (
					<Text size="xs" c="dimmed">
						{year}
					</Text>
				)}
				<Group gap={6} mt={6} wrap="nowrap">
					<Text
						size="sm"
						fw={700}
						className={classes.rating}
						aria-label={`Rated ${movie.vote_average.toFixed(1)} out of 10`}
					>
						★ {movie.vote_average.toFixed(1)}
					</Text>
					<Text size="xs" c="dimmed" truncate>
						{votes}
					</Text>
				</Group>
			</div>
		</Card>
	);
};
