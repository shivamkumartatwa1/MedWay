"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });
      const result: unknown = await response.json();
      const responseError =
        typeof result === "object" && result !== null && "error" in result
          ? result.error
          : null;

      if (!response.ok) {
        setMessage(
          typeof responseError === "string"
            ? responseError
            : "Sign-in failed. Please try again.",
        );
        return;
      }

      router.refresh();
      router.replace("/admin");
    } catch {
      setMessage("Sign-in could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={signIn}
      className="mt-8 grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <label className="grid gap-2 text-sm font-medium text-navy">
        Admin email
        <input
          type="email"
          name="email"
          autoComplete="username"
          required
          maxLength={254}
          className="min-h-12 rounded-lg border border-slate-300 px-3"
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-navy">
        Password
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          className="min-h-12 rounded-lg border border-slate-300 px-3"
        />
      </label>
      {message && (
        <p role="alert" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
          {message}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="min-h-12 rounded-lg bg-teal px-5 font-semibold text-white hover:bg-teal-dark disabled:cursor-wait disabled:opacity-60"
      >
        {submitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
