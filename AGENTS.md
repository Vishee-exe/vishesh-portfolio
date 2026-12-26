# AGENTS.md — Permanent Project Development Instructions

This file defines the mandatory workflow, rules, and verification standards for AI coding agents working in `Portfolio/`.

---

## 1. Workspace Boundaries

- **`Reference/` is strictly READ-ONLY.** Never create, modify, rename, or delete any file inside `Reference/`.
- **All new project files belong in `Portfolio/`.**
- **Personal data source of truth:** Once Phase 3 is implemented, all personal content, branding, experience, projects, skills, and social links must live in `Portfolio/src/data/portfolio.js`. Never hardcode personal data in UI components.

---

## 2. Pre-Task Checklist (Mandatory Before Every Task)

Before writing code or making changes for any phase or prompt:

1. Read `Portfolio/AGENTS.md` (this file).
2. Read `Portfolio/docs/memory.md` to load current project context and constraints.
3. Read `Portfolio/docs/progress.md` to verify current phase, completed work, and pending items.
4. Read the relevant phase section in `Portfolio/docs/phases.md`.
5. Read `Portfolio/docs/architecture.md` and `Portfolio/docs/design.md` for technical and visual specifications.
6. Inspect the actual files in `Portfolio/src/` before editing.

---

## 3. Post-Task Checklist (Mandatory After Every Task)

After completing work for any prompt or phase:

1. **Verify the implementation** (run lint/build/tests as applicable to the phase; never claim a check passed unless actually executed and observed).
2. **Append** a new sequential entry (`PROMPT-XXX`) to `Portfolio/docs/project.md` (never overwrite or delete previous entries).
3. **Update** `Portfolio/docs/progress.md` with accurate percentages, checkboxes, and timestamps (IST).
4. **Update** `Portfolio/docs/memory.md` with the latest state, decisions, and exact next task.
5. **Update** `Portfolio/docs/phases.md` status and checkboxes for the active phase.
6. **Update** `Portfolio/docs/learning.md` when a new implementation phase introduces React, JS, CSS, or tooling concepts.
7. **Update** `Portfolio/docs/architecture.md`, `Portfolio/docs/design.md`, or `Portfolio/docs/prd.md` whenever requirements or design/architecture decisions change.

---

## 4. Permanent Rules

1. **Never modify `Reference/`.**
2. **Never change the design without explicit user instruction.** Preserve the exact Neo-Brutalist UI, UX, layout, colors, typography, borders, shadows, animations, custom cursor, marquee, and section order from `Reference/`.
3. **Never overwrite development history.** `Portfolio/docs/project.md` is strictly append-only.
4. **Never fabricate personal information.** Keep missing information (e.g., project descriptions, live URLs, resume PDF, avatar photo, Web3Forms access key, LeetCode username if any) clearly marked as pending.
5. **Never fabricate completion status or test results.** Only report verified outputs.
6. **Never expose credentials or secrets.** Never commit `.env` files or write API keys/tokens into `project.md` or source code. Redact secrets if they appear in prompts.
7. **Never introduce unnecessary dependencies.** Stick to the approved stack (React, Vite, Tailwind CSS, Custom CSS, Framer Motion if required, Remix Icons, GitHub REST API, Web3Forms).
8. **Never perform unrelated refactoring.** Keep changes scoped to the active phase.
9. **Never commit, push, or deploy without explicit user permission.**
10. **Phase-by-phase discipline:** Work on one phase at a time. At the start of a phase, explain the objective, approach, and files to be created/modified. At the end, verify acceptance criteria, report test results, update docs, and wait for user instruction before starting the next phase.
11. **Beginner-friendly explanations:** Explain important implementation and technical decisions in simple English and beginner-friendly Hinglish so the project owner learns every concept in context.
