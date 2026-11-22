import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy – Cognito" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "className": "font-[family-name:var(--font-nunito)] bg-surface-paper-canvas" } } },
  component: PrivacyPage,
});

function PrivacyPage() {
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
          <h1 className="text-3xl font-bold text-text-ink-primary">Privacy Policy</h1>
          <p className="mt-2 text-sm text-text-ink-tertiary">Last updated: November 2026</p>
          <div className="mt-8 flex flex-col gap-6 text-text-ink-secondary leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">1. Information We Collect</h2>
              <p className="mt-2">We collect information you provide directly, such as your email address when you create an account. We also automatically collect usage data, such as which pages you visit and your progress through courses.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">2. How We Use Your Information</h2>
              <p className="mt-2">We use your information to provide and improve our services, track your learning progress, communicate with you about your account, and improve our educational content.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">3. Cookies</h2>
              <p className="mt-2">We use cookies and similar technologies to keep you signed in, remember your preferences, and understand how you use the platform. You can control cookies through your browser settings.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">4. Data Sharing</h2>
              <p className="mt-2">We do not sell your personal information. We may share data with trusted service providers who help us operate the platform, under appropriate confidentiality agreements.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">5. Data Security</h2>
              <p className="mt-2">We implement appropriate technical and organisational measures to protect your personal information from unauthorised access or disclosure.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">6. Your Rights</h2>
              <p className="mt-2">You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">7. Children's Privacy</h2>
              <p className="mt-2">Cognito is designed for students, including those under 18. We handle data from minors with extra care and comply with applicable regulations.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">8. Contact</h2>
              <p className="mt-2">If you have questions about this Privacy Policy, please <a href="/contact" className="font-bold text-[var(--color-text-brand-primary)] hover:underline">contact us</a>.</p>
            </section>
          </div>
          <p className="mt-8 text-sm text-text-ink-tertiary"><a href="/" className="hover:underline">← Back to home</a></p>
        </main>
      </div>
    </>
  );
}
