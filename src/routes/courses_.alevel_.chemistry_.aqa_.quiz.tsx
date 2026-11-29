import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/courses.alevel.physics.aqa.quiz.css?raw";
import { CoursePageChrome } from "../components/course-page-chrome";
import { QuizRunner } from "../components/quiz-runner";

export const Route = createFileRoute("/courses_/alevel_/chemistry_/aqa_/quiz")({
  head: () => ({ meta: [{ title: "A-Level Chemistry (AQA) – Quiz" }] }),
  staticData: { importedDocument: { html: { "className": "nunito_1108b859-module__PeczNG__variable petrona_fa7dd870-module__6bMB2G__variable cognito2024_ab30ece5-module__G-MjoG__variable eb_garamond_f58e1592-module___-3Nkq__variable", "lang": "en", "style": { colorScheme: "light" } as import("react").CSSProperties }, body: { "className": "bg-surface-paper-canvas font-[family-name:var(--font-nunito)]" } } },
  component: QuizPage,
});

function QuizPage() {
  return (
    <CoursePageChrome activeTab="quiz" css={capturedCSS} subject="chemistry">
      <QuizRunner subject="chemistry" />
    </CoursePageChrome>
  );
}
