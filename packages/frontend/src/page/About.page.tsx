import AppLayout from "../layout/AppLayout";
import classes from "./About.module.css";
import {
  Badge,
  Card,
  Code,
  Container,
  Group,
  List,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import {
  CheckCircleIcon,
  CodeIcon,
  CpuIcon,
  DatabaseIcon,
  FoldersIcon,
  GearIcon,
  GlobeIcon,
  PaintBrushIcon,
  RocketLaunchIcon,
  StackIcon,
  TerminalWindowIcon,
  WrenchIcon,
} from "@phosphor-icons/react";

/**
 * The "About" page component providing an overview of the project architecture,
 * technology stack, and developer workflow.
 * @returns The rendered "About" page component.
 */
export default function About() {
  return (
    <AppLayout title={"About"}>
      <Container size="lg" py="xl">
        <Stack gap="xl">
          {/* Header Section */}
          <div>
            <Group gap="sm" align="center" mb="xs">
              <ThemeIcon variant="light" size="lg">
                <RocketLaunchIcon size={22} />
              </ThemeIcon>
              <Title order={1}>About This Project Template</Title>
            </Group>
            <Text size="md">
              A modern, type-safe fullstack monorepo template designed for
              building scalable React applications with optional backend API
              services and shared logic.
            </Text>
          </div>

          {/* Project Organization */}
          <Paper p="lg" radius="md" className={classes["card"]}>
            <Stack gap="md">
              <Group gap="sm">
                <ThemeIcon variant="light" size="md">
                  <FoldersIcon size={18} />
                </ThemeIcon>
                <Title order={2} size="h3">
                  Project Organization
                </Title>
              </Group>
              <Text size="sm">
                The repository is structured as a pnpm monorepo with cleanly
                separated sub-packages according to responsibility:
              </Text>

              <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
                <Card
                  padding="md"
                  radius="sm"
                  className={classes["featureBox"]}
                >
                  <Group justify="space-between" mb="xs">
                    <Text fw={600} size="sm">
                      packages/common
                    </Text>
                    <Badge variant="light">Shared Logic</Badge>
                  </Group>
                  <Text size="xs">
                    Contains shared domain logic, types, data schemas
                    (TypeBox/Zod), and utility functions accessible by all other
                    sub-packages.
                  </Text>
                </Card>

                <Card
                  padding="md"
                  radius="sm"
                  className={classes["featureBox"]}
                >
                  <Group justify="space-between" mb="xs">
                    <Text fw={600} size="sm">
                      packages/frontend
                    </Text>
                    <Badge variant="light">Web UI</Badge>
                  </Group>
                  <Text size="xs">
                    Single-page web client built with React 19, Mantine UI,
                    Vite, and React Router. Operates in standalone mode or
                    connected to backend APIs.
                  </Text>
                </Card>

                <Card
                  padding="md"
                  radius="sm"
                  className={classes["featureBox"]}
                >
                  <Group justify="space-between" mb="xs">
                    <Text fw={600} size="sm">
                      packages/backend
                    </Text>
                    <Badge variant="light">API Server</Badge>
                  </Group>
                  <Text size="xs">
                    Node.js server application powered by Hono, Drizzle ORM, and
                    SQLite (better-sqlite3) providing type-safe API endpoints.
                  </Text>
                </Card>

                <Card
                  padding="md"
                  radius="sm"
                  className={classes["featureBox"]}
                >
                  <Group justify="space-between" mb="xs">
                    <Text fw={600} size="sm">
                      packages/executable
                    </Text>
                    <Badge variant="light">CLI / Tools</Badge>
                  </Group>
                  <Text size="xs">
                    Standalone CLI executables and utility scripts built using
                    @optique/core and tsx for execution outside web contexts.
                  </Text>
                </Card>
              </SimpleGrid>

              <div>
                <Text fw={600} size="sm" mb="xs">
                  Execution Modes:
                </Text>
                <List spacing="xs" icon={<CheckCircleIcon size={16} />}>
                  <List.Item>
                    <Text size="sm">
                      <Code className={classes["commandCode"]}>
                        pnpm dev:static
                      </Code>
                      {
                        " – Launches the frontend Vite development server in static mode with mocked API fallback."
                      }
                    </Text>
                  </List.Item>
                  <List.Item>
                    <Text size="sm">
                      <Code className={classes["commandCode"]}>
                        pnpm dev:fullstack
                      </Code>
                      {
                        " – Builds and launches the backend server alongside the frontend for end-to-end fullstack development."
                      }
                    </Text>
                  </List.Item>
                </List>
              </div>
            </Stack>
          </Paper>

          {/* Tool Stack */}
          <Paper p="lg" radius="md" className={classes["card"]}>
            <Stack gap="md">
              <Group gap="sm">
                <ThemeIcon variant="light" size="md">
                  <StackIcon size={18} />
                </ThemeIcon>
                <Title order={2} size="h3">
                  Tool Stack
                </Title>
              </Group>

              <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
                <Card
                  padding="md"
                  radius="sm"
                  className={classes["featureBox"]}
                >
                  <Group gap="xs" mb="xs">
                    <CodeIcon size={18} />
                    <Text fw={600} size="sm">
                      TypeScript
                    </Text>
                  </Group>
                  <Text size="xs">
                    Full end-to-end type safety, strict mode, and native ES
                    modules (ESM) throughout the entire monorepo.
                  </Text>
                </Card>

                <Card
                  padding="md"
                  radius="sm"
                  className={classes["featureBox"]}
                >
                  <Group gap="xs" mb="xs">
                    <PaintBrushIcon size={18} />
                    <Text fw={600} size="sm">
                      Mantine UI v9
                    </Text>
                  </Group>
                  <Text size="xs">
                    Comprehensive UI library with PostCSS styling, CSS Modules,
                    and built-in theme support.
                  </Text>
                </Card>

                <Card
                  padding="md"
                  radius="sm"
                  className={classes["featureBox"]}
                >
                  <Group gap="xs" mb="xs">
                    <GlobeIcon size={18} />
                    <Text fw={600} size="sm">
                      React 19 & Vite
                    </Text>
                  </Group>
                  <Text size="xs">
                    Fast HMR development server and optimized production build
                    pipeline with React Router navigation.
                  </Text>
                </Card>

                <Card
                  padding="md"
                  radius="sm"
                  className={classes["featureBox"]}
                >
                  <Group gap="xs" mb="xs">
                    <CpuIcon size={18} />
                    <Text fw={600} size="sm">
                      Hono Framework
                    </Text>
                  </Group>
                  <Text size="xs">
                    Lightweight, high-performance web framework hosting API
                    routes via @hono/node-server.
                  </Text>
                </Card>

                <Card
                  padding="md"
                  radius="sm"
                  className={classes["featureBox"]}
                >
                  <Group gap="xs" mb="xs">
                    <DatabaseIcon size={18} />
                    <Text fw={600} size="sm">
                      Drizzle ORM & SQLite
                    </Text>
                  </Group>
                  <Text size="xs">
                    Type-safe database management, migrations with Drizzle Kit,
                    and fast local SQLite storage.
                  </Text>
                </Card>

                <Card
                  padding="md"
                  radius="sm"
                  className={classes["featureBox"]}
                >
                  <Group gap="xs" mb="xs">
                    <TerminalWindowIcon size={18} />
                    <Text fw={600} size="sm">
                      Phosphor Icons
                    </Text>
                  </Group>
                  <Text size="xs">
                    Flexible and consistent icon system provided by
                    @phosphor-icons/react.
                  </Text>
                </Card>
              </SimpleGrid>
            </Stack>
          </Paper>

          {/* Developer Tools */}
          <Paper p="lg" radius="md" className={classes["card"]}>
            <Stack gap="md">
              <Group gap="sm">
                <ThemeIcon variant="light" size="md">
                  <WrenchIcon size={18} />
                </ThemeIcon>
                <Title order={2} size="h3">
                  Developer Tools & Quality Assurance
                </Title>
              </Group>

              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                <Card
                  padding="md"
                  radius="sm"
                  className={classes["featureBox"]}
                >
                  <Group gap="xs" mb="xs">
                    <GearIcon size={18} />
                    <Text fw={600} size="sm">
                      Code Formatting & Linting
                    </Text>
                  </Group>
                  <Text size="xs">
                    Prettier for automated code formatting across all files,
                    ESLint with custom React/TypeScript rules, and Stylelint for
                    CSS modules.
                  </Text>
                </Card>

                <Card
                  padding="md"
                  radius="sm"
                  className={classes["featureBox"]}
                >
                  <Group gap="xs" mb="xs">
                    <CheckCircleIcon size={18} />
                    <Text fw={600} size="sm">
                      Automated Testing & Storybook
                    </Text>
                  </Group>
                  <Text size="xs">
                    Vitest unit tests, Storybook for component isolation and
                    visual testing, and type checking via tsc.
                  </Text>
                </Card>
              </SimpleGrid>

              <div>
                <Text fw={600} size="sm" mb="xs">
                  Validation Pipeline:
                </Text>
                <Text size="sm" mb="xs">
                  Run{" "}
                  <Code className={classes["commandCode"]}>
                    pnpm run validate
                  </Code>{" "}
                  from any package or root to execute format checking, linting,
                  typechecking, tests, and build verification across the
                  workspace.
                </Text>
              </div>
            </Stack>
          </Paper>
        </Stack>
      </Container>
    </AppLayout>
  );
}
