import { describe, expect, it } from "vitest";
import { isStaffRole, staffRoles } from "./roles";

describe("staff role policy", () => {
  it("allows only the three configured staff roles", () => {
    expect(staffRoles).toEqual(["admin", "editor", "moderator"]);
    expect(isStaffRole("admin")).toBe(true);
    expect(isStaffRole("editor")).toBe(true);
    expect(isStaffRole("moderator")).toBe(true);
  });

  it("rejects student, unknown, and non-string roles", () => {
    expect(isStaffRole("student")).toBe(false);
    expect(isStaffRole("owner")).toBe(false);
    expect(isStaffRole(null)).toBe(false);
    expect(isStaffRole(undefined)).toBe(false);
  });
});