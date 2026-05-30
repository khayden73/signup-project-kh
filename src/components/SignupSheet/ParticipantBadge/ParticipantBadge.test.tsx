/**
 * @vitest-environment jsdom
 */
import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { ParticipantBadge } from "./ParticipantBadge.tsx";

vi.mock("./ParticipantBadge.module.css", () => ({
  default: {
    participantBadge: "participantBadge",
    currentUser: "current-user",
  },
}));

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

  it("applies the current-user class when participant matches the current user", () => {
    render(<ParticipantBadge participant="You" />);
    expect(screen.getByText("You")).toHaveClass("current-user");
  });

  it("does not apply the current-user class for other participants", () => {
    render(<ParticipantBadge participant="Alice" />);
    expect(screen.getByText("Alice")).not.toHaveClass("current-user");
  });
});
