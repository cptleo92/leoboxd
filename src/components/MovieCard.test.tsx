// @vitest-environment jsdom
import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import type { DiscoverMovie } from "#/lib/tmdb/types";
import { MovieCard } from "./MovieCard";

const movie: DiscoverMovie = {
	id: 1,
	title: "Puss in Boots: The Last Wish",
	overview: "Puss in Boots discovers he has one life left.",
	poster_path: "/poster.jpg",
	vote_average: 8.3,
	vote_count: 4200,
	release_date: "2022-12-07",
};

const renderCard = (overrides: Partial<DiscoverMovie> = {}) =>
	render(
		<MantineProvider>
			<MovieCard movie={{ ...movie, ...overrides }} />
		</MantineProvider>,
	);

/** Whether the element sits inside a face hidden with `inert`. */
const isHidden = (element: HTMLElement) => element.closest("[inert]") !== null;

const toggleButton = () =>
	screen.getByRole("button", { name: `Show overview of ${movie.title}` });

describe("MovieCard", () => {
	it("shows the poster and keeps the overview hidden at first", () => {
		renderCard();

		expect(isHidden(screen.getByAltText(`Poster for ${movie.title}`))).toBe(
			false,
		);
		expect(isHidden(screen.getByText(movie.overview))).toBe(true);
		expect(toggleButton().getAttribute("aria-pressed")).toBe("false");
	});

	it("swaps to the overview when the poster is clicked", async () => {
		const user = userEvent.setup();
		renderCard();
		const poster = screen.getByAltText(`Poster for ${movie.title}`);

		await user.click(poster);
		expect(isHidden(screen.getByText(movie.overview))).toBe(false);
		expect(isHidden(poster)).toBe(true);
		expect(toggleButton().getAttribute("aria-pressed")).toBe("true");
	});

	it("keeps the overview open when it is clicked, and closes from the button", async () => {
		const user = userEvent.setup();
		renderCard();
		const poster = screen.getByAltText(`Poster for ${movie.title}`);

		await user.click(poster);
		// Selecting text or dragging the scrollbar ends in a click here.
		await user.click(screen.getByText(movie.overview));
		await user.dblClick(screen.getByText(movie.overview));
		expect(isHidden(screen.getByText(movie.overview))).toBe(false);

		await user.click(toggleButton());
		expect(isHidden(poster)).toBe(false);
		expect(isHidden(screen.getByText(movie.overview))).toBe(true);
	});

	it("keeps the title and rating visible while the overview shows", async () => {
		const user = userEvent.setup();
		renderCard();

		await user.click(toggleButton());

		expect(isHidden(screen.getByText(movie.title))).toBe(false);
		expect(isHidden(screen.getByLabelText("Rated 8.3 out of 10"))).toBe(false);
	});

	it("toggles once per press of the corner button", async () => {
		const user = userEvent.setup();
		renderCard();

		await user.click(toggleButton());
		expect(toggleButton().getAttribute("aria-pressed")).toBe("true");
	});

	it("toggles from the keyboard with Enter and Space", async () => {
		const user = userEvent.setup();
		renderCard();

		await user.tab();
		expect(document.activeElement).toBe(toggleButton());

		await user.keyboard("{Enter}");
		expect(toggleButton().getAttribute("aria-pressed")).toBe("true");

		await user.keyboard(" ");
		expect(toggleButton().getAttribute("aria-pressed")).toBe("false");
	});

	it("lets keyboard users tab into the open overview to scroll it", async () => {
		const user = userEvent.setup();
		renderCard();
		const overview = screen.getByRole("region", {
			name: `Overview of ${movie.title}`,
			hidden: true,
		});

		// jsdom ignores `inert` in tab order, so only the open state is checked.
		await user.click(toggleButton());
		await user.tab();
		expect(document.activeElement).toBe(overview);
	});

	it("shows a fallback when the movie has no overview", async () => {
		const user = userEvent.setup();
		renderCard({ overview: "" });

		await user.click(toggleButton());

		expect(isHidden(screen.getByText("No overview available"))).toBe(false);
	});
});
