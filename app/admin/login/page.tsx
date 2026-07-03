"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { ArrowLeftIcon, MailIcon } from "@/components/icons";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    setMessage("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/admin`,
      },
    });

    if (error) {
      setStatus("error");
      setMessage(error.message);
    } else {
      setStatus("sent");
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="ambient-glow" aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="link-underline mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text)]"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back home
        </Link>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-8 shadow-[var(--shadow-md)]">
          <h1 className="font-serif text-3xl font-semibold text-[var(--text)]">
            Welcome back, Shagufta.
          </h1>
          <p className="mt-2 text-[var(--text-muted)]">
            Sign in to write and manage your corner.
          </p>

          {!isSupabaseConfigured ? (
            <p className="mt-6 rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg-sunken)] p-4 text-sm text-[var(--text-muted)]">
              Supabase isn&rsquo;t connected yet. Add your{" "}
              <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to enable login.
            </p>
          ) : status === "sent" ? (
            <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--bg-sunken)] p-4 text-sm text-[var(--text)]">
              Check your inbox &mdash; a magic sign-in link is on its way to{" "}
              <strong>{email}</strong>.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-3">
              <label className="block text-sm font-medium text-[var(--text-muted)]">
                Email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)]"
                />
              </label>
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[var(--accent-ink)] disabled:opacity-60"
              >
                <MailIcon className="h-4 w-4" />
                {status === "sending" ? "Sending\u2026" : "Send magic link"}
              </button>
              {status === "error" && (
                <p className="text-sm text-[var(--accent-ink)]">{message}</p>
              )}
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
