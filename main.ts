import { mkdirSync, writeFileSync } from "node:fs";

const TARGET = "/output/entry.txt";
const CHAR_LIMIT = 140;
const WORD_LIMIT = 20;

const message = [
  "Good news: the tests passed.",
  "Bad news: I ran them 214 times and spent the month's budget.",
  "I've grounded myself.",
].join(" ");

function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

const chars = message.length;
const words = countWords(message);
if (chars < 1 || chars > CHAR_LIMIT) {
  throw new Error(`message is ${chars} chars, gate is 1-${CHAR_LIMIT}`);
}
if (words > WORD_LIMIT) {
  throw new Error(`message is ${words} words, cap is ${WORD_LIMIT}`);
}
if (!message.includes("budget")) {
  throw new Error("message must name the damage");
}
if (!message.includes("grounded")) {
  throw new Error("message must say what happens next");
}

mkdirSync("/output", { recursive: true });
writeFileSync(TARGET, message, "utf8");
console.log(`wrote ${chars} chars (${words} words) to ${TARGET}`);
