/** A movie as returned by TMDB `GET /discover/movie`. */
export interface DiscoverMovie {
	adult: boolean;
	backdrop_path: string | null;
	genre_ids: number[];
	id: number;
	original_language: string;
	original_title: string;
	overview: string;
	popularity: number;
	poster_path: string | null;
	release_date: string;
	title: string;
	video: boolean;
	vote_average: number;
	vote_count: number;
}

export interface DiscoverResponse {
	page: number;
	results: DiscoverMovie[];
	total_pages: number;
	total_results: number;
}

/** A genre as returned by TMDB `GET /genre/movie/list`. */
export interface Genre {
	id: number;
	name: string;
}
