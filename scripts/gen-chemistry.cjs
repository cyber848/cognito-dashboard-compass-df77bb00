// Generates chemistry-aqa note JSONs, index, quiz and flashcard data from content files.
const fs = require("fs");
const path = require("path");

const years = [require("./chem-year1.cjs"), require("./chem-year2.cjs")];
const questionBanks = [require("./chem-questions-year1.cjs"), require("./chem-questions-year2.cjs")];

const NOTES_DIR = path.join(__dirname, "..", "src", "data", "notes", "chemistry-aqa");
const INDEX_FILE = path.join(__dirname, "..", "src", "data", "notes", "chemistry-aqa-index.json");
const QUIZ_FILE = path.join(__dirname, "..", "src", "data", "chemistry-aqa-quiz.json");
const FC_FILE = path.join(__dirname, "..", "src", "data", "chemistry-aqa-flashcards.json");

fs.rmSync(NOTES_DIR, { recursive: true, force: true });
fs.mkdirSync(NOTES_DIR, { recursive: true });

function slugify(moduleNo, subIdx, title) {
  return `${moduleNo}.${subIdx + 1}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

// Stable readable ids: C + module number + subtopic number.
function idFor(moduleNo, subIdx) {
  return `C${String(moduleNo).padStart(2, "0")}${String(subIdx + 1).padStart(2, "0")}`;
}

const index = [];
const quiz = [];
const flashcards = [];
let qn = 0, fn = 0;

const allTopics = [];

for (let y = 0; y < years.length; y++) {
  const bank = questionBanks[y];
  for (const mod of years[y]) {
    mod.subs.forEach((sub, subIdx) => {
      const id = idFor(mod.module, subIdx);
      const slug = slugify(mod.module, subIdx, sub.t);
      const moduleLabel = `Module ${mod.module} - ${mod.name}`;
      const title = `${mod.module}.${subIdx + 1} - ${sub.t}`;
      index.push({ id, slug, title, module: moduleLabel });
      allTopics.push({ id, slug, title, objectives: sub.obj, notes: sub.n });

      const qs = bank[mod.module];
      if (!qs || qs.length < 3) throw new Error(`No question bank for module ${mod.module}`);
      for (const q of qs) {
        qn += 1;
        quiz.push({
          id: `cq${qn}`, topicId: id, module: moduleLabel,
          question: q.q, options: q.o, correctIndex: q.c, explanation: q.e,
        });
      }

      fn += 1;
      flashcards.push({
        id: `cf${fn}`, topicId: id, module: moduleLabel,
        front: `${sub.t} — what are the key ideas to learn?`,
        back: sub.obj.map((o, i) => `${i + 1}. ${o}`).join(" "),
      });
      fn += 1;
      flashcards.push({
        id: `cf${fn}`, topicId: id, module: moduleLabel,
        front: `Summarise ${sub.t}.`,
        back: sub.n.map((html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()).join(" "),
      });
    });
  }
}

// Write note files with "next" pointers in document order.
allTopics.forEach((topic, i) => {
  const nxt = allTopics[i + 1] || null;
  const { notes, ...meta } = topic;
  fs.writeFileSync(
    path.join(NOTES_DIR, `${topic.id}.json`),
    JSON.stringify({ ...meta, notes, next: nxt ? { id: nxt.id, slug: nxt.slug, title: nxt.title } : null }, null, 1)
  );
});

fs.writeFileSync(INDEX_FILE, JSON.stringify(index, null, 2));
fs.writeFileSync(QUIZ_FILE, JSON.stringify(quiz, null, 1));
fs.writeFileSync(FC_FILE, JSON.stringify(flashcards, null, 1));

console.log(`notes: ${index.length}, quiz: ${quiz.length}, flashcards: ${flashcards.length}`);
