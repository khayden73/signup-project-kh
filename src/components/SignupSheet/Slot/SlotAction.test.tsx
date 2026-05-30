/**
 * @vitest-environment jsdom
 */

// testing pre-commit hooks

import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { SlotAction } from "./SlotAction.tsx";
import { useSignUpSheet } from "../useSignupSheet.ts";
import "@testing-library/jest-dom/vitest";

vi.mock("../useSignupSheet", () => ({
  useSignUpSheet: vi.fn(),
}));

describe("SlotAction", () => {
  const mockDispatch = vi.fn();
  const mockCurrentUser = { name: "John Doe" };
  const mockGetSlot = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (useSignUpSheet as any).mockReturnValue({
      getSlot: mockGetSlot,
      currentUser: mockCurrentUser,
      dispatch: mockDispatch,
    });
  });

  afterEach(() => {
    cleanup();
  });

  it("renders null if slot is not found", () => {
    mockGetSlot.mockReturnValue(undefined);
    const { container } = render(<SlotAction slotId="1" groupId="g1" />);
    expect(container.firstChild).toBeNull();
  });

  it("renders 'Sign up' button when slot is available", () => {
    mockGetSlot.mockReturnValue({
      id: "1",
      capacity: 10,
      participants: [],
      label: "Slot 1",
    });

    render(<SlotAction slotId="1" groupId="g1" />);

    // 2 spots remaining out of 4
    expect(
      screen.getByText("10 spots remaining out of 10"),
    ).toBeInTheDocument();
    const button = screen.getByRole("button", {
      name: /sign up for this slot/i,
    });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Sign up");
    expect(button).not.toBeDisabled();
  });

  it("renders 'Cancel' button when user is signed up", () => {
    mockGetSlot.mockReturnValue({
      id: "1",
      capacity: 10,
      participants: ["John Doe"],
      label: "Slot 1",
    });

    render(<SlotAction slotId="1" groupId="g1" />);

    expect(screen.getByText("9 spots remaining out of 10")).toBeInTheDocument();
    const button = screen.getByRole("button", {
      name: /cancel your sign up for this slot/i,
    });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Cancel");
    expect(button).not.toBeDisabled();
  });

  it("renders 'no spots left' and disabled button when slot is full", () => {
    mockGetSlot.mockReturnValue({
      id: "1",
      capacity: 1,
      participants: ["Jane Doe"],
      label: "Slot 1",
    });

    render(<SlotAction slotId="1" groupId="g1" />);

    expect(screen.getByText("no spots left")).toBeInTheDocument();
    const button = screen.getByRole("button", {
      name: /sign up for this slot/i,
    });
    expect(button).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  it("renders 'Cancel' button even if slot is full if user is signed up", () => {
    mockGetSlot.mockReturnValue({
      id: "1",
      capacity: 1,
      participants: ["John Doe"],
      label: "Slot 1",
    });

    render(<SlotAction slotId="1" groupId="g1" />);

    expect(screen.getByText("no spots left")).toBeInTheDocument();
    const button = screen.getByRole("button", {
      name: /cancel your sign up for this slot/i,
    });
    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();
    expect(button).toHaveTextContent("Cancel");
  });

  it("dispatches SIGN_UP action when Sign up button is clicked", () => {
    mockGetSlot.mockReturnValue({
      id: "1",
      capacity: 10,
      participants: [],
      label: "Slot 1",
    });

    render(<SlotAction slotId="1" groupId="g1" />);
    const button = screen.getByRole("button", {
      name: /sign up for this slot/i,
    });
    fireEvent.click(button);

    expect(mockDispatch).toHaveBeenCalledWith({
      type: "SIGN_UP",
      slotId: "1",
      participantName: "John Doe",
    });
  });

  it("dispatches CANCEL action when Cancel button is clicked", () => {
    mockGetSlot.mockReturnValue({
      id: "1",
      capacity: 10,
      participants: ["John Doe"],
      label: "Slot 1",
    });

    render(<SlotAction slotId="1" groupId="g1" />);
    const button = screen.getByRole("button", {
      name: /cancel your sign up for this slot/i,
    });
    fireEvent.click(button);

    expect(mockDispatch).toHaveBeenCalledWith({
      type: "CANCEL",
      slotId: "1",
      participantName: "John Doe",
    });
  });

  it("calls onSignUp with slotId and participantName when signing up", () => {
    const mockOnSignUp = vi.fn();
    mockGetSlot.mockReturnValue({
      id: "1",
      capacity: 10,
      participants: [],
      label: "Slot 1",
    });
    (useSignUpSheet as any).mockReturnValue({
      getSlot: mockGetSlot,
      currentUser: mockCurrentUser,
      dispatch: mockDispatch,
      onSignUp: mockOnSignUp,
    });

    render(<SlotAction slotId="1" groupId="g1" />);
    fireEvent.click(
      screen.getByRole("button", { name: /sign up for this slot/i }),
    );

    expect(mockOnSignUp).toHaveBeenCalledWith("1", "John Doe");
  });

  it("calls onCancel with slotId and participantName when cancelling", () => {
    const mockOnCancel = vi.fn();
    mockGetSlot.mockReturnValue({
      id: "1",
      capacity: 10,
      participants: ["John Doe"],
      label: "Slot 1",
    });
    (useSignUpSheet as any).mockReturnValue({
      getSlot: mockGetSlot,
      currentUser: mockCurrentUser,
      dispatch: mockDispatch,
      onCancel: mockOnCancel,
    });

    render(<SlotAction slotId="1" groupId="g1" />);
    fireEvent.click(
      screen.getByRole("button", {
        name: /cancel your sign up for this slot/i,
      }),
    );

    expect(mockOnCancel).toHaveBeenCalledWith("1", "John Doe");
  });

  it("does not throw when onSignUp is not provided", () => {
    mockGetSlot.mockReturnValue({
      id: "1",
      capacity: 10,
      participants: [],
      label: "Slot 1",
    });

    expect(() => {
      render(<SlotAction slotId="1" groupId="g1" />);
      fireEvent.click(
        screen.getByRole("button", { name: /sign up for this slot/i }),
      );
    }).not.toThrow();
  });

  it("does not throw when onCancel is not provided", () => {
    mockGetSlot.mockReturnValue({
      id: "1",
      capacity: 10,
      participants: ["John Doe"],
      label: "Slot 1",
    });

    expect(() => {
      render(<SlotAction slotId="1" groupId="g1" />);
      fireEvent.click(
        screen.getByRole("button", {
          name: /cancel your sign up for this slot/i,
        }),
      );
    }).not.toThrow();
  });
});
