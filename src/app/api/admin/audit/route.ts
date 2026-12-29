import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { getStaffAccess } from "@/lib/auth/staff";

export const dynamic = "force-dynamic";
export async function GET() {
  const access = await getStaffAccess();
  if (access.status !== "ok") return NextResponse.json({error:"Not authorised."},{status:access.status==="unauthenticated"?401:access.status==="forbidden"?403:503});
  const rows = await getSql()`
    SELECT l.id,l.entity_type,l.entity_id,l.action,l.details,l.created_at,
           COALESCE(u.display_name,u.email,'Staff member') AS actor
    FROM content_audit_log l
    LEFT JOIN app_users u ON u.id=l.actor_user_id
    ORDER BY l.created_at DESC
    LIMIT 30
  `;
  return NextResponse.json({items:rows});
}
