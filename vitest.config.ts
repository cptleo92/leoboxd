import { defineConfig } from "vitest/config";

// Separate from vite.config.ts so tests don't load the Start/Nitro plugins.
export default defineConfig({
	resolve: { tsconfigPaths: true },
	test: {
		// Component tests opt into jsdom with a `@vitest-environment jsdom` comment.
		environment: "node",
		include: ["src/**/*.test.{ts,tsx}"],
		setupFiles: ["src/test/setup.ts"],
	},
});
