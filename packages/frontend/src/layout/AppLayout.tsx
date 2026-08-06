import ThemeToggle from "@/component/ThemeToggle";
import classes from "@/layout/AppLayout.module.css";
import { pages } from "@/meta";
import {
  Anchor,
  AppShell,
  Burger,
  Group,
  ScrollArea,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import packageInfo from "@/packageInfo.json";

/**
 * An article layout component.
 * @param props The component props.
 * @param props.title The title of the article.
 * @param props.children The children elements to render within the main content area.
 * @returns The rendered article layout component.
 */
export default function ArticleLayout(props: {
  title: string;
  children?: ReactNode;
}) {
  const [currentYear] = useState(() => new Date().getFullYear());

  const [mobileOpened, { toggle: toggleMobile }] = useDisclosure();
  const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(false);

  const location = useLocation();
  const currentPath = location.pathname;

  // Filter top-level pages: pages that do not have "/" in their names
  const topLevelPages = Object.values(pages)
    .filter((page) => !page.name.includes("/"))
    .sort((a, b) => {
      // Keep Home first, then sort others alphabetically
      if (a.name === "Home") return -1;
      if (b.name === "Home") return 1;
      return a.name.localeCompare(b.name);
    });

  return (
    <AppShell
      className={classes["layout"]}
      header={{ height: "60" }}
      footer={{ height: "60" }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { mobile: !mobileOpened, desktop: !desktopOpened },
      }}
    >
      <AppShell.Header className={classes["header"]}>
        <Group h="100%" p="sm" align="center" justify="space-between">
          <Group grow align="center">
            <Burger
              opened={mobileOpened}
              onClick={toggleMobile}
              hiddenFrom="sm"
              size="sm"
              aria-label="Toggle navigation"
            />
            <Burger
              opened={desktopOpened}
              onClick={toggleDesktop}
              visibleFrom="sm"
              size="sm"
              aria-label="Toggle navigation"
            />
            <Group grow>
              <Text>{props.title}</Text>
            </Group>
          </Group>
          <Group align="center">
            <ThemeToggle />
          </Group>
        </Group>
      </AppShell.Header>
      <AppShell.Footer>
        <Group h="100%" p="sm">
          <Text>
            {`${packageInfo.name} – ${packageInfo.author} ${currentYear}`}
          </Text>
        </Group>
      </AppShell.Footer>
      <AppShell.Navbar className={classes["navbar"]}>
        <AppShell.Section grow component={ScrollArea}>
          <Stack gap="0">
            {topLevelPages.map((page) => {
              // Standardize comparisons since /Home is equivalent to / in some contexts
              const isActive =
                currentPath === page.route ||
                (page.route === "/Home" && currentPath === "/");

              return (
                <Anchor
                  key={page.name}
                  component={Link}
                  to={page.route}
                  className={`${classes["nav-link"]} ${isActive ? classes["nav-link-active"] : ""}`}
                  data-text={page.name}
                  p="sm"
                >
                  <Text>{page.name}</Text>
                </Anchor>
              );
            })}
          </Stack>
        </AppShell.Section>
      </AppShell.Navbar>
      <AppShell.Main className={classes["main"]}>
        {props.children}
      </AppShell.Main>
    </AppShell>
  );
}
