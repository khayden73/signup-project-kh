import { describe, it, expect } from "vitest";
import { pluralize } from "./pluralize";

describe("pluralize", () => {
  it("returns the word unchanged for a count of 1", () => {
    expect(pluralize("spot", 1)).toBe("spot");
  });

  it("appends 's' for a count of 0", () => {
    expect(pluralize("spot", 0)).toBe("spots");
  });

  it("appends 's' for a count of 2", () => {
    expect(pluralize("spot", 2)).toBe("spots");
  });

  it("appends 's' for large counts", () => {
    expect(pluralize("volunteer", 100)).toBe("volunteers");
  });

  it("returns the word unchanged for -1 (Intl.PluralRules selects 'one' for -1)", () => {
    expect(pluralize("spot", -1)).toBe("spot");
  });

  it("works with multi-word strings", () => {
    expect(pluralize("sign up", 3)).toBe("sign ups");
  });
});
