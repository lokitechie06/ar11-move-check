/* Run with: node tests/check.js
   1. Every language has the same keys and {placeholders} as English.
   2. The decision logic gives the expected verdict for a set of scenarios, in every language. */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const files = ["i18n/en.js", "i18n/es.js", "i18n/hi.js", "i18n/te.js", "i18n/zh.js", "js/rules.js", "js/logic.js"];
const src = files.map((f) => fs.readFileSync(path.join(root, f), "utf8")).join("\n");
const api = new Function(src + "\nreturn {S: AR11_STR, RULES: RULES, evaluate: evaluate, nextStep: nextStep, setLang: function(l){ lang = l; }};")();

let problems = 0;
const fail = (msg) => { problems++; console.log("FAIL " + msg); };
const placeholders = (s) => (s.match(/\{\w+\}/g) || []).sort().join();

/* 1. String parity */
const enKeys = Object.keys(api.S.en);
for (const l of Object.keys(api.S)) {
  for (const k of enKeys) {
    if (!(k in api.S[l])) fail(l + ": missing key " + k);
    else if (placeholders(api.S[l][k]) !== placeholders(api.S.en[k])) fail(l + ": placeholders differ in " + k);
  }
  for (const k of Object.keys(api.S[l])) if (!enKeys.includes(k)) fail(l + ": extra key " + k);
}

/* 2. Scenarios. "today" is fixed so deadlines are stable. */
const today = new Date(2026, 11, 9);
const cases = [
  { name: "citizen, not a sponsor", a: { citizen: "yes", sponsor: "no" }, tone: "clear" },
  { name: "citizen sponsor, moved 8 days ago", a: { citizen: "yes", sponsor: "yes", move: "moved", moveDate: "2026-12-01" }, tone: "required", left: 22 },
  { name: "A/G visa", a: { citizen: "no", status: "ag" }, tone: "clear" },
  { name: "Visa Waiver, short stay", a: { citizen: "no", status: "vwp", stay: "no" }, tone: "clear" },
  { name: "other status, short stay", a: { citizen: "no", status: "other", stay: "no" }, tone: "clear" },
  { name: "Visa Waiver, long stay, before 2027-01-08", a: { citizen: "no", status: "vwp", stay: "yes", move: "moved", moveDate: "2026-12-05", pending: "no", account: "no" }, tone: "clear", noDeadline: true },
  { name: "Visa Waiver, long stay, after 2027-01-08", a: { citizen: "no", status: "vwp", stay: "yes", move: "moved", moveDate: "2027-01-10", pending: "no", account: "no" }, today: new Date(2027, 0, 12), tone: "required", left: 8 },
  { name: "green card, overdue", a: { citizen: "no", status: "lpr", move: "moved", moveDate: "2026-11-01", pending: "yes", special: "no", account: "yes" }, tone: "overdue", left: -28 },
  { name: "green card, due today", a: { citizen: "no", status: "lpr", move: "moved", moveDate: "2026-11-29", pending: "no", account: "no" }, tone: "required", left: 0 },
  { name: "student, planning a move", a: { citizen: "no", status: "student", move: "planning", pending: "no", account: "no" }, tone: "required", noDeadline: true },
  { name: "protected case, unsure", a: { citizen: "no", status: "other", stay: "yes", move: "moved", moveDate: "2026-12-08", pending: "yes", special: "unsure", account: "yes" }, tone: "required", left: 9 },
  { name: "has not moved", a: { citizen: "no", status: "other", stay: "yes", move: "none", pending: "yes", special: "no" }, tone: "clear", noDeadline: true }
];

for (const l of Object.keys(api.S)) {
  api.setLang(l);
  for (const c of cases) {
    if (api.nextStep(c.a) !== "result") fail(c.name + ": answers do not reach a result");
    const r = api.evaluate(c.a, c.today || today);
    if (r.tone !== c.tone) fail(l + " / " + c.name + ": tone " + r.tone + ", expected " + c.tone);
    if ("left" in c && (!r.deadline || r.deadline.left !== c.left)) fail(l + " / " + c.name + ": days left " + (r.deadline && r.deadline.left) + ", expected " + c.left);
    if (c.noDeadline && r.deadline) fail(l + " / " + c.name + ": unexpected deadline");
    const text = [r.pill, r.headline].concat(r.reasons, r.notes, r.ready, r.steps.map((s) => s.text + (s.label || ""))).join("|");
    if (!r.pill || !r.headline || /\{\w+\}|undefined/.test(text)) fail(l + " / " + c.name + ": empty or unfilled text");
  }
}

console.log(Object.keys(api.S).length + " languages, " + enKeys.length + " strings each, " + cases.length + " scenarios. Problems: " + problems);
process.exit(problems ? 1 : 0);
