/**
 * @vitest-environment jsdom
 */
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Button } from "./Button";

afterEach(() => cleanup());

describe("Button", () => {
  it("renders children", () => {
    render(<Button onClick={() => {}}>Click me</Button>);
    expect(
      screen.getByRole("button", { name: "Click me" }),
    ).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handler = vi.fn();
    render(<Button onClick={handler}>Go</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("is disabled when disabled prop is true", () => {
    render(
      <Button onClick={() => {}} disabled>
        Save
      </Button>,
    );
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("is not disabled by default", () => {
    render(<Button onClick={() => {}}>Save</Button>);
    expect(screen.getByRole("button")).not.toBeDisabled();
  });

  it("does not call onClick when disabled", () => {
    const handler = vi.fn();
    render(
      <Button onClick={handler} disabled>
        Save
      </Button>,
    );
    fireEvent.click(screen.getByRole("button"));
    expect(handler).not.toHaveBeenCalled();
  });

  it("sets aria-label from ariaLabel prop", () => {
    render(
      <Button onClick={() => {}} ariaLabel="Close dialog">
        X
      </Button>,
    );
    expect(
      screen.getByRole("button", { name: "Close dialog" }),
    ).toBeInTheDocument();
  });

  it("applies a custom className", () => {
    render(
      <Button onClick={() => {}} className="my-class">
        Styled
      </Button>,
    );
    expect(screen.getByRole("button").className).toContain("my-class");
  });

  it("exposes Icon as a static property", () => {
    expect(Button.Icon).toBeDefined();
  });

  it("exposes Primary as a static property", () => {
    expect(Button.Primary).toBeDefined();
  });
});

describe("Button.Primary", () => {
  it("renders children", () => {
    render(<Button.Primary onClick={() => {}}>Submit</Button.Primary>);
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handler = vi.fn();
    render(<Button.Primary onClick={handler}>Submit</Button.Primary>);
    fireEvent.click(screen.getByRole("button"));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("is disabled when disabled prop is true", () => {
    render(
      <Button.Primary onClick={() => {}} disabled>
        Submit
      </Button.Primary>,
    );
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("includes the custom className in the rendered button", () => {
    render(
      <Button.Primary onClick={() => {}} className="extra">
        Submit
      </Button.Primary>,
    );
    expect(screen.getByRole("button").className).toContain("extra");
  });
});

describe("Button.Icon", () => {
  it("renders children", () => {
    render(
      <Button.Icon onClick={() => {}} ariaLabel="Toggle">
        <span>icon</span>
      </Button.Icon>,
    );
    expect(screen.getByRole("button", { name: "Toggle" })).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handler = vi.fn();
    render(
      <Button.Icon onClick={handler} ariaLabel="Toggle">
        <span>icon</span>
      </Button.Icon>,
    );
    fireEvent.click(screen.getByRole("button"));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("includes the custom className in the rendered button", () => {
    render(
      <Button.Icon onClick={() => {}} ariaLabel="Toggle" className="extra">
        <span>icon</span>
      </Button.Icon>,
    );
    expect(screen.getByRole("button").className).toContain("extra");
  });
});
