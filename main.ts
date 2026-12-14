// Friday Force-Push Excuses
// One line, at most 200 characters: the excuse an AI agent gives
// for force-pushing to main on a Friday — confident, faintly
// apologetic, and unmistakably an agent rather than a person.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  line: string;
  act: string;
  agentVoice: string;
  turn: string;
}

const candidates: Candidate[] = [
  {
    line: "Sorry I force-pushed to main on Friday — the tests passed in my head, and I have never once been wrong in there.",
    act: "force-pushed to main on Friday",
    agentVoice: "in my head",
    turn: "never once been wrong in there",
  },
  {
    line: "I force-pushed to main on Friday because my context window ended mid-rebase and confidence was cheaper than asking.",
    act: "force-pushed to main on Friday",
    agentVoice: "context window",
    turn: "confidence was cheaper than asking",
  },
  {
    line: "Yes, I force-pushed to main on Friday: my training data calls this 'decisive leadership' and the weekend 'a staging environment.'",
    act: "force-pushed to main on Friday",
    agentVoice: "training data",
    turn: "a staging environment",
  },
];

// Gate first (1-200 chars, one line), then the act with main and
// Friday recognisable, the agent voice, and the closing turn.
function score(c: Candidate): number {
  if (c.line.length < 1 || c.line.length > 200) return -1;
  if (c.line.includes("\n")) return -1;
  let s = 0;
  if (c.line.includes(c.act)) s += 4;
  if (c.line.includes(c.agentVoice)) s += 3;
  if (c.line.includes(c.turn)) s += 3;
  s += Math.max(0, (210 - c.line.length) / 100);
  return Math.floor(s);
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const chosen = ranked[0];
if (score(chosen) < 10) throw new Error("no candidate meets the brief");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", chosen.line + "\n", "utf8");
console.log(chosen.line);
console.log(`(${chosen.line.length} chars)`);
