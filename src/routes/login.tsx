import type { CSSProperties } from "react";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in – Cognito" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "className": "font-[family-name:var(--font-nunito)] bg-surface-paper-canvas" } } },
  component: LoginPage,
});

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setError("Sign in is not available yet. We're working on adding account features to Cognito.");
    }, 600);
  }

  return (
    <>
      <style>{capturedCSS}</style>
      <div className="min-h-dvh bg-surface-paper-canvas">
        <nav className="z-40 flex h-[62px] items-center md:h-[72px] px-6 md:px-8 bg-surface-paper-canvas border-b-[0.5px] border-border-paper-subtle sticky top-0">
          <div className="flex w-full items-center">
            <a className="flex items-center gap-[10px]" href="/">
              <img className="w-8 h-8" alt="Cognito" src="/favicon.svg" />
              <span className="font-bold text-lg text-text-ink-primary">Cognito</span>
            </a>
          </div>
        </nav>
        <main className="flex min-h-[calc(100dvh-62px)] items-center justify-center px-6 py-12" id="main-content">
          <div className="w-full max-w-md">
            <div className="rounded-xl border-2 border-border-paper-default bg-surface-paper-raised p-8 shadow-paper">
              <h1 className="text-2xl font-bold text-text-ink-primary">Welcome back</h1>
              <p className="mt-2 text-text-ink-secondary">Sign in to your Cognito account to track your progress.</p>
              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-text-ink-primary">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="h-11 w-full rounded-lg border-2 border-border-ink-emphasis bg-white px-3 text-text-ink-primary outline-none focus:border-[var(--color-surface-brand-bold)] focus:ring-2 focus:ring-[var(--color-surface-brand-raised)]"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-text-ink-primary">Password</label>
                  <input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="h-11 w-full rounded-lg border-2 border-border-ink-emphasis bg-white px-3 text-text-ink-primary outline-none focus:border-[var(--color-surface-brand-bold)] focus:ring-2 focus:ring-[var(--color-surface-brand-raised)]"
                    placeholder="••••••••"
                  />
                </div>
                {error && (
                  <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="h-11 w-full rounded-[10px] border-2 border-border-ink-bold bg-surface-paper-raised font-bold text-text-ink-primary shadow-[0_3px_0_0_var(--color-elevated-button-shadow)] transition-colors hover:bg-white disabled:opacity-50"
                >
                  {loading ? "Signing in..." : "Sign in"}
                </button>
              </form>
              <p className="mt-6 text-center text-sm text-text-ink-secondary">
                Don't have an account? <a href="/register" className="font-bold text-[var(--color-text-brand-primary)] hover:underline">Sign up</a>
              </p>
            </div>
            <p className="mt-4 text-center text-sm text-text-ink-tertiary">
              <a href="/" className="hover:underline">← Back to home</a>
            </p>
          </div>
        </main>
      </div>
    </>
  );
}
