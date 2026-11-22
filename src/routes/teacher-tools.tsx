import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/teacher-tools")({
  head: () => ({ meta: [{ title: "Teacher Tools – Cognito" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "className": "font-[family-name:var(--font-nunito)] bg-surface-paper-canvas" } } },
  component: TeacherToolsPage,
});

const TOOLS = [
  { slug: "starter-questions-generator", name: "Starter Questions Generator", description: "Generate quick starter questions for any topic to kick off your lesson." },
  { slug: "exit-ticket-generator", name: "Exit Ticket Generator", description: "Create exit tickets to check student understanding at the end of a lesson." },
  { slug: "report-comment-generator", name: "Report Comment Generator", description: "Write personalised report comments in seconds for individual students." },
  { slug: "batch-report-comments", name: "Batch Report Comments", description: "Generate report comments for an entire class at once." },
  { slug: "parent-email-generator", name: "Parent Email Generator", description: "Draft professional emails to parents about student progress." },
  { slug: "random-name-picker", name: "Name and Group Picker", description: "Randomly select students or split them into groups for activities." },
  { slug: "seating-plan-generator", name: "Seating Plan Generator", description: "Create classroom seating plans that you can rearrange and print." },
  { slug: "classroom-timer", name: "Classroom Timer", description: "A full-screen countdown timer for activities, tests, and transitions." },
  { slug: "calm-screen", name: "Calm Screen", description: "Display a calming, animated screen to settle your class between activities." },
];

function TeacherToolsPage() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="min-h-dvh bg-surface-paper-canvas">
        <nav className="z-40 flex h-[62px] items-center md:h-[72px] px-6 md:px-8 bg-surface-paper-canvas border-b-[0.5px] border-border-paper-subtle sticky top-0">
          <div className="flex w-full items-center justify-between">
            <a className="flex items-center gap-[10px]" href="/">
              <img className="w-8 h-8" alt="Cognito" src="/favicon.svg" />
              <span className="font-bold text-lg text-text-ink-primary">Cognito</span>
            </a>
            <div className="flex items-center gap-4">
              <a href="/courses" className="text-sm font-semibold text-text-ink-secondary hover:text-text-ink-primary">Courses</a>
              <a href="/faq" className="text-sm font-semibold text-text-ink-secondary hover:text-text-ink-primary">FAQ</a>
              <a href="/login" className="text-sm font-bold text-text-ink-primary">Sign in</a>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-6 py-12" id="main-content">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-text-ink-primary">Teacher Tools</h1>
            <p className="mt-3 text-lg text-text-ink-secondary">Free classroom tools to save you time and engage your students.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map(tool => (
              <div key={tool.slug} className="rounded-xl border-2 border-border-paper-default bg-surface-paper-raised p-6 shadow-paper transition-all hover:shadow-lg">
                <h2 className="text-lg font-bold text-text-ink-primary">{tool.name}</h2>
                <p className="mt-2 text-sm text-text-ink-secondary">{tool.description}</p>
                <p className="mt-4 text-xs font-semibold text-text-ink-tertiary">Coming soon</p>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-xl border-2 border-border-paper-default bg-surface-paper-raised p-8 text-center shadow-paper">
            <h2 className="text-xl font-bold text-text-ink-primary">Looking for revision resources?</h2>
            <p className="mt-2 text-text-ink-secondary">Browse our full range of courses for GCSE, A-Level, IB and AP.</p>
            <a href="/courses" className="mt-4 inline-flex h-11 items-center justify-center rounded-[10px] border-2 border-border-ink-bold bg-surface-paper-raised px-6 font-bold text-text-ink-primary shadow-[0_3px_0_0_var(--color-elevated-button-shadow)] transition-colors hover:bg-white">Browse courses</a>
          </div>
          <p className="mt-8 text-center text-sm text-text-ink-tertiary"><a href="/" className="hover:underline">← Back to home</a></p>
        </main>
      </div>
    </>
  );
}
