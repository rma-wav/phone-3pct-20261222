// Your Phone at 3%: A One-Line Comedy Contest
//
// Method
// ------
// Brief: ONE original funny sentence, English, <= 140 characters, spoken by
// a phone whose battery just hit 3% and is about to die. It must land on
// first read, feel fresh, and be instantly clear. Target 75-110 characters,
// a concrete detail (charger in another room, maps, photo, alarm), the
// punchline in the last clause, and no jargon. One sentence means one
// terminal full stop: every candidate below is a single sentence.
//
// Candidate pool (>= 20, across >= 4 families)
// --------------------------------------------
// Family A - the owner is making it worse:
//  A1 3% left and you chose flashlight, max brightness, and Maps — I'm not
//     dying, I'm being executed.
//  A2 I'm dying at 3% and your plan is brightness on max and a flashlight —
//     bold leadership.
//  A3 Leave me on 3% and open TikTok again; apparently we're speed-running
//     my funeral.
//  A4 I have 3% and you're filming this in 4K, so at least my death will be
//     beautifully documented.
//  A5 Please, open one more app — I have 3% and a dramatic exit planned.
//  A6 I'm at 3% and you're asking for a hotspot — sir, I am the emergency
//     now.
//
// Family B - the charger is right there:
//  B1 My battery's at 3%, your charger's upstairs, and somehow I'm the one
//     who planned this badly.
//  B2 Your charger is six feet away and I'm at 3%; this is not a tragedy,
//     it's a management issue.
//  B3 If I die at 3%, bury me beside the charger you swore you'd bring.
//  B4 Tell the charger in the other room I waited, tell your alarm I tried,
//     and tell Maps nothing.
//  B5 At 3%, every notification is a jump scare and your charger is
//     apparently in another postcode.
//  B6 I'm not low battery, I'm emotionally unavailable with a charger in the
//     next room.
//
// Family C - one job left, choose:
//  C1 At 3% I can save your alarm, your photos, or your dignity — pick one,
//     quickly.
//  C2 At 3%, I can either wake you at seven or light this room — your call,
//     genius.
//  C3 3% means I can show the map or remember the route, so choose like your
//     holiday depends on it.
//  C4 My last 3% is reserved for your alarm, so yes, that group chat can
//     absolutely wait.
//  C5 I have enough battery for one thing: disappointing you at exactly the
//     wrong moment.
//  C6 At 3%, I will use my final strength to show you the low battery
//     warning one more time.
//
// Family D - a history of neglect:
//  D1 You ignored me at 20%, mocked me at 10%, and now at 3% you want a
//     miracle and directions.
//  D2 I survived your shower playlist and 9,000 screenshots, but 3% is where
//     you ask for directions.
//  D3 I can die quietly at 3%, or you can keep tapping me like that creates
//     electricity.
//  D4 At 3%, I'm less a phone and more a very expensive countdown to you
//     finding a paper map.
//  D5 This is my last 3%, so no, I won't open the camera — you've had 400
//     chances to charge me.
//  D6 I have 3% left, so naturally you've started a software update and a
//     video call with your mum.
//
// Scoring (5 axes, 0-5 each: first-read laugh, freshness, instant clarity,
// concrete detail, punchline-in-last-clause)
// --------------------------------------------------------------------------
//  A1  5 4 5 5 5 = 24   triple escalation, twist reframes dying
//  A4  4 4 5 5 4 = 22   4K death documented, neat but gentler
//  A6  4 4 5 3 5 = 21   "I am the emergency" is a clean reversal
//  D3  4 4 5 3 4 = 20   tapping for electricity, very relatable
//  B3  4 3 5 4 4 = 20   bury me beside the charger, short and sad-funny
//  C2  4 3 5 5 3 = 20   alarm vs flashlight dilemma
//  D1  3 3 5 4 3 = 18   20/10/3 countdown is clear, payoff softer
//  B2  3 3 5 4 3 = 18   management issue, dry rather than a laugh
//  C5  3 3 4 2 4 = 16   abstract, no concrete object to picture
//  B6  3 2 4 4 3 = 16   emotionally unavailable is a well-worn phrase
//  A3  3 3 5 3 3 = 17   speed-running my funeral, familiar internet idiom
//  C6  3 3 5 3 3 = 17   warning one more time, true but predictable
//
// Pairwise, top 5
// ---------------
//  A1 vs A4: A4 is elegant, A1 escalates three bad choices then twists;
//            the twist is the bigger first-read laugh. A1 wins.
//  A1 vs A6: A6's reversal is sharp but hotspot is a thinner picture than
//            flashlight + brightness + Maps all draining at once. A1 wins.
//  A1 vs D3: D3 is the most relatable behaviour, A1 has the stronger final
//            clause and more concrete detail. A1 wins.
//  A1 vs B3: B3 is a lovely epitaph, A1 is a live accusation with momentum;
//            spoken by a dying phone, momentum wins. A1 wins.
//  A4 vs A6 (for runner-up): A4's documented death beats A6 on detail.
//
// Three compressions of the winner
// --------------------------------
//  1. "I only have 3% battery left and you have decided to turn on the
//     flashlight, put the brightness on maximum, and open Maps, so I am
//     not dying, I am being executed." (too long, flabby verbs)
//  2. "3% battery left and you chose the flashlight, max brightness, and
//     Maps — I'm not dying, I'm being executed." (tighter, "battery" and
//     "the" still spare)
//  3. "3% left and you chose flashlight, max brightness, and Maps — I'm
//     not dying, I'm being executed." (95 chars, one sentence, punchline
//     last, every word earning its place)
//
// The em dash does the timing: setup, beat, verdict. "Executed" reframes a
// flat battery as a deliberate act by the owner, which is the joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "3% left and you chose flashlight, max brightness, and Maps — I'm not dying, I'm being executed.";

function validate(line: string): void {
  if (line.length === 0) throw new Error("entry is empty");
  if (line.length > 140) throw new Error(`entry is ${line.length} chars, limit is 140`);
  if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
  if (line !== line.trim()) throw new Error("entry must not have surrounding whitespace");
  const sentences = line.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) throw new Error("entry must be exactly one sentence");
  if (!/[.!?]$/.test(line)) throw new Error("entry must end with terminal punctuation");
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(LINE);
  console.log(`(${LINE.length} characters)`);
}

main();
