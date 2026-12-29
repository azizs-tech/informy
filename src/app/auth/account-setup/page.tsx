import Link from "next/link";
import AccountSetupForm from "./account-setup-form";

export default function AccountSetupPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <span className="eyebrow">INFORMY · SECURE ACCOUNT SETUP</span>
        <h1>Set or reset your password</h1>
        <p>
          This page is for existing staff accounts only. Public registration is
          disabled. We will send a one-time code only if the email belongs to an
          existing account.
        </p>
        <AccountSetupForm />
        <p className="auth-footnote">
          <Link href="/auth/sign-in">Return to staff sign in</Link>
        </p>
      </section>
    </main>
  );
}