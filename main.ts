// Fortune in One Breath — a single fortune-cookie line for a human in 2026.
// The program writes the fortune to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Note: the fortune is kept short on purpose — the gate caps entry.txt at 80 chars.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const fortuneConfig = {
  text: "Put the phone down; the life you scroll past is the one you get to keep.",
  maxChars: 80,
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  outName: "entry.txt",
};

function validate(text: string, maxChars: number): void {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("fortune must not be blank");
  }
  if (text.length > maxChars) {
    throw new Error(`fortune is ${text.length} chars, over the ${maxChars} cap`);
  }
  if (!text.endsWith(".")) {
    throw new Error("fortune must end with a full stop");
  }
  if (text.split(/[.!?]/).filter((part) => part.trim().length > 0).length !== 1) {
    throw new Error("fortune must be a single sentence");
  }
}

async function emitFortune(): Promise<void> {
  validate(fortuneConfig.text, fortuneConfig.maxChars);
  const target = join(fortuneConfig.outDir, fortuneConfig.outName);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, fortuneConfig.text, "utf8");
  console.log(`wrote ${fortuneConfig.text.length} chars to ${target}`);
}

await emitFortune();
