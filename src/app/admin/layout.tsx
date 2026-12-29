import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { auth, isAuthConfigured } from "@/lib/auth/server";
import SignOutButton from "@/components/auth/sign-out-button";

const STAFF_ROLES = new Set(["admin", "editor", "moderator"]);

export default async function AdminLayout({ children }: { children: ReactNode }) {
  if (!isAuthConfigured) redirect("/auth/unavailable");

  let session;
  try {
    const result = await auth.getSession();
    session = result.data;
  } catch {
    redirect("/auth/sign-in?redirectTo=%2Fadmin");
  }

  if (!session?.user) redirect("/auth/sign-in?redirectTo=%2Fadmin");

  const user = session.user as typeof session.user & {
    role?: string | string[];
    roles?: string[];
  };
  const roles = [
    ...(Array.isArray(user.role) ? user.role : user.role ? [user.role] : []),
    ...(user.roles ?? []),
  ];

  if (!roles.some((role) => STAFF_ROLES.has(role))) redirect("/unauthorized");

  return (
    <>
      <div className="admin-access-bar">
        <span>Signed in as {session.user.email}</span>
        <SignOutButton />
      </div>
      {children}
    </>
  );
}