import ThemeToggle from "@/component/ThemeToggle";
import classes from "@/layout/AppLayout.module.css";
import { pages } from "@/meta";
import packageInfo from "@/packageInfo.json";
import {
  Anchor,
  AppShell,
  Burger,
  getTreeExpandedState,
  Group,
  ScrollArea,
  Text,
  Tree,
  useTree,
  type RenderTreeNodePayload,
  type TreeNodeData,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  FileTextIcon,
  FolderOpenIcon,
  FolderSimpleIcon,
} from "@phosphor-icons/react";
import { useMemo, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

/**
 * An app layout component.
 * @param props The component props.
 * @param props.title The title of the app.
 * @param props.children The children elements to render within the main content area.
 * @returns The rendered app layout component.
 */
export default function AppLayout(props: {
  title: string;
  children?: ReactNode;
}) {
  const [currentYear] = useState(() => new Date().getFullYear());

  const [mobileOpened, { toggle: toggleMobile }] = useDisclosure();
  const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true);

  const location = useLocation();
  const currentRoute = location.pathname;

  const siteTreeData = useMemo<TreeNodeData[]>(() => {
    const root = Object.values(pages).reduce<TreeNodeData>(
      (rootNode, page) => {
        const parts = page.route.split("/").filter((part) => part !== "");

        let node: TreeNodeData = rootNode;
        for (let i = 0; i < parts.length; i++) {
          const part = parts[i]!;
          if (node.children === undefined) {
            node.hasChildren = true;
            node.children = [];
          }

          if (i === parts.length - 1) {
            node.children.push({
              label: (
                <Anchor component={Link} to={page.route}>
                  {part}
                </Anchor>
              ),
              value: part,
              nodeProps: {
                route: page.route,
              },
            });
          } else {
            if (
              node.children.find((child) => child.value === part) === undefined
            ) {
              node.children.push({
                label: <Text>{part}</Text>,
                value: part,
              });
            }
          }

          node = node.children.find((child) => child.value === part)!;
        }

        return rootNode;
      },
      {
        label: <Text>{packageInfo.name}</Text>,
        value: packageInfo.name,
      } satisfies TreeNodeData
    );

    return [root];
  }, []);

  const siteTreeController = useTree({
    initialExpandedState: getTreeExpandedState(siteTreeData, "*"),
  });

  console.log(siteTreeData);

  return (
    <AppShell
      className={classes["layout"]}
      header={{ height: "60" }}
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
            {/*<Group>
              <Text>{props.title}</Text>
            </Group>*/}
            <Text>{props.title}</Text>
          </Group>
          <Group align="center">
            <ThemeToggle />
          </Group>
        </Group>
      </AppShell.Header>
      {/*<AppShell.Footer>
        <Group h="100%" p="sm">
          <Text>
            {`${packageInfo.name} – ${packageInfo.author} ${currentYear}`}
          </Text>
        </Group>
      </AppShell.Footer>*/}
      <AppShell.Navbar className={classes["navbar"]}>
        <AppShell.Section p="sm" grow component={ScrollArea}>
          <Tree
            tree={siteTreeController}
            data={siteTreeData}
            withLines
            levelOffset="sm"
            renderNode={(payload) => (
              <SidebarTreeNode {...payload} currentRoute={currentRoute} />
            )}
          ></Tree>
        </AppShell.Section>
        <AppShell.Section>
          <Group p="sm">
            <Text>
              {`${packageInfo.name} – ${packageInfo.author} ${currentYear}`}
            </Text>
          </Group>
        </AppShell.Section>
      </AppShell.Navbar>
      <AppShell.Main className={classes["main"]}>
        {props.children}
      </AppShell.Main>
    </AppShell>
  );
}

/**
 * TODO
 * @param root0 TODO
 * @param root0.node TODO
 * @param root0.expanded TODO
 * @param root0.hasChildren TODO
 * @param root0.elementProps TODO
 * @param root0.currentRoute The current active route pathname.
 * @returns TODO
 */
function SidebarTreeNode({
  node,
  expanded,
  hasChildren,
  elementProps,
  currentRoute,
}: RenderTreeNodePayload & { currentRoute?: string }) {
  const isActive = node.nodeProps?.["route"] === currentRoute;

  return (
    <Group gap={6} {...elementProps}>
      {hasChildren ? (
        expanded ? (
          <FolderOpenIcon size={14} />
        ) : (
          <FolderSimpleIcon size={14} />
        )
      ) : (
        <FileTextIcon size={14} />
      )}
      <span className={isActive ? classes["nav-link-active"] : ""}>
        {node.label}
      </span>
    </Group>
  );
}
