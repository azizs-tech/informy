export const staffRoles = ["admin", "editor", "moderator"] as const;
export type StaffRole = (typeof staffRoles)[number];

export function isStaffRole(role: unknown): role is StaffRole {
  return typeof role === "string" && staffRoles.includes(role as StaffRole);
}
