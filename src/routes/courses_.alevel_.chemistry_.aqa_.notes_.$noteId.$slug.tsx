import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import notesCSS from "../styles/pages/notes-topic.css?raw";
// Reuses the course page's captured styles for the site's fonts and colour tokens.
import courseCSS from "../styles/pages/courses.alevel.physics.aqa.notes.css?raw";
import topicIndex from "../data/notes/chemistry-aqa-index.json";

type Topic = {
  id: string;
  slug: string;
  title: string;
  module: string;
  objectives: string[];
  notes: string[];
  next: { id: string; slug: string; title: string } | null;
};

// One JSON file per topic, split into its own chunk so pages only load the notes they show.
const topicFiles = import.meta.glob<{ default: Topic }>("../data/notes/chemistry-aqa/*.json");

export const Route = createFileRoute("/courses_/alevel_/chemistry_/aqa_/notes_/$noteId/$slug")({
  loader: async ({ params }) => {
    const load = topicFiles[`../data/notes/chemistry-aqa/${params.noteId}.json`];
    if (!load) throw notFound();
    return (await load()).default;
  },
  head: ({ loaderData }) => {
    const name = loaderData ? loaderData.title.replace(/^[\d.]+\s*-\s*/, "") : "Notes";
    const title = `${name} – A-Level Chemistry (AQA) Notes – Cognito`;
    const description = loaderData
      ? `Revision notes on ${name} for A-Level Chemistry AQA: ${loaderData.objectives.join(", ")}.`
      : "A-Level Chemistry AQA revision notes.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  staticData: {
    importedDocument: {
      html: { className: "nunito_1108b859-module__PeczNG__variable petrona_fa7dd870-module__6bMB2G__variable cognito2024_ab30ece5-module__G-MjoG__variable", lang: "en" },
      body: { className: "bg-surface-paper-canvas font-[family-name:var(--font-nunito)]" },
    },
  },
  component: TopicPage,
});

function Badge({ children, tone = "brand" }: { children: React.ReactNode; tone?: "brand" | "plain" }) {
  return (
    <span
      className={
        "absolute -top-3.5 left-6 z-10 whitespace-nowrap rounded-[6px] border-2 px-2.5 py-1 font-logo text-1 uppercase rotate-[-0.858deg] " +
        (tone === "brand"
          ? "border-purple-500 bg-purple-500 text-text-contrast-primary"
          : "border-border-paper-default bg-surface-paper-raised text-text-brand-bold")
      }
    >
      {children}
    </span>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={"relative rounded-md border-2 border-border-paper-subtle bg-surface-paper-raised shadow-paper " + className}>{children}</div>
  );
}

