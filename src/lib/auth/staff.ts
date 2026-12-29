import "server-only";

import { auth, isAuthConfigured } from "@/lib/auth/server";
import { getSql, isDatabaseConfigured } from "@/lib/db";
import { isStaffRole, type StaffRole } from "./roles";

export { isStaffRole, staffRoles } from "./roles";
export type { StaffRole } from "./roles";

type StaffProfile = {
  id: string;
  email: string | null;
  display_name: string | null;
  role: StaffRole;
};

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
    // The Neon driver types expose both row-array and full-result shapes.
    // The default client configuration returns rows, while this guard also
    // safely handles a future fullResults configuration.
    const resultRows = Array.isArray(rows)
      ? (rows as StaffProfile[])
      : (rows.rows as StaffProfile[]);
    const profile = resultRows[0];

    if (!profile || !isStaffRole(profile.role)) {
      return { status: "forbidden" };
    }

    return { status: "ok", session, profile };
  } catch {
    return { status: "unavailable" };
  }
}