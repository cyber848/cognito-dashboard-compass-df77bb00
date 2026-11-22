import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/refund")({
  head: () => ({ meta: [{ title: "Refunds – Cognito" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "className": "font-[family-name:var(--font-nunito)] bg-surface-paper-canvas" } } },
  component: RefundPage,
});

function RefundPage() {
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
          <h1 className="text-3xl font-bold text-text-ink-primary">Refund Policy</h1>
          <p className="mt-2 text-sm text-text-ink-tertiary">Last updated: November 2026</p>
          <div className="mt-8 flex flex-col gap-6 text-text-ink-secondary leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">1. Eligibility</h2>
              <p className="mt-2">If you have purchased a paid Cognito subscription, you may request a full refund within 14 days of your purchase, provided you have not extensively used the premium features.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">2. How to Request a Refund</h2>
              <p className="mt-2">To request a refund, please <a href="/contact" className="font-bold text-[var(--color-text-brand-primary)] hover:underline">contact us</a> with your account email and order details. We will process your request within 5 business days.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">3. Recurring Subscriptions</h2>
              <p className="mt-2">If you have a recurring subscription, you can cancel at any time to prevent future charges. Cancellation takes effect at the end of your current billing period.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">4. Non-Refundable Items</h2>
              <p className="mt-2">Refunds are not available for purchases made more than 14 days ago, or for accounts that show significant usage of premium content.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-text-ink-primary">5. Free Content</h2>
              <p className="mt-2">Much of Cognito's content is available for free. No refund is needed for free resources.</p>
            </section>
          </div>
          <p className="mt-8 text-sm text-text-ink-tertiary"><a href="/" className="hover:underline">← Back to home</a></p>
        </main>
      </div>
    </>
  );
}
