import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <span className="eyebrow">INFORMY · ACCESS CONTROL</span>
        <h1>Staff access required</h1>
        <p>Your account is signed in, but it does not have an administrator, editor, or moderator role.</p>
        <Link className="solid-link" href="/">Return to Informy</Link>
      </section>
    </main>
  );
}