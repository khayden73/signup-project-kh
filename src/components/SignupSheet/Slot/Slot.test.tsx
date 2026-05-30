/**
 * @vitest-environment jsdom
 */
import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Slot } from "./Slot.tsx";
import { useSignUpSheet } from "../useSignupSheet.ts";

vi.mock("../useSignupSheet", () => ({
  useSignUpSheet: vi.fn(),
}));

vi.mock("@/components/SignupSheet/Slot/SlotAction.tsx", () => ({
  SlotAction: ({ slotId }: { slotId: string }) => (
    <button data-testid={`slot-action-${slotId}`}>Action</button>
  ),
}));

vi.mock(
  "@/components/SignupSheet/ParticipantBadge/ParticipantBadge.tsx",
  () => ({
    ParticipantBadge: ({ participant }: { participant: string }) => (
      <span data-testid="participant-badge">{participant}</span>
    ),
  }),
);

describe("Slot", () => {
  const mockGetSlot = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (useSignUpSheet as ReturnType<typeof vi.fn>).mockReturnValue({
      getSlot: mockGetSlot,
    });
  });

  afterEach(() => {
    cleanup();
  });

  it("renders an error message when slot is not found", () => {
    mockGetSlot.mockReturnValue(undefined);
    render(<Slot slotId="s1" groupId="g1" />);
    expect(screen.getByText("error")).toBeInTheDocument();
  });

  it("renders the slot label", () => {
    mockGetSlot.mockReturnValue({
      id: "s1",
      label: "Morning Shift",
      capacity: 5,
      participants: [],
    });
    render(<Slot slotId="s1" groupId="g1" />);
    expect(
      screen.getByRole("heading", { name: "Morning Shift" }),
    ).toBeInTheDocument();
  });

  it("renders SlotAction with the correct slotId", () => {
    mockGetSlot.mockReturnValue({
      id: "s1",
      label: "Slot 1",
      capacity: 5,
      participants: [],
    });
    render(<Slot slotId="s1" groupId="g1" />);
    expect(screen.getByTestId("slot-action-s1")).toBeInTheDocument();
  });

  it("renders a ParticipantBadge for each participant", () => {
    mockGetSlot.mockReturnValue({
      id: "s1",
      label: "Slot 1",
      capacity: 5,
      participants: ["Alice", "Bob", "Carol"],
    });
    render(<Slot slotId="s1" groupId="g1" />);
    const badges = screen.getAllByTestId("participant-badge");
    expect(badges).toHaveLength(3);
    expect(badges[0]).toHaveTextContent("Alice");
    expect(badges[1]).toHaveTextContent("Bob");
    expect(badges[2]).toHaveTextContent("Carol");
  });

  it("renders no participant badges when participants list is empty", () => {
    mockGetSlot.mockReturnValue({
      id: "s1",
      label: "Slot 1",
      capacity: 5,
      participants: [],
    });
    render(<Slot slotId="s1" groupId="g1" />);
    expect(screen.queryAllByTestId("participant-badge")).toHaveLength(0);
  });

  it("passes the correct slotId and groupId to getSlot", () => {
    mockGetSlot.mockReturnValue(undefined);
    render(<Slot slotId="s99" groupId="g42" />);
    expect(mockGetSlot).toHaveBeenCalledWith("s99", "g42");
  });
});
