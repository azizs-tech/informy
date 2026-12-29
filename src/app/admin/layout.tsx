import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getStaffAccess } from "@/lib/auth/staff";
import SignOutButton from "@/components/auth/sign-out-button";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const access = await getStaffAccess();

  if (access.status === "unavailable") redirect("/auth/unavailable");
  if (access.status === "unauthenticated") redirect("/auth/sign-in?redirectTo=%2Fadmin");
  if (access.status === "forbidden") redirect("/unauthorized");

  return (
    <>
      <div className="admin-access-bar">
        <span>Signed in as {access.profile.email ?? access.session.user.email}</span>
        <SignOutButton />
      </div>
      {children}
    </>
  );
}