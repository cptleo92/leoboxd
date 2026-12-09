import babel from "@rolldown/plugin-babel";
import { devtools } from "@tanstack/devtools-vite";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";

import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, type Rolldown } from "vite";

const config = defineConfig({
	resolve: { tsconfigPaths: true },
	plugins: [
		devtools(),
		nitro({
			rollupConfig: {
				external: [/^@sentry\//],
				// "use client" directives in Mantine/TanStack are meaningless in the
				// server bundle; silence the per-file MODULE_LEVEL_DIRECTIVE noise.
				onwarn(
					warning: Rolldown.RolldownLog,
					warn: (w: Rolldown.RolldownLog) => void,
				) {
					if (warning.code === "MODULE_LEVEL_DIRECTIVE") return;
					warn(warning);
				},
			},
		}),
		tanstackStart(),
		viteReact(),
		babel({ presets: [reactCompilerPreset()] }),
	],
});

export default config;
