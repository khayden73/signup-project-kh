# Signup Sheet Components Takehome

## by Keith Hayden

### Summary

A composable React component system for rendering and managing event sign-up sheets. 
Built with React 19, TypeScript, and Vite. 
It supports light and dark theming via CSS custom properties and accessibility best practices for keyboard navigation, color contrast and ARIA attributes. 
Includes a demo page showcasing the participant experience.

### The ADR

The ADR can be found at [docs/ADR.md](docs/ADR.md)

### Demo Page

Once running locally, you should see the demo page which includes a SignupSheet for an event that includes several groups of slots with participant names.

### How to run this project

This project is using the `pnpm` package manager _(see ADR for more)_.

If you don't already have it installed on your system, you can install it via `npm`

This project uses node version `>=25.1.0` and pnpm version `11.2.2`

```shell
$ npm install -g pnpm
```

Then install the dependencies and run the app

```shell
$ pnpm install
$ pnpm dev
```

visit http://localhost:5173/ in your browser

### Running tests

this project is using vitest which by default will run in watch mode.

```shell
# watch mode by default, 'q' to quit
$ pnpm test

# test single file
$ pnpm test src/path/to/file.test.tsx

# just run all tests once
$ pnpm test:run

# view test coverage report
$ pnpm test:coverage
```

### AI usage

For this project, it was stipulated that

> You may use AI tools for scaffolding, research, or tests.

As this was a fairly small codebase, I was able to scaffold and write the code for the components and logic without using AI tools.

I did use Claude for adding tests, but also had to dig into some of the test code to diagnose and fix failures.

### Some CSS things to make note of

I really tend to nerd out over CSS things. 
Using these techniques means less logic in the code to handle these things.

- use of container queries for responsiveness
- use of adjacent sibling and nth child selectors to give the badges alternating colors
