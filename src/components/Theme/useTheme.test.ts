/**
 * @vitest-environment jsdom
 */
import { renderHook } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import React from "react";
import { useTheme } from "./useTheme";
import { ThemeContext } from "@/components/Theme/ThemeContext";
import type { ThemeContextValue } from "@/components/Theme/ThemeContext";

describe("useTheme", () => {
  it("throws when used outside a ThemeProvider", () => {
    expect(() => renderHook(() => useTheme())).toThrow(
      "useTheme must be used within ThemeProvider",
    );
  });

  it("returns context value when used inside a provider", () => {
    const mockValue: ThemeContextValue = {
      theme: "light",
      toggleTheme: vi.fn(),
    };

    const wrapper = ({ children }: { children: React.ReactNode }) =>
      React.createElement(
        ThemeContext.Provider,
        { value: mockValue },
        children,
      );

    const { result } = renderHook(() => useTheme(), { wrapper });
    expect(result.current).toBe(mockValue);
  });
});
