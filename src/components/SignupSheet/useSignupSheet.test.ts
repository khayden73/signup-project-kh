/**
 * @vitest-environment jsdom
 */
import { renderHook } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import React from "react";
import { useSignUpSheet } from "./useSignupSheet";
import { SignUpSheetContext } from "@/components/SignupSheet/SignupSheetContext";
import type { SignUpSheetContextValue } from "@/components/SignupSheet/SignupSheetContext";

describe("useSignUpSheet", () => {
  it("throws when used outside a SignUpSheet provider", () => {
    expect(() => renderHook(() => useSignUpSheet())).toThrow(
      "useSignUpSheet must be used within SignUpSheet",
    );
  });

  it("returns context value when used inside a provider", () => {
    const mockValue: SignUpSheetContextValue = {
      state: { title: "Test Sheet", description: "", slotGroups: [] },
      currentUser: { name: "Jane Doe" },
      dispatch: () => {},
      getGroup: () => undefined,
      getSlot: () => undefined,
    };

    const wrapper = ({ children }: { children: React.ReactNode }) =>
      React.createElement(
        SignUpSheetContext.Provider,
        { value: mockValue },
        children,
      );

    const { result } = renderHook(() => useSignUpSheet(), { wrapper });
    expect(result.current).toBe(mockValue);
  });
});
