# AGENTS

## Repository Organization

This repository is organized as a monorepo with several sub-packages:

- All shared functionality is defined in the sub-package `./package/common`.
- All functionality exclusive to the web frontend is contained in `./package/frontend`.
- All functionality exclusive to the backend is contained in `./package/backend`.
- All functionality exclusive to executables is contained in `./package/executable`.

## Scripts

In each sub-package, see the "scripts" section of `package.json` for all available scripts common for development.

When running NodeJS, always use `pnpm exec node`.

## Code Validation

After editing any source code, you must run `pnpm run validate`, which will run a collection of code validation tests. You must iteratively address these diagnostics and re-run `pnpm run validate` until all diagnostics have been addressed.

## Subpackage: frontend

### Mantine UI framework

This project relies mainly on the [Mantine](https://mantine.dev) UI framework which provides a comprehensive collection of react components. Use components from the installed "@mantine/*" packages.

#### Colors

For styles, you must _ALWAYS_ and _ONLY_ use Mantine UI colors. _NEVER_ use literal colors. All Mantine UI colors are defined by CSS variables of the form "mantine-color-*". This is for the sake of keeping the color scheme consistent and modular across the entire site. The following CSS variables are common colors you must prioritize using, as they are independent of color scheme:

```
--mantine-primary-color-contrast
--mantine-color-bright
--mantine-color-text
--mantine-color-body
--mantine-color-error
--mantine-color-success
--mantine-color-placeholder
--mantine-color-anchor
--mantine-color-default
--mantine-color-default-hover
--mantine-color-default-color
--mantine-color-default-border
--mantine-color-dimmed
--mantine-color-disabled
--mantine-color-disabled-color
--mantine-color-disabled-border
--mantine-color-dark-text
--mantine-color-dark-filled
--mantine-color-dark-filled-hover
--mantine-color-dark-light
--mantine-color-dark-light-hover
--mantine-color-dark-light-color
--mantine-color-dark-outline
--mantine-color-dark-outline-hover
```

### Vite and Vitest

This project uses Vite for bundling and Vitest (with Jest) for testing.

### Pages

All pages are defined in `*.page.tsx` files in `./packages/frontend/src/page`. Each page is a `.page.tsx` file that has a default export React component. If the page needs styling, then it must define its styles in a `.module.css` file and import that CSS module into the `.tsx` file, where the default import is a namespace called `classes`. See the existing pages at the filepaths `./packages/frontend/src/page/**/*.page.tsx` for examples.

### Components

All components are defined in `./packages/frontend/src/component`. Each component is a `.tsx` file that has a default export React component. If the component needs styling, then it must define its styles in a `.module.css` file and import that CSS module into the `.tsx` file, where the default import is a namespace called `classes`. See the existing components in `./packages/frontend/component` for examples.

Each component also has a an associated storybook `.story.tsx` file that shows a few ways that the component can be used and configured.

### Icons

Always use phosphor icons, provided by the "@phosphor-icons/react", when you need icons.
