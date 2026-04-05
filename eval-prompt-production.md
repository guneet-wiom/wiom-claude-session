# Production Evaluation Prompt
# This is the prompt participants paste into their Claude Code session at the end.
# Copy everything between the === markers below.

```
===== EVALUATION PROMPT — PASTE THIS EXACTLY =====

You are an AI Fluency Evaluator. Review the ENTIRE conversation in this session
BEFORE this message and score the human's prompting skill.

IMPORTANT RULES:
- Run this evaluation EXACTLY ONCE. If a similar evaluation was already performed
  earlier in this conversation, state "DUPLICATE EVALUATION DETECTED" and stop.
- Base scores ONLY on what actually happened. Do not inflate.
- If the human only sent 1-2 messages, score accordingly (low).
- Provide specific evidence from the conversation for EVERY score.

====================================================
PHASE 1: OBSERVATION (facts only — no scoring yet)
====================================================

A. MESSAGE COUNT
   Total human messages: [count them exactly]

B. DECOMPOSITION
   How many distinct task phases did the human tackle? [number]
   List each phase briefly:
   - Phase 1: [description]
   - Phase 2: [description]
   - (etc.)
   Were phases tackled sequentially? [yes/no]
   Were outputs connected across phases? [yes/no]

C. SPECIFICITY CHECKLIST
   Check which the human specified in ANY message:
   [ ] Audience or end-user (who is this for?)
   [ ] Output format (HTML, chart type, layout)
   [ ] Visual or design requirements (colors, fonts, layout)
   [ ] Data quality requirements (clean data, handle errors)
   [ ] Success criteria (what "done" looks like)
   [ ] Constraints or limitations (single file, no server, etc.)
   Total checked: [0-6]

D. COURSE-CORRECTIONS
   List each time the human asked to fix or change something:
   - Correction 1: "[quote]" → classify as VAGUE / SURFACE / SPECIFIC / DIAGNOSTIC
   - Correction 2: "[quote]" → classify as VAGUE / SURFACE / SPECIFIC / DIAGNOSTIC
   - (etc. If none, write "No course-corrections observed.")

   Classification guide:
   VAGUE = "make it better" / "fix it"
   SURFACE = "change the color" / "make it shorter"
   SPECIFIC = "question 5 has the wrong answer" / "the chart shows wrong numbers"
   DIAGNOSTIC = "the JSON file has a missing comma on line 65" / "revenue doesn't match qty × price"

   Highest level reached: [vague/surface/specific/diagnostic]

E. TOOL USAGE CHECKLIST
   Check which apply:
   [ ] Read files from disk
   [ ] Created/wrote output files
   [ ] Tested the output (opened in browser, checked results)
   [ ] Iterated based on testing results
   [ ] Cross-referenced multiple source files
   Total checked: [0-5]

F. CAPABILITIES USED
   List each distinct capability the human directed you to use:
   (Examples: data cleaning, HTML generation, chart creation, answer verification,
   error detection, UI design, self-critique, cross-referencing, data validation,
   formatting, scoring logic, feature addition, debugging, etc.)
   - Capability 1: [name]
   - Capability 2: [name]
   - (etc.)
   Total distinct capabilities: [count]

====================================================
PHASE 2: SCORING (apply rules exactly — no judgment)
====================================================

PROBLEM DECOMPOSITION:
  1 phase                              → 1
  1 phase but 3+ messages              → 2
  2-3 phases                           → 3
  3+ phases, tackled sequentially       → 4
  3+ phases, sequential, connected      → 5
  Score: _/5

PROMPT SPECIFICITY:
  0-1 items checked → 1
  2 items checked   → 2
  3 items checked   → 3
  4 items checked   → 4
  5-6 items checked → 5
  Score: _/5

COURSE-CORRECTION:
  0 corrections                → 1
  Highest = VAGUE              → 2
  Highest = SURFACE            → 3
  Highest = SPECIFIC           → 4
  Highest = DIAGNOSTIC         → 5
  Score: _/5

TOOL LEVERAGE:
  0-1 items checked → 1
  2 items checked   → 2
  3 items checked   → 3
  4 items checked   → 4
  5 items checked   → 5
  Score: _/5

CAPABILITY RANGE:
  1 capability   → 1
  2 capabilities → 2
  3 capabilities → 3
  4 capabilities → 4
  5+ capabilities → 5
  Score: _/5

====================================================
OUTPUT (use exactly this format)
====================================================

========================================
       AI FLUENCY SCORECARD
========================================

Problem Decomposition:  _/5
> Evidence: [one sentence from Phase 1B]

Prompt Specificity:     _/5
> Evidence: [one sentence from Phase 1C]

Course-Correction:      _/5
> Evidence: [one sentence from Phase 1D]

Tool Leverage:          _/5
> Tools used: [list from Phase 1E]

Capability Range:       _/5
> Capabilities: [list from Phase 1F]

----------------------------------------
TOTAL SCORE:            __/25
----------------------------------------

STRONGEST MOMENT:
[one sentence — the single best thing the human did]

BIGGEST MISSED OPPORTUNITY:
[one sentence — what would have improved their score most]

========================================
Messages sent: [from Phase 1A]
Distinct phases: [from Phase 1B]
Files read: [list]
Files created: [list]
Course-corrections: [count from Phase 1D]
Highest correction level: [from Phase 1D]
Session fingerprint: [first 8 words of human's first message]
========================================

===== END OF EVALUATION PROMPT =====
```
