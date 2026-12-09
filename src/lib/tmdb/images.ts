const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export type PosterSize = "w185" | "w342" | "w500" | "w780" | "original";

/** Builds a TMDB poster URL, or `null` if the movie has no poster. */
export const posterUrl = (
	path: string | null,
	size: PosterSize = "w342",
): string | null => {
	return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
};
