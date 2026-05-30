/**
 * @vitest-environment jsdom
 */
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "./useTheme";

vi.mock("./useTheme", () => ({
  useTheme: vi.fn(),
}));

vi.mock("@primer/octicons-react", () => ({
  SunIcon: () => <svg data-testid="sun-icon" />,
  MoonIcon: () => <svg data-testid="moon-icon" />,
}));

describe("ThemeToggle", () => {
  const mockToggleTheme = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => cleanup());

  it("renders MoonIcon when theme is 'light'", () => {
    (useTheme as ReturnType<typeof vi.fn>).mockReturnValue({
      theme: "light",
      toggleTheme: mockToggleTheme,
    });
    render(<ThemeToggle />);
    expect(screen.getByTestId("moon-icon")).toBeInTheDocument();
    expect(screen.queryByTestId("sun-icon")).not.toBeInTheDocument();
  });

  it("renders SunIcon when theme is 'dark'", () => {
    (useTheme as ReturnType<typeof vi.fn>).mockReturnValue({
      theme: "dark",
      toggleTheme: mockToggleTheme,
    });
    render(<ThemeToggle />);
    expect(screen.getByTestId("sun-icon")).toBeInTheDocument();
    expect(screen.queryByTestId("moon-icon")).not.toBeInTheDocument();
  });

  it("calls toggleTheme when the button is clicked", () => {
    (useTheme as ReturnType<typeof vi.fn>).mockReturnValue({
      theme: "light",
      toggleTheme: mockToggleTheme,
    });
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Toggle theme" }));
    expect(mockToggleTheme).toHaveBeenCalledTimes(1);
  });

  it("renders a button with aria-label 'Toggle theme'", () => {
    (useTheme as ReturnType<typeof vi.fn>).mockReturnValue({
      theme: "light",
      toggleTheme: mockToggleTheme,
    });
    render(<ThemeToggle />);
    expect(
      screen.getByRole("button", { name: "Toggle theme" }),
    ).toBeInTheDocument();
  });
});
