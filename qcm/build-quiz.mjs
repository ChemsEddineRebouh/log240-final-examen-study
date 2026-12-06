// Génère quiz.html à partir des fichiers qcm-*.md de ce dossier.
// Usage : node build-quiz.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const files = readdirSync(dir).filter((f) => /^qcm-.*\.md$/.test(f)).sort();

function parseFile(name) {
  const raw = readFileSync(join(dir, name), "utf8").replace(/\r\n/g, "\n");
  const lines = raw.split("\n");
  const title = (lines.find((l) => l.startsWith("# ")) || name).replace(/^# /, "").replace(/^QCM — /, "");
  const objectifs = (lines.find((l) => l.startsWith("**Objectif")) || "").replace(/\*\*/g, "");

  // Exercice (tout ce qui suit un titre "# Exercice")
  const exIdx = lines.findIndex((l) => /^# Exercice/.test(l));
  const exercise = exIdx >= 0 ? lines.slice(exIdx).join("\n") : null;
  const body = exIdx >= 0 ? lines.slice(0, exIdx) : lines;

  const questions = [];
  let cur = null;
  let mode = null; // 'text' | 'opts' | 'expl'
  const push = () => { if (cur) questions.push(cur); cur = null; };
  for (const line of body) {
    const h = line.match(/^## (Q\d+)\s*—\s*(.*)$/);
    if (h) {
      push();
      cur = { id: h[1], topic: h[2].trim(), text: [], options: [], answer: null, explanation: [] };
      mode = "text";
      continue;
    }
    if (!cur) continue;
    if (line.trim() === "---") { push(); mode = null; continue; }
    const o = line.match(/^- ([A-F])\) (.*)$/);
    if (o && mode !== "expl") { cur.options.push({ letter: o[1], text: o[2] }); mode = "opts"; continue; }
    const r = line.match(/^\*\*Réponse :\*\*\s*([A-F])/);
    if (r) { cur.answer = r[1]; continue; }
    const e = line.match(/^\*\*Explication :\*\*\s*(.*)$/);
    if (e) { cur.explanation.push(e[1]); mode = "expl"; continue; }
    if (mode === "text") cur.text.push(line);
    else if (mode === "expl") cur.explanation.push(line);
  }
  push();

  for (const q of questions) {
    q.text = q.text.join("\n").trim();
    q.explanation = q.explanation.join("\n").trim();
    if (!q.answer || q.options.length < 2 || !q.options.some((o) => o.letter === q.answer)) {
      throw new Error(`${name} ${q.id} : question mal formée (réponse ou choix manquants)`);
    }
  }
  const key = name.replace(/^qcm-/, "").replace(/\.md$/, "");
  // PDF des notes de cours (dossier parent) : cours08 -> ../cours08.pdf, cours12-0 -> ../cours12-0.pdf
  const num = key.match(/^cours(\d+(?:-\d+)?)/);
  const pdfName = num ? `cours${num[1]}.pdf` : null;
  const pdf = pdfName && existsSync(join(dir, "..", pdfName)) ? `../${pdfName}` : null;
  if (!pdf) console.warn(`  (aucun PDF trouvé pour ${key})`);
  // Résumé détaillé : resumes/<key>.md
  const resumePath = join(dir, "resumes", `${key}.md`);
  const summary = existsSync(resumePath) ? readFileSync(resumePath, "utf8").replace(/\r\n/g, "\n") : null;
  if (!summary) console.warn(`  (aucun résumé trouvé pour ${key})`);
  const shortPath = join(dir, "resumes", `${key}.court.md`);
  const summaryShort = existsSync(shortPath) ? readFileSync(shortPath, "utf8").replace(/\r\n/g, "\n") : null;
  return { key, file: name, title, objectifs, questions, exercise, pdf, summary, summaryShort };
}

const courses = files.map(parseFile);
const total = courses.reduce((n, c) => n + c.questions.length, 0);
const template = readFileSync(join(dir, "quiz-template.html"), "utf8");
const data = JSON.stringify(courses).replace(/</g, "\\u003c");
writeFileSync(join(dir, "quiz.html"), template.replace("/*__DATA__*/null", data), "utf8");
console.log(`quiz.html généré : ${courses.length} cours, ${total} questions`);
for (const c of courses) console.log(`  - ${c.key} : ${c.questions.length} questions${c.exercise ? " + exercice" : ""}${c.summaryShort ? " + fiche express" : ""}${c.summary ? " + résumé" : ""}`);
