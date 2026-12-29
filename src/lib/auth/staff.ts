import "server-only";

import { auth, isAuthConfigured } from "@/lib/auth/server";
import { getSql, isDatabaseConfigured } from "@/lib/db";

export const staffRoles = ["admin", "editor", "moderator"] as const;
export type StaffRole = (typeof staffRoles)[number];

type StaffProfile = {
  id: string;
  email: string | null;
  display_name: string | null;
  role: StaffRole;
};

export function isStaffRole(role: unknown): role is StaffRole {
  return typeof role === "string" && staffRoles.includes(role as StaffRole);
}

export type StaffAccess =
  | { status: "ok"; session: NonNullable<Awaited<ReturnType<typeof auth.getSession>>["data"]>; profile: StaffProfile }
  | { status: "unauthenticated" }
  | { status: "forbidden" }
  | { status: "unavailable" };

export async function getStaffAccess(): Promise<StaffAccess> {
  if (!isAuthConfigured || !isDatabaseConfigured) {
    return { status: "unavailable" };
  }

  let session: Awaited<ReturnType<typeof auth.getSession>>["data"];
  try {
    const result = await auth.getSession();
    session = result.data;
  } catch {
    return { status: "unavailable" };
  }

  if (!session?.user) {
    return { status: "unauthenticated" };
  }

  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, email, display_name, role
      FROM app_users
      WHERE auth_subject = ${session.user.id}
        AND is_active = true
      LIMIT 1
    `;
    const profile = rows[0] as StaffProfile | undefined;

    if (!profile || !isStaffRole(profile.role)) {
      return { status: "forbidden" };
    }

    return { status: "ok", session, profile };
  } catch {
    return { status: "unavailable" };
  }
}