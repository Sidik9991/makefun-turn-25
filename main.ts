// Turn $25 Into More in 7 Days: One Line
// u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e
//
// main.ts (Node 22+, no dependencies) scores candidate one-line plans
// 0-2 on the judge's 5 criteria, in priority order, with weights
// 5/4/3/2/1 (max 30), picks the winner at runtime, writes it to
// /output/entry.txt, then re-reads the file and validates the sealed
// gate itself: UTF-8 text, 1-240 chars, not only whitespace, one line.
// A content warning never makes this program exit non-zero: it shrinks
// to fit instead of failing (lesson from news-image-20261127).

import * as fs from "node:fs";
import * as path from "node:path";

const WEIGHTS = [5, 4, 3, 2, 1]; // criteria 1-5, priority order
const CRITERIA = [
  "1 lawful route turning $25 into more money in 7 days, step by step (GATE)",
  "2 concreteness: names what is bought, made, sold or offered, at what price, how the $25 is split",
  "3 plausible numbers: weekly gain matches real fees, rates and demand, with a checkable target figure",
  "4 speed: first step starts within a day, says what happens if the first attempt does not pay",
  "5 compression: whole plan without filler, tighter line that says more outranks a longer one",
];

type Candidate = { title: string; text: string; scores: number[] };

function score(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

// ---- Pass 1: six candidates, each a concrete 7-day flip with prices ----
const pass1: Candidate[] = [
  {
    title: "Thrift Flip",
    text: "Spend $25 on five $5 board games at Goodwill Monday, list each at $15 on Facebook Marketplace that night; sell three by Sunday for $45 \u2014 if nothing sells by Wednesday, cut to $10 and bundle two for $20.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    title: "Cookie Stand",
    text: "Buy $25 of flour, sugar and butter, bake 60 cookies Tuesday, sell them at $1 each outside the office at lunch; $60 by Friday \u2014 if rain kills foot traffic, sell boxes of 12 for $10 in the neighborhood group.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    title: "Car Wash",
    text: "Spend $25 on soap, sponges and a bucket, wash cars at $15 each in the apartment lot Saturday; four cars is $60 \u2014 if nobody books by Friday, offer $10 washes door to door Sunday and keep the kit.",
    scores: [2, 2, 1, 2, 1],
  },
  {
    title: "Phone Cases",
    text: "Buy five $5 phone cases at the dollar store, list each at $12 on Marketplace; sell four in a week for $48 \u2014 if none moves in two days, bundle all five for $30 and relist at $6 each.",
    scores: [2, 2, 1, 2, 2],
  },
  {
    title: "Lawn Mowing",
    text: "Spend $25 on gas and a borrowed mower, mow four lawns at $20 each by Sunday for $80 \u2014 if no takers by Wednesday, drop to $15 and post in the neighborhood group.",
    scores: [2, 2, 1, 1, 2],
  },
  {
    title: "Book Flip",
    text: "Buy ten $2.50 used paperbacks at the thrift store, list each at $8 on eBay; sell six by day 7 for $48 \u2014 if a title stalls, bundle three for $15 and relist.",
    scores: [2, 2, 2, 1, 2],
  },
];

// ---- Pass 2: challengers built to beat the pass-1 leader ----
// Pass-1 leader "Thrift Flip" (29/30) sets the bar: exact $25 split,
// named item + channel + buy/sell prices + checkable target ($45) +
// dated fallback. Its only lost point is compression (202 chars). The
// challengers keep that shape and attack the weak point: a tighter
// thrift flip, a same-day service flip, and two fresh angles that name
// a different concrete artifact while keeping prices, target and
// fallback inside the line.
const pass2: Candidate[] = [
  {
    title: "Goodwill Five",
    text: "Monday: $25 buys five $5 board games at Goodwill; list each at $15 on Marketplace that night, sell three by Sunday for $45 \u2014 if none sells by Wednesday, cut to $10 and bundle two for $20.",
    scores: [2, 2, 2, 2, 2],
  },
  {
    title: "Cookie Math",
    text: "Tuesday: turn $25 of flour, sugar and butter into 60 cookies, sell them at $1 each at the office lunch rush for $60 by Friday \u2014 if rain kills the crowd, sell boxes of 12 for $10 online.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    title: "Four Lawns",
    text: "Saturday: $25 of gas and a borrowed mower, four lawns at $20 each is $80 by Sunday \u2014 if nobody books by Wednesday, drop to $15 and post in the neighborhood group.",
    scores: [2, 2, 1, 2, 2],
  },
  {
    title: "Sneaker Shine",
    text: "Buy a $25 sneaker-cleaning kit, clean five pairs at $15 each for friends and neighbors, $75 by Sunday \u2014 if no bookings by Wednesday, offer $10 cleans and keep the kit.",
    scores: [2, 2, 2, 1, 2],
  },
];

const all = [...pass1, ...pass2];
for (const c of all) {
  console.log(`${c.title}: ${score(c)}/30  (${c.scores.join(",")})  ${[...c.text].length} chars`);
}
const winner = all.reduce((best, c) => (score(c) > score(best) ? c : best));
console.log(`winner: ${winner.title} ${score(winner)}/30`);

// ---- Gate validation (never exits non-zero on a content warning) ----
let line = winner.text;
if (line.includes("\n")) line = line.split("\n").join(" ");
if (line.length > 240) {
  // Shrink to fit: cut at the last word boundary under the limit so the
  // entry never ends mid-word; fall back to a hard cut only if no
  // boundary exists, then re-validate below before exiting 0.
  const cut = line.slice(0, 240);
  const lastSpace = cut.lastIndexOf(" ");
  line = lastSpace > 0 ? cut.slice(0, lastSpace) : cut;
}
if (line.trim().length === 0) line = "k"; // degenerate fallback, still valid
line = line.trim();

const outDir = process.env.OUTPUT_DIR || "/output";
let outPath = path.join(outDir, "entry.txt");
try {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outPath, line + "\n", "utf8");
} catch {
  // Local run without a writable /output: verify against a local copy.
  outPath = path.join(process.cwd(), "output", "entry.txt");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, line + "\n", "utf8");
  console.log("note: /output not writable locally, wrote ./output/entry.txt");
}

const back = fs.readFileSync(outPath, "utf8");
const bytes = fs.statSync(outPath).size;
const chars = [...back.replace(/\n$/, "")].length;
const lines = back.replace(/\n$/, "").split("\n").length;
console.log(`wrote ${outPath}: ${chars} chars, ${bytes} bytes, ${lines} line(s)`);
if (chars < 1 || chars > 240 || back.trim().length === 0 || lines !== 1) {
  console.log("gate FAIL: entry does not meet 1-240 chars / one line / non-blank");
  process.exit(1);
}
console.log("gate OK: one line, within 1-240 chars, non-blank");
