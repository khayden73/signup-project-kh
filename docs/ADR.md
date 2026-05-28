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

Test files for the components will be co-located with the component files.

```shell
| MyComponent.tsx
| MyComponent.test.tsx
```

### Styling Setup

CSS modules will be used for styling components. A global CSS with CSS custom properties will be used to handle theming and other "configurable" styles.

Vite supports CSS modules out-of-the-box and allows for classes to be written in `kebab-case` but referenced in the code as `styles.camelCase`. (which is different from NextJS which may require extra type definitions to support it and doesn't support the `kebab-case` without modifying webpack css-loader configurations)

A global `tokens.css` file will be used for managing themes, spacing, fonts, etc.

Like test files, CSS module files will be co-located with the component file.

```shell
| MyComponent.tsx
| MyComponent.test.tsx
| MyComponent.module.css
```

## Component Organization

The composable components will be saved in `src/components/system`. These are typically the components that might be imported from a packaged design system.

Any additional UI components that may not be part of the "design system" may live in `sr/components/ui` and project-specific components will be in `src/components`.

## State Management

For the purposes of this project, a complex state management solution is not entirely necessary.

## UI and Design

Importing Github's free [OctoIcons React Icons library](https://github.com/primer/octicons/tree/main/lib/octicons_react) to use wherever icons are needed.

### Theming

Theme switching (light/dark mode) will be handled via a `Context Provider` pattern.




