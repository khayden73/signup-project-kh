# Architectural Decision Record

## Project foundation

### Package Manager

This project was created using `pnpm` due to its advantages over `npm`. Namely some of the built-in security features, but also because it is a faster alternative to `npm`

In light of recent news of high-profile npm packages like Tanstack being compromised by a malware worm, `pnpm`'s built-in defenses of "supply chain attacks" is a big plus.

### Frontend Build Tool

Vite seemed the best choice as it is lightweight and fairly frictionless setup.

Vite is built on ES modules vs CommonJS, which allows it to start up quicker, as well as CSS modules and has a fast Hot Module Replacement.

### Testing

Vitest is also a lighter, faster tool for unit testing, but has many similarities to those who've used jest.

Test files for the components are co-located with the component files.

### CI/CD pipeline and Code Quality

Github actions were created to run tests, formatting and linting on all pull requests, blocking merges on any that fail.

Pre-commit hooks were added to run the same tests, formatting and lint checks locally when committing changes. It can be skipped using the `--no-verify` flag.

A pull request template file was merged which has some questions and check lists when creating a PR.

_note: I did not implement task-list rules on PR's, but that's something that could be done, to force the PR author to review and check the boxes._

### Styling Setup

CSS modules are used for styling components. A `global` and `token` css files using custom properties to handle theming and other "configurable" styles.

Vite supports CSS modules out-of-the-box and allows for classes to be written in `kebab-case` but referenced in the code as `styles.camelCase`. (which is different from NextJS which may require extra type definitions to support it and doesn't support the `kebab-case` without modifying webpack css-loader configurations)

Like test files, CSS module files are co-located with the component file.

## Component Organization

The composable components are saved in `src/components/[FeatureName]` with subdirectories if they comprise multiple child components. These are typically the components that might be imported from a packaged design system.

Any additional UI components that may not be part of the feature but still part of a "design system" may live in `src/components/ui` and project-specific components are in `src/components`.

## UI and Design

Importing Github's free [OctIcons React Icons library](https://github.com/primer/octicons/tree/main/lib/octicons_react) to use wherever icons are needed.

