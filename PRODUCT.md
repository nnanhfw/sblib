# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A team of beginners with no technical background who are learning from scratch the knowledge needed to work on product, automation and AI projects: system architecture, Git, security, reading code (Python, JS), SQL, spreadsheets, AI skills/agents and workflow tools such as n8n and Make. They have no programming background, so each lesson has to start from zero and explain why something matters before showing how.

They study in three situations, and the product has to work in all of them:
- **Desktop, long sessions:** reading a whole lesson, often with an editor or Claude Code open alongside.
- **Phone, short sessions:** reading or reviewing in spare moments.
- **Quick lookups while working:** opening a cheatsheet or lesson in the middle of a real task to check something.

## Product Purpose

sblib takes a non-technical person to the point where they can **join a real project** using what they learned there: understanding what the developer or AI is doing, reading and checking code and diffs, designing workflows, and recognizing safety and data risks.

Success means a learner finishes a lesson able to apply it straight away, has skills that can be measured, and can show evidence from real work. sblib should also be **fun and easy to learn**, so beginners keep coming back. That is why gamification is a goal of the product.

## Positioning

Not a general course. The curriculum is tied to real work: the roadmap maps each concrete task (securing a small-shop order app, sales/debt reports, daily reconciliation, the Facebook marketing workflow) to the lessons and cheatsheets needed for it. The learning order is core lessons first, then lessons by task, not A → B → C. Every piece of knowledge is cited from official sources with the date it was checked, so learners can trust it and verify it themselves.

## Operating Context

- Content is organized in tracks: A (Làm dự án, running projects), B (Kiến thức hệ thống, system knowledge), C (Công cụ, tools), D (Build case và portfolio, case studies and portfolio), plus the 80/20 tab (deep learning by principle: Cybersecurity, API, LLM, reading Python/JS code).
- Supporting surfaces: Lộ trình (the roadmap: core lessons plus a task → lessons map), Sổ tay (quick notes), Cheatsheet (tool reference sheets: SQL, Sheets, Python, Git, Firestore rules, terminal…).
- Each lesson has 6 parts: the real-world problem, concepts, content and examples, common mistakes, self-check, sources.
- Learners mark **Đã học** (done) or **Cần ôn** (needs review); skill levels L1–L3 and project evidence are recorded in the Sổ tiến độ (progress log).
- Real-work context used in exercises: portfolio-sized projects a beginner can build and show: a small-shop order app (HTML + JavaScript + Firestore, owner and staff roles), sales and reconciliation reports, a Facebook marketing workflow on n8n. Never the owner's private projects; the shared example is the generic "app đơn hàng".

## Capabilities and Constraints

- Current implementation: plain HTML + JS, `index.html` + `content/<id>.js` (each module calls `LMS.addModule`, and the table of contents lives in `content/curriculum.js`), hosted as a static site (`.nojekyll`). Progress and notes are stored in localStorage.
- **Source citations are mandatory and must be kept:** `[[key]]` references point to sources at the end of the lesson, each module records the date its sources were checked, and `class="practice"` blocks (*Kinh nghiệm làm nghề*, field experience) are marked as advice from practice, separate from cited knowledge. Gamification and redesigns must not blur this line.
- **Gamification is personal only:** streaks, XP, levels, badges and practice exercises. Each person sees only their own progress, with no accounts and no server. No team leaderboard.
- "Practical" means: exercises based on portfolio-sized real projects (order app, reconciliation, Facebook workflow), every lesson ends with something to apply right away (a template, checklist or command), skills are measurable (L1–L3, project evidence), and learners can step into a real project afterwards.
- Not confirmed as fixed constraints (open for future decisions): keeping plain HTML/JS with no build step, keeping data only in the browser, and keeping the interface Vietnamese-only. The current content is in Vietnamese, with technical terms in English.

## Evidence on Hand

- More than 25 written modules in `content/` (A1–A3, B1–B7, C0–C8, D1, P1–P5), with citations and source-check dates (around 11/2026).
- 192 field-experience blocks (`class="practice"`).
- Tool reference sheets in `content/tools.js`; the roadmap and the task → lessons map in `content/curriculum.js`.
- No real learner testimonials or usage statistics. Do not invent any.

## Product Principles

1. **Learn to do real work:** every piece of knowledge has to lead to an action in a real project; theory that doesn't serve a task gets cut or moved to the 80/20 track.
2. **Beginner-first:** assume the learner knows nothing; explain why before how; no unexplained jargon.
3. **Verifiable trust:** cite official sources with the date they were checked; always keep field experience separate from cited material.
4. **Fun that serves learning:** gamification rewards actually learning, practicing and reviewing, not clicks; no dark patterns that put pressure on learners.
5. **Works wherever you study:** long desktop sessions, short phone sessions and quick lookups mid-task all have to work well.

## Accessibility & Inclusion

The audience is non-technical beginners: plain language, a gentle learning curve. The current code already handles dark mode and `prefers-reduced-motion`; keep both.
