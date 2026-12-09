import {
	Anchor,
	ColorSchemeScript,
	Container,
	MantineProvider,
	mantineHtmlProps,
	Text,
	Title,
} from "@mantine/core";
import mantineCss from "@mantine/core/styles.css?url";
import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import {
	createRootRouteWithContext,
	HeadContent,
	Link,
	Scripts,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import TanStackQueryDevtools from "../integrations/tanstack-query/devtools";

import appCss from "../styles.css?url";
import { theme } from "../theme";

interface MyRouterContext {
	queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "Leoboxd",
			},
		],
		links: [
			{
				rel: "stylesheet",
				href: mantineCss,
			},
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
	}),
	shellComponent: RootDocument,
	notFoundComponent: NotFound,
});

function NotFound() {
	return (
		<Container size="sm" py="xl">
			<Title order={2}>Page not found</Title>
			<Text c="dimmed" mt="xs">
				<Anchor component={Link} to="/">
					Back to movies
				</Anchor>
			</Text>
		</Container>
	);
}

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" {...mantineHtmlProps}>
			<head>
				<ColorSchemeScript defaultColorScheme="dark" />
				<HeadContent />
			</head>
			<body>
				<MantineProvider theme={theme} defaultColorScheme="dark">
					{children}
				</MantineProvider>
				<TanStackDevtools
					config={{
						position: "bottom-right",
					}}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
						TanStackQueryDevtools,
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
