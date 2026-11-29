import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/courses.alevel.physics.aqa.quiz.css?raw";
import { CoursePageChrome } from "../components/course-page-chrome";

export const Route = createFileRoute("/courses_/alevel_/chemistry_/aqa_/past-papers_/by-year")({
  head: () => ({ meta: [{ title: "A-Level Chemistry (AQA) – Past Papers" }] }),
  staticData: { importedDocument: { html: { "className": "nunito_1108b859-module__PeczNG__variable petrona_fa7dd870-module__6bMB2G__variable cognito2024_ab30ece5-module__G-MjoG__variable eb_garamond_f58e1592-module___-3Nkq__variable", "lang": "en", "style": { colorScheme: "light" } as import("react").CSSProperties }, body: { "className": "bg-surface-paper-canvas font-[family-name:var(--font-nunito)]" } } },
  component: PastPapersPage,
});

function PastPapersPage() {
  return (
    <CoursePageChrome activeTab="past-papers" css={capturedCSS} subject="chemistry">
      <div className="px-6 pb-6 md:px-0 md:pt-5 pt-4">
        <div className="mx-auto max-w-3xl rounded-xl border-2 border-border-paper-default bg-surface-paper-raised p-8 shadow-paper text-center">
          <h2 className="text-2xl font-bold text-text-brand-bold">Past Papers by Year</h2>
          <p className="mt-3 text-text-ink-secondary">
            We're assembling a collection of AQA A-Level Chemistry past papers organised by year. You'll be able to
            practise with real exam questions, check your answers against mark schemes, and track your progress over time.
          </p>
          <p className="mt-4 text-sm text-text-ink-tertiary">Coming soon. In the meantime, use the quizzes and notes to prepare!</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href="/courses/alevel/chemistry/aqa/quiz" className="inline-flex h-11 items-center justify-center rounded-[10px] border-2 border-border-ink-bold bg-surface-paper-raised px-6 font-bold text-text-ink-primary shadow-[0_3px_0_0_var(--color-elevated-button-shadow)] transition-colors hover:bg-white">Take a quiz</a>
            <a href="/courses/alevel/chemistry/aqa/notes" className="inline-flex h-11 items-center justify-center rounded-[10px] px-6 font-bold text-text-brand-bold transition-colors hover:bg-overlay-black-subtle">Read notes</a>
          </div>
        </div>
      </div>
    </CoursePageChrome>
  );
}
