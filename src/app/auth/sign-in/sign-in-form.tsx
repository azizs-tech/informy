"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";

export default function SignInForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      await authClient.signIn.email({ email: email.trim(), password });
      router.replace(
        redirectTo.startsWith("/") && !redirectTo.startsWith("//")
          ? redirectTo
          : "/admin",
      );
      router.refresh();
    } catch {
      setError("Sign-in failed. Check your email and password, then try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <label htmlFor="staff-email">Email address</label>
      <input id="staff-email" name="email" type="email" autoComplete="username"
        required value={email} onChange={(event) => setEmail(event.target.value)} />
      <label htmlFor="staff-password">Password</label>
      <input id="staff-password" name="password" type="password"
        autoComplete="current-password" required value={password}
        onChange={(event) => setPassword(event.target.value)} />
      {error ? <p className="auth-error" role="alert">{error}</p> : null}
      <button className="button button-primary auth-submit" type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}