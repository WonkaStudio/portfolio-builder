import { describe, expect, it } from "vitest";
import { checkUsername } from "../../src/modules/urls/username";

describe("checkUsername", () => {
  it("accepts a normal name", () => {
    expect(checkUsername("wonka-studio")).toBeNull();
  });
  it("rejects bad formats", () => {
    for (const bad of ["ab", "-abc", "abc-", "a b c", "a".repeat(31)]) {
      expect(checkUsername(bad)).toBe("invalid");
    }
  });
  it("rejects reserved names in any case", () => {
    expect(checkUsername("Admin")).toBe("reserved");
  });
});
