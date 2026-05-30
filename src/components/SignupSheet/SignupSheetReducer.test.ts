import { describe, it, expect } from "vitest";
import { signUpSheetReducer } from "./SignupSheetReducer";
import type { SignUpSheetState } from "@/types";

const baseState: SignUpSheetState = {
  title: "Test Sheet",
  description: "A test signup sheet",
  slotGroups: [
    {
      id: "g1",
      label: "Group 1",
      slots: [
        { id: "s1", label: "Slot 1", capacity: 3, participants: [] },
        { id: "s2", label: "Slot 2", capacity: 2, participants: ["Alice"] },
      ],
    },
    {
      id: "g2",
      label: "Group 2",
      slots: [
        { id: "s3", label: "Slot 3", capacity: 1, participants: ["Bob"] },
      ],
    },
  ],
};

describe("signUpSheetReducer", () => {
  describe("SIGN_UP", () => {
    it("adds participant to the matching slot", () => {
      const next = signUpSheetReducer(baseState, {
        type: "SIGN_UP",
        slotId: "s1",
        participantName: "Carol",
      });

      const slot = next.slotGroups[0].slots[0];
      expect(slot.participants).toEqual(["Carol"]);
    });

    it("appends to existing participants", () => {
      const next = signUpSheetReducer(baseState, {
        type: "SIGN_UP",
        slotId: "s2",
        participantName: "Dave",
      });

      const slot = next.slotGroups[0].slots[1];
      expect(slot.participants).toEqual(["Alice", "Dave"]);
    });

    it("only modifies the targeted slot", () => {
      const next = signUpSheetReducer(baseState, {
        type: "SIGN_UP",
        slotId: "s1",
        participantName: "Eve",
      });

      expect(next.slotGroups[0].slots[1].participants).toEqual(["Alice"]);
      expect(next.slotGroups[1].slots[0].participants).toEqual(["Bob"]);
    });

    it("does not mutate state when slotId does not match any slot", () => {
      const next = signUpSheetReducer(baseState, {
        type: "SIGN_UP",
        slotId: "nonexistent",
        participantName: "Frank",
      });

      expect(next.slotGroups[0].slots[0].participants).toEqual([]);
      expect(next.slotGroups[0].slots[1].participants).toEqual(["Alice"]);
    });

    it("returns a new state reference (immutability)", () => {
      const next = signUpSheetReducer(baseState, {
        type: "SIGN_UP",
        slotId: "s1",
        participantName: "Grace",
      });

      expect(next).not.toBe(baseState);
      expect(next.slotGroups[0]).not.toBe(baseState.slotGroups[0]);
      expect(next.slotGroups[0].slots[0]).not.toBe(
        baseState.slotGroups[0].slots[0],
      );
    });
  });

  describe("CANCEL", () => {
    it("removes the participant from the matching slot", () => {
      const next = signUpSheetReducer(baseState, {
        type: "CANCEL",
        slotId: "s2",
        participantName: "Alice",
      });

      const slot = next.slotGroups[0].slots[1];
      expect(slot.participants).toEqual([]);
    });

    it("removes only the matching participant when multiple are present", () => {
      const stateWithTwo: SignUpSheetState = {
        ...baseState,
        slotGroups: [
          {
            id: "g1",
            label: "Group 1",
            slots: [
              {
                id: "s1",
                label: "Slot 1",
                capacity: 3,
                participants: ["Alice", "Bob"],
              },
            ],
          },
        ],
      };

      const next = signUpSheetReducer(stateWithTwo, {
        type: "CANCEL",
        slotId: "s1",
        participantName: "Alice",
      });

      expect(next.slotGroups[0].slots[0].participants).toEqual(["Bob"]);
    });

    it("only modifies the targeted slot", () => {
      const next = signUpSheetReducer(baseState, {
        type: "CANCEL",
        slotId: "s3",
        participantName: "Bob",
      });

      expect(next.slotGroups[0].slots[1].participants).toEqual(["Alice"]);
    });

    it("is a no-op when participant is not in the slot", () => {
      const next = signUpSheetReducer(baseState, {
        type: "CANCEL",
        slotId: "s1",
        participantName: "Nobody",
      });

      expect(next.slotGroups[0].slots[0].participants).toEqual([]);
    });

    it("returns a new state reference (immutability)", () => {
      const next = signUpSheetReducer(baseState, {
        type: "CANCEL",
        slotId: "s2",
        participantName: "Alice",
      });

      expect(next).not.toBe(baseState);
      expect(next.slotGroups[0].slots[1]).not.toBe(
        baseState.slotGroups[0].slots[1],
      );
    });
  });

  describe("unknown action", () => {
    it("returns state unchanged for an unrecognised action type", () => {
      const next = signUpSheetReducer(baseState, {
        type: "SIGN_UP",
        slotId: "s1",
        participantName: "Test",
        // @ts-expect-error — simulating an unknown action at runtime
        ...{ type: "UNKNOWN" },
      });

      expect(next).toBe(baseState);
    });
  });
});