function TopicPage() {
  const topic = Route.useLoaderData();
  const [menuOpen, setMenuOpen] = useState(false);
  const shortTitle = topic.title.replace(/^[\d.]+\s*-\s*/, "");
  const siblings = topicIndex.filter((t) => t.module === topic.module);
  const minutes = Math.max(1, Math.round(topic.notes.join(" ").replace(/<[^>]+>/g, " ").split(/\s+/).length / 200));

  return (
    <div className="min-h-screen bg-surface-paper-canvas text-blue-800">
      <style>{courseCSS}</style>
      <style>{notesCSS}</style>
      <header className="sticky top-0 z-30 flex h-[72px] items-center gap-4 border-b border-border-paper-subtle bg-surface-paper-canvas px-4 md:px-6">
        <Link to="/courses/alevel/chemistry/aqa/notes" aria-label="Back to Chemistry notes" className="flex size-10 items-center justify-center rounded-sm hover:bg-overlay-black-subtle">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
        </Link>
        <div className="relative min-w-0">
          <button type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)} className="flex max-w-[60vw] items-center gap-2 rounded-sm px-2 py-1 text-1 font-semibold hover:bg-overlay-black-subtle md:max-w-none">
            <span className="truncate">{shortTitle}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" /></svg>
          </button>
          {menuOpen && (
            <div className="absolute left-0 top-full z-40 mt-2 max-h-[70vh] w-[min(360px,90vw)] overflow-y-auto rounded-md border-2 border-border-paper-subtle bg-surface-paper-raised p-2 shadow-paper">
              <p className="px-3 py-2 text-0 font-semibold uppercase text-text-ink-tertiary">{topic.module}</p>
              {siblings.map((s) => (
                <Link
                  key={s.id}
                  to="/courses/alevel/chemistry/aqa/notes/$noteId/$slug"
                  params={{ noteId: s.id, slug: s.slug }}
                  onClick={() => setMenuOpen(false)}
                  className={"block rounded-sm px-3 py-2 text-1 hover:bg-overlay-black-subtle " + (s.id === topic.id ? "font-bold" : "font-medium")}
                >
                  {s.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto flex max-w-[1200px] gap-8 px-4 py-8 md:px-6 lg:py-10">
        <aside className="w-[280px] shrink-0 max-lg:hidden">
          <div className="sticky top-[112px] relative rounded-md border-2 border-purple-500 bg-purple-50 p-6 pt-8">
            <Badge tone="plain">Free account</Badge>
            <p className="font-[family-name:var(--font-petrona)] text-5 leading-tight text-purple-700">Do more with a free account</p>
            <p className="mt-3 text-1 text-text-ink-primary">Sign up in under a minute to get:</p>
            <ul className="mt-3 flex flex-col gap-2 text-1 text-text-ink-primary">
              {["Revision notes", "Quizzes", "Flashcards", "Exam questions", "Custom revision sessions"].map((f) => (
                <li key={f} className="flex items-center gap-2"><span className="text-purple-600">✓</span>{f}</li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-10">
          <Card className="p-6 pt-10 md:px-[30px]">
            <Badge>Chemistry</Badge>
            <h1 className="text-4 font-semibold leading-[1.4] text-blue-800 md:text-6">{topic.title}</h1>
            <ol className="mt-4 flex flex-col gap-3">
              {topic.objectives.map((o, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-round bg-surface-ink-bold text-0 font-semibold text-text-contrast-primary">{i + 1}</span>
                  <span className="text-2 leading-6">{o}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 border-t border-border-paper-subtle pt-5">
              <span className="inline-flex items-center gap-2 rounded-round border border-border-paper-subtle px-3 py-1 text-1 font-semibold">⏱ {minutes} min</span>
            </div>
          </Card>

          {topic.notes.map((html, i) => (
            <div key={i} className="border-t-2 border-dashed border-border-paper-subtle pt-10">
              <Card className="px-6 pb-8 pt-10 md:px-[38px] md:pt-[52px]">
                <Badge>Note {i + 1} of {topic.notes.length}</Badge>
                <div className="notes-topic-body" dangerouslySetInnerHTML={{ __html: html }} />
              </Card>
            </div>
          ))}

          <div className="border-t-2 border-dashed border-border-paper-subtle pt-10">
            <Card className="flex flex-col items-center gap-5 p-8 text-center">
              <p className="font-logo text-3 uppercase text-text-brand-bold">End of notes</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/courses/alevel/chemistry/aqa/quiz" className="rounded-sm border-2 border-blue-800 px-5 py-2.5 font-semibold hover:bg-overlay-black-subtle">Take a quiz</Link>
                <Link to="/courses/alevel/chemistry/aqa/flashcards" className="rounded-sm border-2 border-blue-800 px-5 py-2.5 font-semibold hover:bg-overlay-black-subtle">View flashcards</Link>
              </div>
              {topic.next && (
                <Link to="/courses/alevel/chemistry/aqa/notes/$noteId/$slug" params={{ noteId: topic.next.id, slug: topic.next.slug }} className="mt-2 flex w-full max-w-md flex-col rounded-md border-2 border-border-paper-subtle p-4 text-left hover:bg-overlay-black-subtle">
                  <span className="text-0 font-semibold uppercase text-text-ink-tertiary">Next up</span>
                  <span className="text-2 font-semibold">{topic.next.title}</span>
                </Link>
              )}
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
