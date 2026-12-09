import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Only jsdom tests render components; node tests have no window.
if (typeof window !== "undefined") {
	// Mantine reads color scheme and breakpoints through matchMedia, which jsdom lacks.
	window.matchMedia ??= (query: string) =>
		({
			matches: false,
			media: query,
			onchange: null,
			addListener: () => {},
			removeListener: () => {},
			addEventListener: () => {},
			removeEventListener: () => {},
			dispatchEvent: () => false,
		}) as MediaQueryList;

	afterEach(cleanup);
}
