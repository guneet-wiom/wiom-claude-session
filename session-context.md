# Session Context — Claude Code Training Presentations

## Files
- **Session 1**: `C:\Users\gunee\Downloads\claude code\claude-code-context-engineering.html` — COMPLETE
- **Session 2**: `C:\Users\gunee\Downloads\claude code\claude-code-extend-automate.html` — BUILT, needs user review
- **Prototype**: `token-slides-prototype.html` (can be deleted)
- **Helper**: `add-cloud.py` (can be deleted)
- **Images**: `C:\Users\gunee\Downloads\context-engineering-images\` (9 images, only Anthropic diagram embedded)
- **HTTP server**: port 8765

## Audience
- 30-40 non-engineering Wiom team (marketing, ops, sales, design, HR, finance — NO product/tech)
- Tier 1 India, age 25-35
- Skill level: "type and hope" to "used a few slash commands"
- 50% Desktop app, 50% CLI
- All have Claude Code installed
- Presenter: Guneet

## Session 1 — Context Engineering (90 min, Tue March 24, 4-6 PM)
- Status: COMPLETE, user-reviewed and iterated
- 42+ slides covering: Why Context Engineering, Tokens, Attention, n², Context Rot, CLAUDE.md, Auto Memory, Skills, Session Management
- All examples non-technical (marketing, ops, sales, design, HR, finance)
- Anthropic PE vs CE diagram embedded as base64
- Token cloud SVGs for attention visualization
- 3 hands-on exercises
- Anti-patterns moved to before recap

## Session 2 — Extend & Automate (120 min, Thu March 26, 4-6 PM)
- Status: BUILT, awaiting user review
- 42 slides across 6 sections:
  1. MCP & Connected Tools (25 min) — API/MCP explainer, 5 terms, connect Slack/Drive hands-on
  2. Subagents (25 min) — limitations without, intern analogy, built-in types, create custom, agent teams
  3. Automation (20 min) — /loop, scheduled tasks, cron simplified
  4. Hooks (15 min) — email filter analogy, 4 types, "tell Claude to set them up"
  5. Plugins (15 min) — Chrome extension analogy, /plugin browse, install hands-on
  6. Beyond Your Desk (10 min) — remote control, dispatch, headless, continue/teleport
- 4 hands-on exercises
- 5 terms slide ported from beginners deck
- All non-technical examples

## Key Decisions
- No product/tech examples anywhere
- Show Desktop + CLI side by side where possible
- Session 2 = "demystify buzzwords for curious beginners, guide to expertise"
- Each section starts with the PROBLEM, then solution
- Skills section in Session 1 includes: invocation control, permissions, supporting files, /skill-creator
- Session 1 cost slides deleted (session management only)
- 200-line rule slide moved to before skills hands-on
- Session 2: ALL cost/overhead slides removed — focus on discovery and exploration, not cost anxiety
- Session 2: CLI tools callout removed — audience doesn't use terminal tools
- Session 2: Agenda slide and Questions slide REMOVED (user undid them)
- Session 2: GitHub plugin example → Slack plugin example (non-technical)
- Session 2: Marketplace categories: Code Intelligence → Integrations, removed commit/PR/deployment
- Session 2: Added Design + Finance /loop examples
- Session 2: CLI terminal mockup added to subagent "how to spot" slide
- Session 2: sub-agents.png saved at C:\Users\gunee\Downloads\sub-agents.png — pending decision on embed
- Session 2: Now 42 slides

## Critical User Instructions
- Use Playwright only for browser automation
- Do not edit/delete files outside project directory
- Do not use connected tools (Gmail, Slack, Calendar)
- Use agent teams/subagents throughout session as needed

## Pending
- Calendar events NOT yet created (Session 1: Tue Mar 24, Session 2: Thu Mar 26, both 4-6 PM with 30 min buffer)
- Google Form: https://docs.google.com/forms/d/e/1e-sztFMumb4rFuG3G_hxXWv7kbAGD0WuO-BogEf7tO8/viewform
- Session 2 needs user review and iteration
- Remote/dispatch research agent completed — results in tasks folder
