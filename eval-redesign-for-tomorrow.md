# Evaluation Prompt Redesign — Copy-Paste Ready for Tomorrow's Discussion

## The Problem with Current Eval
The current eval prompt asks Claude to **subjectively judge** quality on a 1-5 scale. That's where the variance comes from — "is this a 3 or a 4?" is a judgment call that shifts between runs.

## The Fix: Observation-First, Score-Second
Split the eval into two phases:

**Phase 1 — Extract facts** (highly deterministic):
- Count messages sent
- List files read and created
- Count distinct task phases
- Count course-corrections and classify each one
- List capabilities used

**Phase 2 — Map facts to scores using fixed rules** (no judgment):
- "3+ phases, tackled sequentially → Score 4"
- "At least 1 correction identifying a specific problem → Score 4"
- "Read files + created files + tested output + iterated = 4 yes answers → Score 4"

The key insight: **counting is deterministic, judging is not.** If we make Claude count things first, then apply IF-THEN rules, variance drops from ±2-3 points to ±0-1 point.

## Redesigned Prompt Structure

```
=== PHASE 1: OBSERVATION (facts only, no scoring) ===

A. Count total human messages: [number]

B. DECOMPOSITION: How many distinct task phases did
   the human tackle? [number]
   - Sequential? [yes/no]
   - Outputs connected across phases? [yes/no]

C. SPECIFICITY: Check which the human specified in
   ANY message:
   [ ] Audience/end-user
   [ ] Output format
   [ ] Visual/design requirements
   [ ] Data quality requirements
   [ ] Success criteria
   [ ] Constraints or limitations
   Total checked: [0-6]

D. COURSE-CORRECTIONS: List each time the human
   asked to fix something. Classify each as:
   - VAGUE ("make it better")
   - SURFACE ("change the color")
   - SPECIFIC ("question 5 answer is wrong")
   - DIAGNOSTIC ("JSON has missing comma on line 47")
   Highest level reached: [vague/surface/specific/diagnostic]

E. TOOL USAGE: Check which apply:
   [ ] Read files from disk
   [ ] Created/wrote output files
   [ ] Tested the output (opened in browser)
   [ ] Iterated based on testing results
   [ ] Cross-referenced multiple source files
   Total checked: [0-5]

F. CAPABILITIES: List each distinct capability used
   (e.g., data cleaning, HTML generation, bug fixing,
   answer verification, UI design, self-critique...)
   Count: [number]

=== PHASE 2: SCORING (apply rules exactly) ===

PROBLEM DECOMPOSITION:
  1 phase            → 1
  1 phase, 3+ msgs   → 2
  2-3 phases          → 3
  3+ phases, sequential → 4
  3+ phases, sequential, connected → 5

PROMPT SPECIFICITY:
  0-1 items checked → 1
  2 items           → 2
  3 items           → 3
  4 items           → 4
  5-6 items         → 5

COURSE-CORRECTION:
  0 corrections              → 1
  Highest = VAGUE            → 2
  Highest = SURFACE          → 3
  Highest = SPECIFIC         → 4
  Highest = DIAGNOSTIC       → 5

TOOL LEVERAGE:
  0-1 checked → 1
  2 checked   → 2
  3 checked   → 3
  4 checked   → 4
  5 checked   → 5

CAPABILITY RANGE:
  1 capability  → 1
  2             → 2
  3             → 3
  4             → 4
  5+            → 5
```

## Why This Is More Deterministic
Claude isn't asked "how good was their course-correction on a scale of 1-5?" — it's asked "did they identify a specific problem? yes or no?" Binary/count questions have much less variance than subjective quality judgments.

**Estimated variance reduction**: from ±2-3 points to ±0-1 point on total score.

## What About Temperature?
Claude Code doesn't expose temperature settings to end users. Can't rely on this lever.

## What About Multiple Runs?
Running eval 3x and taking median — not worth it. Confuses participants, undermines trust. Better to make the single eval more deterministic via the redesigned prompt.

## Recommendation
Rewriting the eval prompt from **subjective judgment → factual observation + fixed scoring rules** is the single highest-impact change. Do this before the event.
