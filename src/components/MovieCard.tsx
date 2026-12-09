import { AspectRatio, Card, Center, Group, Image, Text } from "@mantine/core";
import { useId, useState } from "react";
import { posterUrl } from "#/lib/tmdb/images";
import type { DiscoverMovie } from "#/lib/tmdb/types";
import classes from "./MovieCard.module.css";

const numberFormat = new Intl.NumberFormat("en-US");

const InfoIcon = () => (
	<svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true">
		<circle
			cx="12"
			cy="12"
			r="9"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
		/>
		<path
			d="M12 11v6M12 7.5v.01"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
		/>
	</svg>
);

export const MovieCard = ({ movie }: { movie: DiscoverMovie }) => {
	const [showOverview, setShowOverview] = useState(false);
	const overviewId = useId();
	const toggle = () => setShowOverview((shown) => !shown);

	const src = posterUrl(movie.poster_path);
	const year = movie.release_date?.slice(0, 4);
	const votes = `${numberFormat.format(movie.vote_count)} ${movie.vote_count === 1 ? "vote" : "votes"}`;

	return (
		<Card component="article" padding={0} className={classes.card}>
			<AspectRatio ratio={2 / 3}>
				{/*
				 * Clicking the poster opens the overview for pointer users; the
				 * corner button is the keyboard and screen reader control, and the
				 * only way to close it, so selecting or scrolling the overview text
				 * never flips the card back.
				 */}
				{/* biome-ignore lint/a11y/useKeyWithClickEvents: the button below handles keyboard toggling */}
				{/* biome-ignore lint/a11y/noStaticElementInteractions: mouse shortcut for the button below */}
				<div
					className={classes.faces}
					data-flipped={showOverview || undefined}
					onClick={showOverview ? undefined : toggle}
				>
					<div className={classes.poster} inert={showOverview}>
						{src ? (
							<Image
								src={src}
								alt={`Poster for ${movie.title}`}
								loading="lazy"
							/>
						) : (
							<Center className={classes.placeholder}>
								<Text size="sm" c="dimmed" ta="center" px="sm">
									No poster
								</Text>
							</Center>
						)}
					</div>

					<button
						type="button"
						className={classes.toggle}
						aria-pressed={showOverview}
						aria-controls={overviewId}
						aria-label={`Show overview of ${movie.title}`}
						onClick={(event) => {
							// The wrapper opens on click too; don't let it undo this one.
							event.stopPropagation();
							toggle();
						}}
					>
						<InfoIcon />
					</button>

					<section
						id={overviewId}
						className={classes.overview}
						inert={!showOverview}
						aria-label={`Overview of ${movie.title}`}
						// biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be focusable so keyboard users can scroll a long overview
						tabIndex={0}
					>
						{movie.overview ? (
							<Text size="sm">{movie.overview}</Text>
						) : (
							<Text size="sm" c="dimmed" fs="italic">
								No overview available
							</Text>
						)}
					</section>
				</div>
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
