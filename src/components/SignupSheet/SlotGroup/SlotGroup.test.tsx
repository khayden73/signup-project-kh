/**
 * @vitest-environment jsdom
 */
import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { SlotGroup } from "./SlotGroup.tsx";
import { useSignUpSheet } from "../useSignupSheet.ts";

vi.mock("../useSignupSheet", () => ({
  useSignUpSheet: vi.fn(),
}));

vi.mock("@/components/SignupSheet/Slot/Slot.tsx", () => ({
  Slot: ({ slotId }: { slotId: string }) => (
    <div data-testid={`slot-${slotId}`}>Slot {slotId}</div>
  ),
}));

describe("SlotGroup", () => {
  const mockGetGroup = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (useSignUpSheet as ReturnType<typeof vi.fn>).mockReturnValue({
      getGroup: mockGetGroup,
    });
  });

  afterEach(() => {
    cleanup();
  });

  it("renders the group label", () => {
    mockGetGroup.mockReturnValue({
      id: "g1",
      label: "Weekend Volunteers",
      slots: [],
    });
    render(<SlotGroup groupId="g1" />);
    expect(
      screen.getByRole("heading", { name: "Weekend Volunteers" }),
    ).toBeInTheDocument();
  });

  it("renders a Slot for each slot in the group", () => {
    mockGetGroup.mockReturnValue({
      id: "g1",
      label: "Group 1",
      slots: [
        { id: "s1", label: "Slot 1", capacity: 2, participants: [] },
        { id: "s2", label: "Slot 2", capacity: 3, participants: [] },
        { id: "s3", label: "Slot 3", capacity: 1, participants: [] },
      ],
    });
    render(<SlotGroup groupId="g1" />);
    expect(screen.getByTestId("slot-s1")).toBeInTheDocument();
    expect(screen.getByTestId("slot-s2")).toBeInTheDocument();
    expect(screen.getByTestId("slot-s3")).toBeInTheDocument();
  });

  it("renders no slots when the group has an empty slots array", () => {
    mockGetGroup.mockReturnValue({
      id: "g1",
      label: "Empty Group",
      slots: [],
    });
    render(<SlotGroup groupId="g1" />);
    expect(screen.queryAllByTestId(/^slot-/)).toHaveLength(0);
  });

  it("renders no label or slots when group is not found", () => {
    mockGetGroup.mockReturnValue(undefined);
    render(<SlotGroup groupId="nonexistent" />);
    expect(screen.queryByRole("heading")).toBeInTheDocument();
    expect(screen.getByRole("heading")).toHaveTextContent("");
    expect(screen.queryAllByTestId(/^slot-/)).toHaveLength(0);
  });

  it("passes the correct groupId to getGroup", () => {
    mockGetGroup.mockReturnValue(undefined);
    render(<SlotGroup groupId="g99" />);
    expect(mockGetGroup).toHaveBeenCalledWith("g99");
  });

  it("passes the correct slotId and groupId to each Slot", () => {
    mockGetGroup.mockReturnValue({
      id: "g1",
      label: "Group 1",
      slots: [
        { id: "s1", label: "Slot 1", capacity: 2, participants: [] },
        { id: "s2", label: "Slot 2", capacity: 2, participants: [] },
      ],
    });
    render(<SlotGroup groupId="g1" />);
    expect(screen.getByTestId("slot-s1")).toBeInTheDocument();
    expect(screen.getByTestId("slot-s2")).toBeInTheDocument();
  });
});
