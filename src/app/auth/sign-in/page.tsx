import Link from "next/link";
import SignInForm from "./sign-in-form";

type SignInPageProps = {
  searchParams: Promise<{ redirectTo?: string | string[] }>;
};

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const params = await searchParams;
  const requested = Array.isArray(params.redirectTo)
    ? params.redirectTo[0]
    : params.redirectTo;
  const redirectTo =
    requested?.startsWith("/") && !requested.startsWith("//")
      ? requested
      : "/admin";

  return (
    <main className="auth-page">
      <section className="auth-card">
        <span className="eyebrow">INFORMY · STAFF ACCESS</span>
        <h1>Sign in</h1>
        <p>Administrator and editor access only. Student submissions do not require an account.</p>
        <SignInForm redirectTo={redirectTo} />
        <p className="auth-footnote">
          Accounts are invitation-only. Public registration is disabled.
          <br />
          <Link href="/auth/account-setup">First-time password setup or forgot password?</Link>
        </p>
      </section>
    </main>
  );
}