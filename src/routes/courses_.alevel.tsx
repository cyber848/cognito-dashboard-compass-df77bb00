import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/courses_/alevel")({
  head: () => ({ meta: [{ title: "A-Level Revision Resources – Cognito" }] }),
  component: ALevelPage,
});

const SUBJECTS = [
  {
    name: "Chemistry",
    specs: "AQA · 7405",
    description: "24 modules across Year 1 and Year 2 — from atomic structure and bonding through to organic synthesis and analysis.",
    href: "/courses/alevel/chemistry/aqa/notes",
    image: "/site-assets/8657ec7a00a8dbed.png",
  },
  {
    name: "Physics",
    specs: "AQA · 7408",
    description: "Full coverage of the specification — measurements, particles and radiation, waves, mechanics, fields and nuclear physics.",
    href: "/courses/alevel/physics/aqa/notes",
    image: "/site-assets/81e335f217f06df1-1510771883c1f8dd00f8a4704f36c554.png",
  },
];

function ALevelPage() {
  return (
    <div className="min-h-dvh bg-surface-paper-canvas">
      <main className="mx-auto max-w-container px-6 pb-20 pt-12 md:px-12 md:pt-16">
        <p className="font-logo text-1 uppercase tracking-wide text-text-ink-tertiary">Find my course</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-6 font-medium leading-[1.15] tracking-[-0.28px] text-text-brand-bold md:text-7">
          A-Level
        </h1>
        <p className="mt-3 max-w-xl text-2 leading-[1.65] text-text-ink-secondary">
          Choose your subject to see revision notes, quizzes, flashcards, exam practice and past papers for every exam board and topic.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((s) => (
            <Link
              key={s.name}
              to={s.href}
              className="group flex flex-col rounded-md border-2 border-border-paper-subtle bg-surface-paper-raised p-6 shadow-paper transition-all hover:border-[var(--course-border,rgba(0,0,0,0.2))] hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-16 items-center justify-center">
                  <img src={s.image} alt={s.name} width={64} height={64} className="size-16 object-contain" />
                </div>
                <span className="rounded-full bg-overlay-black-default px-2.5 py-1 text-xs font-semibold text-text-brand-bold">{s.specs}</span>
              </div>
              <h2 className="mt-4 text-2xl font-bold text-text-brand-bold">A-Level {s.name}</h2>
              <p className="mt-2 flex-1 text-1 leading-[1.65] text-text-ink-secondary">{s.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 font-semibold text-text-brand-bold">
                Start revising
                <svg className="transition-transform group-hover:translate-x-1" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
