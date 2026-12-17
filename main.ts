// Umbrella Excuse — the umbrella explains itself, in its own voice.
// Gate: UTF-8 text, 1..280 characters, one line, English, no links or lists.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 280;

// Wind as a talent scout, ribs as staff handing in notice, and a quiet
// retirement under café furniture: concrete umbrella detail, one twist.
const EXCUSE =
  "I didn't vanish; I heard the wind auditioning me as a parachute, " +
  "felt two ribs resign, and retired under a café table.";

function checkExcuse(text: string): string {
  const trimmed = text.trim();
  if (trimmed !== text) throw new Error("excuse must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("excuse must stay on one line");
  if (/https?:\/\//i.test(text)) throw new Error("excuse must not contain a link");
  if (!text.startsWith("I ")) throw new Error("the umbrella must speak for itself");
  const count = Array.from(text).length;
  if (count === 0 || count > LIMIT) {
    throw new Error(`excuse is ${count} characters, gate allows 1..${LIMIT}`);
  }
  return text;
}

function main(): void {
  const line = checkExcuse(EXCUSE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`umbrella excuse written (${Array.from(line).length} chars)`);
}

main();
