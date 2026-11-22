import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms – Cognito" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "className": "font-[family-name:var(--font-nunito)] bg-surface-paper-canvas" } } },
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="min-h-dvh bg-surface-paper-canvas">
        <nav className="z-40 flex h-[62px] items-center md:h-[72px] px-6 md:px-8 bg-surface-paper-canvas border-b-[0.5px] border-border-paper-subtle sticky top-0">
          <a className="flex items-center gap-[10px]" href="/">
            <img className="w-8 h-8" alt="Cognito" src="/favicon.svg" />
            <span className="font-bold text-lg text-text-ink-primary">Cognito</span>
          </a>
        </nav>
        <main className="mx-auto max-w-3xl px-6 py-12" id="main-content">
          <h1 className="text-3xl font-bold text-text-ink-primary">Terms of Service</h1>
          <p className="mt-2 text-sm text-text-ink-tertiary">Last updated: November 2026</p>
          <div className="mt-8 flex flex-col gap-6 text-text-ink-secondary leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">1. Acceptance of Terms</h2>
              <p className="mt-2">By accessing or using Cognito, you agree to be bound by these Terms of Service. If you do not agree, please do not use the platform.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">2. Use of the Platform</h2>
              <p className="mt-2">Cognito provides exam revision resources for educational purposes. You agree to use the platform only for lawful purposes and in a way that does not infringe the rights of others.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">3. Accounts</h2>
              <p className="mt-2">You may need to create an account to access certain features. You are responsible for maintaining the confidentiality of your login credentials and for all activities under your account.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">4. Intellectual Property</h2>
              <p className="mt-2">All content on Cognito, including notes, quizzes, flashcards, and design elements, is the property of Cognito or its licensors and is protected by intellectual property laws. You may not copy, redistribute, or create derivative works without permission.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">5. Disclaimers</h2>
              <p className="mt-2">Cognito is provided "as is" without warranties of any kind. While we strive for accuracy in our educational content, we do not guarantee that all information is error-free or complete.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">6. Limitation of Liability</h2>
              <p className="mt-2">Cognito shall not be liable for any indirect, incidental, or consequential damages arising from your use of the platform.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">7. Changes to Terms</h2>
              <p className="mt-2">We may update these Terms from time to time. Continued use of the platform after changes constitutes acceptance of the new Terms.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">8. Contact</h2>
              <p className="mt-2">If you have questions about these Terms, please <a href="/contact" className="font-bold text-[var(--color-text-brand-primary)] hover:underline">contact us</a>.</p>
            </section>
          </div>
          <p className="mt-8 text-sm text-text-ink-tertiary"><a href="/" className="hover:underline">← Back to home</a></p>
        </main>
      </div>
    </>
  );
}
