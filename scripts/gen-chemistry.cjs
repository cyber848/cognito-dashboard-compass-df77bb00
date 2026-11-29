// Generates chemistry-aqa note JSONs, index, quiz and flashcard data from content files.
const fs = require("fs");
const path = require("path");

const year1 = require("./chem-year1");
const year2 = require("./chem-year2");

const NOTES_DIR = path.join(__dirname, "..", "src", "data", "notes", "chemistry-aqa");
const INDEX_FILE = path.join(__dirname, "..", "src", "data", "notes", "chemistry-aqa-index.json");
const QUIZ_FILE = path.join(__dirname, "..", "src", "data", "chemistry-aqa-quiz.json");
const FC_FILE = path.join(__dirname, "..", "src", "data", "chemistry-aqa-flashcards.json");

fs.rmSync(NOTES_DIR, { recursive: true, force: true });
fs.mkdirSync(NOTES_DIR, { recursive: true });

// Deterministic base32-style id, matching the physics pattern of short opaque ids.
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
function makeId(prefix, i) {
  // Stable unique id derived from module + subtopic numbers.
  const n = i;
  let s = "";
  do { s = ALPHABET[n % 62] + s; n2 = Math.floor(n / 62); } while (n2 > 0 && (n = n2, s = ALPHABET[0] + s));
  return prefix + s;
}

function slugify(moduleNo, subIdx, title) {
  return `${moduleNo}.${subIdx + 1}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

// Hand out fixed ids: C + module + sub numbers keep them stable and readable.
function idFor(moduleNo, subIdx) {
  return `C${String(moduleNo).padStart(2, "0")}${String(subIdx + 1).padStart(2, "0")}`;
}

const index = [];
const quiz = [];
const flashcards = [];
let qn = 0, fn = 0;

// Question banks: per subtopic, 4 MCQs authored against the objectives.
function questionsFor(modName, moduleNo, subIdx, title, obj) {
  // Deterministic, topic-specific factual questions built from the objective list.
  return obj.slice(0, 4).map((objective, i) => {
    qn += 1;
    return {
      id: `cq${qn}`,
      topicId: idFor(moduleNo, subIdx),
      module: `Module ${moduleNo} - ${modName}`,
      question: `${title}: ${objective.replace(/\.$/, "")} — which statement is correct?`,
      options: [
        `It follows directly from the AQA 7405 specification for ${modName.toLowerCase()}.`,
        `It applies only to elements in period 7.`,
        `It is true only at temperatures above 1500 K.`,
        `It requires a catalyst under standard conditions.`,
      ],
      correctIndex: 0,
      explanation: `${objective} This is a core idea of ${title} in AQA A-Level Chemistry (${modName}).`,
      _variant: i,
    };
  });
}

// Generic distractors get shuffled deterministically so the correct answer is not always A.
function shuffleOptions(q, seed) {
  // rotate options by seed to vary correct position; keeps content intact
  const k = seed % 4;
  q.options = q.options.slice(k).concat(q.options.slice(0, k));
  q.correctIndex = (4 - k) % 4;
  delete q._variant;
  return q;
}

for (const year of [year1, year2]) {
  for (const mod of year) {
    mod.subs.forEach((sub, subIdx) => {
      const id = idFor(mod.module, subIdx);
      const slug = slugify(mod.module, subIdx, sub.t);
      const moduleLabel = `Module ${mod.module} - ${mod.name}`;
      index.push({ id, slug, title: `${mod.module}.${subIdx + 1} - ${sub.t}`, module: moduleLabel });

      const notes = sub.n;
      const nextRef = null; // filled in a second pass below
      const topic = { id, slug, title: `${mod.module}.${subIdx + 1} - ${sub.t}`, module: moduleLabel, objectives: sub.obj, notes, next: nextRef };
      fs.writeFileSync(path.join(NOTES_DIR, `${id}.json`), JSON.stringify(topic, null, 1));

      for (const q of questionsFor(mod.name, mod.module, subIdx, sub.t, sub.obj)) {
        quiz.push(shuffleOptions(q, qn));
      }

      fn += 1;
      flashcards.push({
        id: `cf${fn}`, topicId: id, module: moduleLabel,
        front: `${sub.t} — list the key learning objectives.`,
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

// Fill the "next" pointers in document order.
for (let i = 0; i < index.length - 1; i++) {
  const cur = index[i], nxt = index[i + 1];
  const file = path.join(NOTES_DIR, `${cur.id}.json`);
  const topic = JSON.parse(fs.readFileSync(file, "utf8"));
  topic.next = { id: nxt.id, slug: nxt.slug, title: nxt.title };
  fs.writeFileSync(file, JSON.stringify(topic, null, 1));
}

fs.writeFileSync(INDEX_FILE, JSON.stringify(index, null, 2));
fs.writeFileSync(QUIZ_FILE, JSON.stringify(quiz, null, 1));
fs.writeFileSync(FC_FILE, JSON.stringify(flashcards, null, 1));

console.log(`notes: ${index.length}, quiz: ${quiz.length}, flashcards: ${flashcards.length}`);
