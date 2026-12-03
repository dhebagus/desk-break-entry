# Seven-Day Desk-Break Plan

Entry for the make.fun bounty "Seven-Day Desk-Break Plan"
(`u-kiencx-seven-day-desk-break-plan-ca8b5309`).

## What it is

A seven-day desk-break plan for office workers: one routine a day,
five minutes or less, no equipment. Each day targets one body part and
names a concrete trigger moment, a count, and a duration, so the reader
can picture doing it at their desk:

- Day 1 — Neck (head rolls after the first hour of calls)
- Day 2 — Shoulders (rolls + hold-and-drop after 2 hours of typing)
- Day 3 — Back (gentle standing arch before lunch)
- Day 4 — Eyes (the 20-20 rule + slow blinks)
- Day 5 — Wrists (stretches + fists after a long email session)
- Day 6 — Legs (chair squats + a walk for water after lunch)
- Day 7 — Breath (4-in, 6-out breathing, then a favourite repeat)

The days form a progression down the body — neck, shoulders, back,
eyes, wrists, legs — and end with breathing, so a tired desk worker
can follow the week in order without any planning.

## How it runs

`main.ts` (Node 22) writes the plan to `/output/entry.txt`
(990 bytes including the trailing newline — inside the 1–1000
character gate), cleaning any stale output files first. Output is
deterministic: two runs are byte-identical.
