import {
	Badge,
	Button,
	Card,
	Container,
	Group,
	Stack,
	Text,
	Title,
	useMantineColorScheme,
} from "@mantine/core";
import { useCounter } from "@mantine/hooks";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	const [count, { increment, reset }] = useCounter(0);
	const { colorScheme, toggleColorScheme } = useMantineColorScheme();

	return (
		<Container size="sm" py="xl">
			<Card withBorder shadow="sm" radius="md" padding="lg">
				<Stack>
					<Group justify="space-between">
						<Title order={2}>Mantine is working</Title>
						<Badge variant="light">{colorScheme}</Badge>
					</Group>
					<Text c="dimmed">
						This card uses Mantine components and hooks. Edit{" "}
						<code>src/routes/index.tsx</code> to get started.
					</Text>
					<Group>
						<Button onClick={increment}>Clicked {count} times</Button>
						<Button variant="default" onClick={reset}>
							Reset
						</Button>
						<Button variant="light" onClick={toggleColorScheme}>
							Toggle color scheme
						</Button>
					</Group>
				</Stack>
			</Card>
		</Container>
	);
}
