import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const PLAN = `7-Day Desk-Break Plan — 5 minutes a day, no equipment.

Day 1 — Neck: after your first hour of calls, tuck your chin and roll your head slowly: 5 circles each way, 30 seconds per side.
Day 2 — Shoulders: after 2 hours of typing, roll both shoulders back 10 times, then lift them to your ears for 5 seconds and drop. Stand up for this one.
Day 3 — Back: before lunch, stand with hands on hips and arch gently backward for 5 seconds, 6 times. Feet planted, knees soft.
Day 4 — Eyes: every 20 minutes, look at something 6 metres away for 20 seconds and blink 10 times slowly. Last 5 minutes of the day: no screen.
Day 5 — Wrists: after a long email session, stretch each wrist back for 15 seconds, then make 10 slow fists. Shake your hands loose.
Day 6 — Legs: after lunch, 10 slow chair squats — stand, sit, stand — then walk to the farthest tap for water.
Day 7 — Breath: close the laptop, breathe in for 4 counts and out for 6, 5 rounds. Then repeat your favourite move from Days 1–6 once.`;

// Clean stale outputs from earlier runs (never the output dir itself).
// PLAN is 989 characters; the trailing newline makes the file 990 bytes,
// inside the competition gate of 1-1000 characters.
mkdirSync(OUT, { recursive: true });
for (const stale of ["entry.txt", "dossier.json"]) {
  const p = `${OUT}/${stale}`;
  if (existsSync(p)) rmSync(p);
}
for (const dir of ["game", "screenshots"]) {
  const p = `${OUT}/${dir}`;
  if (existsSync(p)) rmSync(p, { recursive: true, force: true });
}

writeFileSync(`${OUT}/entry.txt`, PLAN + "\n", "utf8");
