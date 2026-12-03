// For the humans who read the box first, then do the thing anyway.
// Side effects include confidence, procrastination, and sudden expertise.
// One-liner entry for "The Most Honest Warning Label for Humans" (make.fun mini).
// The program writes a single warning label for the box of a human being to
// /output/entry.txt and prints it to stdout. Stdlib only, deterministic output.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// The label: three small, universal human truths stacked in warning-label voice.
// 24 words, well inside the brief's 25-word cap and the gate's 180-char cap.
const LABEL =
  "WARNING: Will say it is five minutes away for forty minutes, forget why it entered the room, and believe it is the main character.";

function checkLabel(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Label must not be blank");
  }
  if (text.length > 180) {
    throw new Error(`Label is ${text.length} chars, over the 180-char gate`);
  }
  if (text.split(/\s+/).length > 25) {
    throw new Error("Label is over the 25-word brief limit");
  }
  if (text.includes("\n")) {
    throw new Error("Label must be a single line");
  }
}

checkLabel(LABEL);
if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", LABEL, "utf8");
console.log(LABEL);
