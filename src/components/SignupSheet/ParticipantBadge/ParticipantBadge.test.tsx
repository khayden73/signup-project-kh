/**
 * @vitest-environment jsdom
 */
import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { ParticipantBadge } from "./ParticipantBadge.tsx";

afterEach(() => cleanup());

describe("ParticipantBadge", () => {
  it("renders the participant name", () => {
    render(<ParticipantBadge participant="Alice" />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
  });

  it("renders as a span element", () => {
    const { container } = render(<ParticipantBadge participant="Bob" />);
    expect(container.firstChild?.nodeName).toBe("SPAN");
  });

  it("renders different participant names correctly", () => {
    render(<ParticipantBadge participant="Charlie Brown" />);
    expect(screen.getByText("Charlie Brown")).toBeInTheDocument();
  });
});
