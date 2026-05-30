# Signup Sheet Components Takehome

## by Keith Hayden

### The ADR

The ADR can be found at [docs/ADR.md](docs/ADR.md)

### How to run this project

This project is using the `pnpm` package manager _(see ADR for more)_.

If you don't already have it installed on your system, you can install it via `npm`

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
```
