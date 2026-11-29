import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/courses.alevel.physics.aqa.notes.css?raw";
import { CoursePageChrome } from "../components/course-page-chrome";
import topicIndex from "../data/notes/chemistry-aqa-index.json";

type IndexEntry = { id: string; slug: string; title: string; module: string };

export const Route = createFileRoute("/courses_/alevel_/chemistry_/aqa_/notes")({
  head: () => ({
    meta: [
      { title: "A-Level Chemistry (AQA) – Revision Notes" },
      { name: "description", content: "Free A-Level Chemistry AQA (7405) revision notes covering all 24 modules with quizzes, flashcards, exam practice and past papers." },
      { property: "og:title", content: "A-Level Chemistry (AQA) – Revision Notes – Cognito" },
      { property: "og:type", content: "website" },
    ],
  }),
  staticData: { importedDocument: { html: { "className": "nunito_1108b859-module__PeczNG__variable petrona_fa7dd870-module__6bMB2G__variable cognito2024_ab30ece5-module__G-MjoG__variable eb_garamond_f58e1592-module___-3Nkq__variable", "lang": "en", "style": { colorScheme: "light" } as import("react").CSSProperties }, body: { "className": "bg-surface-paper-canvas font-[family-name:var(--font-nunito)]" } } },
  component: NotesHubPage,
});

const BASE = "/courses/alevel/chemistry/aqa";
const YEAR1_MODULES = 15;

function NotesHubPage() {
  const [openPanels, setOpenPanels] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function onDown(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const modules = useMemo(() => {
    const byModule = new Map<string, IndexEntry[]>();
    for (const t of topicIndex as IndexEntry[]) {
      const list = byModule.get(t.module) ?? [];
      list.push(t);
      byModule.set(t.module, list);
    }
    return [...byModule.entries()].map(([module, topics]) => ({
      module,
      topics,
      panelId: "module-" + module.match(/^Module (\d+)/)?.[1],
    }));
  }, []);

  const allPanels = modules.map((m) => m.panelId);
  const total = (topicIndex as IndexEntry[]).length;

  function togglePanel(id: string) {
    setOpenPanels((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }

  return (
    <CoursePageChrome activeTab="notes" css={capturedCSS} subject="chemistry">
      <div className="px-6 pb-6 md:px-0 md:pb-4 md:pt-5 pt-4">
        <div className="px-6 pb-6 md:px-0 lg:pb-9" data-seo-extended="true">
          <div className="rounded-md border-2 border-border-paper-default bg-surface-paper-raised px-7 py-4 shadow-paper max-tablet:px-6">
            <div className="text-2 font-medium leading-[1.65] text-text-ink-secondary">
              <p className="mb-3 last:mb-0">
                Study any subtopic of A-Level Chemistry AQA (7405) with revision notes, quizzes, flashcards, exam questions and past papers. Every topic is mapped to the specification so you can revise with confidence.
              </p>
            </div>
          </div>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="mb-4 inline-flex h-11 items-center gap-2 rounded-[10px] border-2 border-border-ink-bold bg-surface-paper-raised px-5 font-bold text-text-ink-primary shadow-[0_3px_0_0_var(--color-elevated-button-shadow)] transition-colors hover:bg-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="17" y1="16" x2="23" y2="16" />
            </svg>
            Filter by module ({modules.length})
          </button>
          {menuOpen && (
            <div className="absolute left-0 top-full z-30 mt-1 max-h-[70vh] w-[min(420px,90vw)] overflow-y-auto rounded-md border-2 border-border-paper-default bg-surface-paper-raised p-2 shadow-paper">
              <p className="px-3 py-2 text-0 font-semibold uppercase text-text-ink-tertiary">Jump to module</p>
              {modules.map((m) => (
                <button
                  key={m.module}
                  type="button"
                  onClick={() => {
                    togglePanel(m.panelId);
                    setMenuOpen(false);
                  }}
                  className="block w-full rounded-sm px-3 py-2 text-left text-1 hover:bg-overlay-black-subtle"
                >
                  {m.module}
                </button>
              ))}
            </div>
          )}
        </div>

        {modules.slice(0, YEAR1_MODULES).map(renderYearCard)}
        <h2 className="mt-10 mb-4 text-2xl font-bold text-text-brand-bold">Year 2</h2>
        {modules.slice(YEAR1_MODULES).map(renderYearCard)}
      </div>
    </CoursePageChrome>
  );

  function renderYearCard(m: { module: string; topics: IndexEntry[]; panelId: string }) {
    const isOpen = openPanels.includes(m.panelId);
    const modNum = m.module.match(/^Module (\d+)/)?.[1] ?? "";
    const modName = m.module.replace(/^Module \d+ - /, "");
    return (
      <div key={m.module} className="mb-3 rounded-md border-2 border-border-paper-subtle bg-surface-paper-raised shadow-paper">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={m.panelId}
          onClick={() => togglePanel(m.panelId)}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        >
          <span className="font-semibold text-text-brand-bold">
            <span className="font-bold">Module {modNum}</span> - {modName}
          </span>
          <span className="flex items-center gap-3">
            <span className="rounded-full bg-overlay-black-default px-2.5 py-1 text-xs font-semibold text-text-brand-bold">{m.topics.length} topics</span>
            <svg
              className={"shrink-0 text-text-ink-tertiary transition-transform duration-200 " + (isOpen ? "rotate-90" : "")}
              xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </span>
        </button>
        {isOpen && (
          <div id={m.panelId} className="grid gap-2 border-t border-border-paper-subtle p-3 sm:grid-cols-2 lg:grid-cols-3">
            {m.topics.map((t) => (
              <a
                key={t.id}
                href={`${BASE}/notes/${t.id}/${t.slug}`}
                className="flex flex-col gap-1 rounded-md p-3 hover:bg-overlay-black-subtle"
              >
                <span className="truncate font-semibold text-text-brand-bold">{t.title}</span>
                <span className="text-xs text-text-ink-tertiary">Revision notes</span>
              </a>
            ))}
          </div>
        )}
      </div>
    );
  }
}
