"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth/client";

type Step = "request" | "reset" | "verify" | "done";

export default function AccountSetupForm() {
  const [step, setStep] = useState<Step>("request");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function requestReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    setMessage("");
    try {
      await authClient.forgetPassword.emailOtp({ email: email.trim() });
    } catch {
      // Keep the response generic so this page cannot be used to enumerate accounts.
    } finally {
      setMessage(
        "If this email belongs to an existing account, a one-time code has been sent. Check your inbox and spam folder.",
      );
      setStep("reset");
      setPending(false);
    }
  }

  async function resetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (password.length < 8) {
      setError("Use a password with at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setPending(true);
    try {
      await authClient.emailOtp.resetPassword({
        email: email.trim(),
        otp: otp.trim(),
        password,
      });
      setPassword("");
      setConfirmPassword("");
      setOtp("");
      setStep("verify");
      try {
        await authClient.emailOtp.sendVerificationOtp({
          email: email.trim(),
          type: "email-verification",
        });
        setMessage("Your password is set. Enter the email verification code we just sent.");
      } catch {
        setMessage(
          "Your password is set. If your email is not already verified, request a verification code below. If it is verified, you can sign in.",
        );
      }
    } catch {
      setError("The code may be incorrect or expired. Request a new code and try again.");
    } finally {
      setPending(false);
    }
  }

  async function sendVerificationCode() {
    setPending(true);
    setError("");
    try {
      await authClient.emailOtp.sendVerificationOtp({
        email: email.trim(),
        type: "email-verification",
      });
      setMessage("If this account still needs verification, a new code has been sent.");
    } catch {
      setError("A verification code could not be sent. If your email is already verified, try signing in.");
    } finally {
      setPending(false);
    }
  }

  async function verifyEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      await authClient.emailOtp.verifyEmail({
        email: email.trim(),
        otp: otp.trim(),
      });
      setStep("done");
      setMessage("Your email is verified. You can now sign in with your new password.");
    } catch {
      setError("The verification code may be incorrect or expired. Request a new code and try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="auth-form">
      {step === "request" ? (
        <form className="auth-form" onSubmit={requestReset}>
          <label htmlFor="setup-email">Staff account email</label>
          <input
            id="setup-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button className="button button-primary auth-submit" type="submit" disabled={pending}>
            {pending ? "Sending…" : "Send one-time code"}
          </button>
        </form>
      ) : null}

      {step === "reset" ? (
        <form className="auth-form" onSubmit={resetPassword}>
          <p>{message}</p>
          <label htmlFor="reset-code">One-time code</label>
          <input
            id="reset-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            required
            value={otp}
            onChange={(event) => setOtp(event.target.value)}
          />
          <label htmlFor="new-password">New password</label>
          <input
            id="new-password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <label htmlFor="confirm-password">Confirm new password</label>
          <input
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
          <button className="button button-primary auth-submit" type="submit" disabled={pending}>
            {pending ? "Setting password…" : "Set password"}
          </button>
        </form>
      ) : null}

      {step === "verify" ? (
        <form className="auth-form" onSubmit={verifyEmail}>
          <p>{message}</p>
          <label htmlFor="verify-code">Email verification code</label>
          <input
            id="verify-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            required
            value={otp}
            onChange={(event) => setOtp(event.target.value)}
          />
          <button className="button button-primary auth-submit" type="submit" disabled={pending}>
            {pending ? "Verifying…" : "Verify email"}
          </button>
          <button className="auth-signout" type="button" onClick={sendVerificationCode} disabled={pending}>
            Send another verification code
          </button>
          <Link href="/auth/sign-in">Try signing in instead</Link>
        </form>
      ) : null}

      {step === "done" ? (
        <div className="auth-form">
          <p>{message}</p>
          <Link className="solid-link" href="/auth/sign-in">Go to sign in</Link>
        </div>
      ) : null}

      {error ? <p className="auth-error" role="alert">{error}</p> : null}
    </div>
  );
}