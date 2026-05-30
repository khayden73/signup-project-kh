/**
 * @vitest-environment jsdom
 */
import {
  render,
  screen,
  fireEvent,
  cleanup,
  act,
} from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { ThemeProvider } from "./ThemeProvider";
import { useTheme } from "./useTheme";

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute("data-theme");
});

function ThemeConsumer() {
  const { theme, toggleTheme } = useTheme();
  return (
    <>
      <span data-testid="theme">{theme}</span>
      <button onClick={toggleTheme}>Toggle</button>
    </>
  );
}

describe("ThemeProvider", () => {
  it("provides 'light' as the initial theme", () => {
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("theme")).toHaveTextContent("light");
  });

  it("sets data-theme attribute to 'light' on mount", () => {
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  });

  it("toggles theme from light to dark", () => {
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
    });
    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
  });

  it("updates data-theme attribute to 'dark' after toggle", () => {
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
    });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });

  it("toggles back to light from dark", () => {
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
    });
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
    });
    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  });

  it("renders children", () => {
    render(
      <ThemeProvider>
        <span data-testid="child">hello</span>
      </ThemeProvider>,
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
  });
});
