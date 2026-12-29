import Link from "next/link";

export default function AuthenticationUnavailablePage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <span className="eyebrow">INFORMY · STAFF ACCESS</span>
        <h1>Staff services are not configured yet</h1>
        <p>
          This deployment is missing its Neon Auth or database environment
          configuration. Please try again after the application has been configured.
        </p>
        <Link className="solid-link" href="/">Return to Informy</Link>
      </section>
    </main>
  );
}