/**
 * @vitest-environment jsdom
 */
import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { SignUpSheet } from "./SignUpSheet";
import { useSignUpSheet } from "./useSignupSheet";
import type { SignUpSheetData, CurrentUserData } from "@/types";

vi.mock("./SlotGroup", () => ({
  SlotGroup: ({ groupId }: { groupId: string }) => (
    <div data-testid={`slot-group-${groupId}`}>SlotGroup {groupId}</div>
  ),
}));

vi.mock("./Slot", () => ({
  Slot: ({ slotId }: { slotId: string }) => (
    <div data-testid={`slot-${slotId}`}>Slot {slotId}</div>
  ),
}));

vi.mock("./Header", () => ({
  Header: () => <div data-testid="header">Header</div>,
}));

const sheetData: SignUpSheetData = {
  title: "Volunteer Sheet",
  description: "Sign up for a shift",
  slotGroups: [
    {
      id: "g1",
      label: "Morning",
      slots: [
        { id: "s1", label: "9am", capacity: 3, participants: [] },
        { id: "s2", label: "10am", capacity: 3, participants: ["Alice"] },
      ],
    },
  ],
};

const currentUser: CurrentUserData = { name: "Bob" };

afterEach(() => cleanup());

describe("SignUpSheet", () => {
  describe("context provisioning", () => {
    it("provides state with title and description from data prop", () => {
      let capturedContext: ReturnType<typeof useSignUpSheet> | null = null;

      function ContextCapture() {
        capturedContext = useSignUpSheet();
        return null;
      }

      render(
        <SignUpSheet data={sheetData} currentUser={currentUser}>
          <ContextCapture />
        </SignUpSheet>,
      );

      expect(capturedContext!.state.title).toBe("Volunteer Sheet");
      expect(capturedContext!.state.description).toBe("Sign up for a shift");
    });

    it("provides currentUser from prop", () => {
      let capturedContext: ReturnType<typeof useSignUpSheet> | null = null;

      function ContextCapture() {
        capturedContext = useSignUpSheet();
        return null;
      }

      render(
        <SignUpSheet data={sheetData} currentUser={currentUser}>
          <ContextCapture />
        </SignUpSheet>,
      );

      expect(capturedContext!.currentUser).toEqual({ name: "Bob" });
    });

    it("provides a dispatch function", () => {
      let capturedContext: ReturnType<typeof useSignUpSheet> | null = null;

      function ContextCapture() {
        capturedContext = useSignUpSheet();
        return null;
      }

      render(
        <SignUpSheet data={sheetData} currentUser={currentUser}>
          <ContextCapture />
        </SignUpSheet>,
      );

      expect(typeof capturedContext!.dispatch).toBe("function");
    });
  });

  describe("getGroup", () => {
    it("returns the matching group by id", () => {
      let capturedContext: ReturnType<typeof useSignUpSheet> | null = null;

      function ContextCapture() {
        capturedContext = useSignUpSheet();
        return null;
      }

      render(
        <SignUpSheet data={sheetData} currentUser={currentUser}>
          <ContextCapture />
        </SignUpSheet>,
      );

      const group = capturedContext!.getGroup("g1");
      expect(group).toBeDefined();
      expect(group!.label).toBe("Morning");
    });

    it("returns undefined for an unknown groupId", () => {
      let capturedContext: ReturnType<typeof useSignUpSheet> | null = null;

      function ContextCapture() {
        capturedContext = useSignUpSheet();
        return null;
      }

      render(
        <SignUpSheet data={sheetData} currentUser={currentUser}>
          <ContextCapture />
        </SignUpSheet>,
      );

      expect(capturedContext!.getGroup("nope")).toBeUndefined();
    });
  });

  describe("getSlot", () => {
    it("returns the matching slot by slotId and groupId", () => {
      let capturedContext: ReturnType<typeof useSignUpSheet> | null = null;

      function ContextCapture() {
        capturedContext = useSignUpSheet();
        return null;
      }

      render(
        <SignUpSheet data={sheetData} currentUser={currentUser}>
          <ContextCapture />
        </SignUpSheet>,
      );

      const slot = capturedContext!.getSlot("s2", "g1");
      expect(slot).toBeDefined();
      expect(slot!.label).toBe("10am");
      expect(slot!.participants).toEqual(["Alice"]);
    });

    it("returns undefined for an unknown slotId", () => {
      let capturedContext: ReturnType<typeof useSignUpSheet> | null = null;

      function ContextCapture() {
        capturedContext = useSignUpSheet();
        return null;
      }

      render(
        <SignUpSheet data={sheetData} currentUser={currentUser}>
          <ContextCapture />
        </SignUpSheet>,
      );

      expect(capturedContext!.getSlot("nope", "g1")).toBeUndefined();
    });

    it("returns undefined for an unknown groupId", () => {
      let capturedContext: ReturnType<typeof useSignUpSheet> | null = null;

      function ContextCapture() {
        capturedContext = useSignUpSheet();
        return null;
      }

      render(
        <SignUpSheet data={sheetData} currentUser={currentUser}>
          <ContextCapture />
        </SignUpSheet>,
      );

      expect(capturedContext!.getSlot("s1", "nope")).toBeUndefined();
    });
  });

  describe("rendering", () => {
    it("renders children inside the container", () => {
      render(
        <SignUpSheet data={sheetData} currentUser={currentUser}>
          <span data-testid="child">hello</span>
        </SignUpSheet>,
      );
      expect(screen.getByTestId("child")).toBeInTheDocument();
    });
  });

  describe("compound components", () => {
    it("exposes SlotGroup as a static property", () => {
      expect(SignUpSheet.SlotGroup).toBeDefined();
    });

    it("exposes Slot as a static property", () => {
      expect(SignUpSheet.Slot).toBeDefined();
    });

    it("exposes Header as a static property", () => {
      expect(SignUpSheet.Header).toBeDefined();
    });
  });
});
