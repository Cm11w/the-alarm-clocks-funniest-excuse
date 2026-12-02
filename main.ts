import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT = "I checked your 3 a.m. screen time, so at seven I tagged you 'do not resuscitate.'";

function assertValidEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry text must not be empty or whitespace only.");
  }
  if (/[\n\r]/.test(text)) {
    throw new Error("Entry text must not contain newlines.");
  }
  const length = Array.from(text).length;
  if (length < 1 || length > 100) {
    throw new Error(`Entry text length must be 1..100 characters, got ${length}.`);
  }
}

function main(): void {
  assertValidEntry(ENTRY_TEXT);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
}

main();
