import { useMemo, useState } from "react";
import type { QuizQuestion, Subject } from "../data/revision-data";
import { getAllQuizQuestions, getQuizQuestionsByModule, getModules } from "../data/revision-data";

const SPEC = {
  physics: { name: "A-Level Physics", code: "7408" },
  chemistry: { name: "A-Level Chemistry", code: "7405" },
} as const;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i]!;
    a[i] = a[j]!;
    a[j] = tmp;
  }
  return a;
}

type Phase = "select" | "quiz" | "results";

export function QuizRunner({ subject }: { subject: Subject }) {
  const MODULE_LIST = useMemo(() => getModules(subject), [subject]);
  const [phase, setPhase] = useState<Phase>("select");
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<{ questionId: string; correct: boolean }[]>([]);

  const moduleQuestionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const m of MODULE_LIST) {
      counts[m] = getQuizQuestionsByModule(subject, m).length;
    }
    return counts;
  }, [subject, MODULE_LIST]);

  function startQuiz(module: string) {
    const qs = module === "__all__" ? getAllQuizQuestions(subject) : getQuizQuestionsByModule(subject, module);
    setSelectedModule(module);
    setQuestions(shuffle(qs));
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setScore(0);
    setAnswers([]);
    setPhase("quiz");
  }

  function selectAnswer(index: number) {
    if (answered) return;
    setSelectedAnswer(index);
    setAnswered(true);
    const current = questions[currentIndex];
    if (!current) return;
    const correct = index === current.correctIndex;
    if (correct) setScore(s => s + 1);
    setAnswers(a => [...a, { questionId: current.id, correct }]);
  }

  function nextQuestion() {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(i => i + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setPhase("results");
    }
  }

  function retry() {
    startQuiz(selectedModule ?? "__all__");
  }

  function backToSelect() {
    setPhase("select");
    setSelectedModule(null);
  }

  if (phase === "select") {
    return (
      <div className="px-6 pb-6 md:px-0 md:pb-4 md:pt-5 pt-4">
        <div className="px-6 pb-6 md:px-0 lg:pb-9" data-seo-extended="true">
          <div className="rounded-md border-2 border-border-paper-default bg-surface-paper-raised px-7 py-4 shadow-paper max-tablet:px-6">
            <div className="text-2 font-medium leading-[1.65] text-text-ink-secondary">
              <p className="mb-3 last:mb-0">Test yourself on any subtopic of {SPEC[subject].name} AQA ({SPEC[subject].code}) with quick self-marking quizzes. They cover all the key facts so you can be sure you know everything.</p>
            </div>
          </div>
        </div>
        <div className="px-6 md:px-0">
          <h2 className="text-2xl font-bold text-text-brand-bold mb-4">Choose a module to quiz yourself</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <button
              onClick={() => startQuiz("__all__")}
              className="group rounded-lg border-2 border-border-paper-subtle bg-surface-paper-raised p-5 text-left shadow-paper transition-all hover:border-[var(--course-border)] hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-text-brand-bold text-lg">All Modules</span>
                <span className="rounded-full bg-overlay-black-default px-2.5 py-1 text-xs font-semibold text-text-brand-bold">{getAllQuizQuestions(subject).length} questions</span>
              </div>
              <p className="mt-2 text-sm text-text-ink-secondary">Test yourself across every topic in the specification.</p>
            </button>
            {MODULE_LIST.map(mod => {
              const count = moduleQuestionCounts[mod] ?? 0;
              const modNum = mod.match(/Module (\d+)/)?.[1] ?? "";
              const modName = mod.replace(/^Module \d+ - /, "");
              return (
                <button
                  key={mod}
                  onClick={() => startQuiz(mod)}
                  className="group rounded-lg border-2 border-border-paper-subtle bg-surface-paper-raised p-5 text-left shadow-paper transition-all hover:border-[var(--course-border)] hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-text-brand-bold text-lg">
                      {modNum && <span className="text-text-ink-tertiary">Module {modNum}</span>}
                    </span>
                    <span className="rounded-full bg-overlay-black-default px-2.5 py-1 text-xs font-semibold text-text-brand-bold">{count} Q</span>
                  </div>
                  <p className="mt-1 font-semibold text-text-ink-primary">{modName}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (phase === "results") {
    const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
    const passed = pct >= 70;
    return (
      <div className="px-6 pb-6 md:px-0 md:pt-5">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-xl border-2 border-border-paper-default bg-surface-paper-raised p-8 shadow-paper text-center">
            <div className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full ${passed ? "bg-green-100" : "bg-amber-100"}`}>
              <span className="text-4xl font-bold" style={{ color: passed ? "#16a34a" : "#d97706" }}>{pct}%</span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-text-brand-bold">
              {passed ? "Well done!" : "Keep practising!"}
            </h2>
            <p className="mt-2 text-text-ink-secondary">
              You got <span className="font-bold text-text-ink-primary">{score}</span> out of <span className="font-bold text-text-ink-primary">{questions.length}</span> questions correct.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={retry}
                className="inline-flex h-11 items-center justify-center rounded-[10px] border-2 border-border-ink-bold bg-surface-paper-raised px-6 font-bold text-text-ink-primary shadow-[0_3px_0_0_var(--color-elevated-button-shadow)] transition-colors hover:bg-white"
              >
                Try again
              </button>
              <button
                onClick={backToSelect}
                className="inline-flex h-11 items-center justify-center rounded-[10px] px-6 font-bold text-text-brand-bold transition-colors hover:bg-overlay-black-subtle"
              >
                Choose another module
              </button>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-border-paper-subtle bg-surface-paper-raised p-6 shadow-paper">
            <h3 className="mb-4 font-bold text-text-ink-primary">Review your answers</h3>
            <div className="flex flex-col gap-2">
              {questions.map((q, i) => {
                const ans = answers[i];
                return (
                  <div key={q.id} className="flex items-start gap-3 rounded-lg border border-border-paper-subtle p-3">
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${ans?.correct ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {ans?.correct ? "✓" : "✗"}
                    </span>
                    <span className="text-sm text-text-ink-secondary">{q.question}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[currentIndex];
  if (!q) return null;
  const progress = ((currentIndex + (answered ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="px-6 pb-6 md:px-0 md:pt-5">
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-between">
          <button onClick={backToSelect} className="text-sm font-semibold text-text-ink-secondary hover:text-text-ink-primary">
            ← Back to modules
          </button>
          <span className="text-sm font-semibold text-text-ink-secondary">
            Question {currentIndex + 1} of {questions.length}
          </span>
        </div>

        <div className="mb-6 h-2 overflow-hidden rounded-full bg-surface-paper-sunken">
          <div
            className="h-full rounded-full bg-surface-brand-bold transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="rounded-xl border-2 border-border-paper-default bg-surface-paper-raised p-6 shadow-paper md:p-8">
          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-text-ink-tertiary">{q.module}</p>
          <h2 className="text-xl font-bold text-text-ink-primary md:text-2xl">{q.question}</h2>

          <div className="mt-6 flex flex-col gap-3">
            {q.options.map((opt, i) => {
              const isCorrect = i === q.correctIndex;
              const isSelected = i === selectedAnswer;
              let cls = "border-border-paper-subtle bg-surface-paper-raised hover:border-[var(--course-border)] hover:bg-overlay-black-subtle";
              if (answered) {
                if (isCorrect) {
                  cls = "border-green-500 bg-green-50";
                } else if (isSelected) {
                  cls = "border-red-500 bg-red-50";
                } else {
                  cls = "border-border-paper-subtle bg-surface-paper-raised opacity-60";
                }
              }
              return (
                <button
                  key={i}
                  onClick={() => selectAnswer(i)}
                  disabled={answered}
                  className={`flex items-center gap-3 rounded-lg border-2 p-4 text-left transition-all ${cls} ${answered ? "cursor-default" : "cursor-pointer"}`}
                >
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold ${answered && isCorrect ? "border-green-500 bg-green-500 text-white" : answered && isSelected ? "border-red-500 bg-red-500 text-white" : "border-border-paper-subtle text-text-ink-secondary"}`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-text-ink-primary">{opt}</span>
                  {answered && isCorrect && (
                    <svg className="ml-auto h-5 w-5 text-green-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  )}
                  {answered && isSelected && !isCorrect && (
                    <svg className="ml-auto h-5 w-5 text-red-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                  )}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="mt-6 rounded-lg border border-border-paper-subtle bg-surface-paper-sunken p-4">
              <p className="mb-1 text-sm font-bold text-text-ink-primary">
                {selectedAnswer === q.correctIndex ? "Correct!" : "Not quite right."}
              </p>
              <p className="text-sm text-text-ink-secondary">{q.explanation}</p>
            </div>
          )}

          {answered && (
            <div className="mt-6 flex justify-end">
              <button
                onClick={nextQuestion}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border-2 border-border-ink-bold bg-surface-paper-raised px-6 font-bold text-text-ink-primary shadow-[0_3px_0_0_var(--color-elevated-button-shadow)] transition-colors hover:bg-white"
              >
                {currentIndex + 1 < questions.length ? "Next question" : "See results"}
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </button>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-center gap-4 text-sm text-text-ink-secondary">
          <span>Score: <span className="font-bold text-green-600">{score}</span> correct</span>
          <span>·</span>
          <span><span className="font-bold text-red-600">{currentIndex + (answered ? 1 : 0) - score}</span> incorrect</span>
        </div>
      </div>
    </div>
  );
}
