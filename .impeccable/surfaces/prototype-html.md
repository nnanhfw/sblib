---
version: 1
slug: "prototype-html"
primary_target: "prototype.html"
related_targets: []
---

# Surface brief: sblib gamified prototype

- Scope: separate clickable prototype `prototype.html` (reuses `content/*.js`); new look for the shell, the Hành trình tab, and one lesson page. Production `index.html` untouched.
- Mode: Operate (Hành trình) + Read (lesson page).
- Audience/job: non-technical beginners learning from scratch; desktop long sessions, phone short sessions, quick lookups mid-task. Fix: not returning, not knowing where to start, reading without practice, invisible progress, dry material.
- Proof: real curriculum, roadmap, quizzes; real-work tasks from roadmap (order app, reconciliation, Facebook workflow; no private projects). Sample exercises authored by Claude, marked as drafts pending review.
- Constraints: keep citations, source-check dates, practice blocks; personal-only gamification (no leaderboard, no account required); light + dark mode both; reduced motion; Vietnamese glyphs in every face. Prototype stores its own state under a separate localStorage key and only reads existing progress.
- Rewards order: real-work evidence (+80–150) > correct quiz > on-time review > reading. Streak tolerates one rest day. No guilt mechanics.
- Open: final XP numbers and level names; exercises for all lessons (later, user-reviewed).

## Direction contract

- THESIS: sblib is a modern exercise notebook: the learner walks a pencilled path across grid paper and the teacher's red pen grades real work. Refuses the category's cartoon-mascot, green-button gamification and the current dark docs library.
- OWN-WORLD: White paper with one faint 28px grid and a pale red margin rule; light-blue cover sidebar (#D9ECFF) with dark navy ink; action and current-lesson blue (#2F80ED); red pen (#E5383B) reserved for grades, ticks, checkpoints and scenarios. Lexend carries all text; JetBrains Mono only for lesson codes and numbers; Mali handwriting only inside red-pen marks. Dark mode is the same notebook at night: deep navy paper, grid barely visible, blue and red brightened.
- STORY: The learner opens Hành trình, sees where they are on the path and today's one lesson with a real work scenario, starts it, practises with ordering / find-the-bug / matching exercises, submits real-work evidence, and watches the red pen grade the stop and the path advance toward "Sẵn sàng vào dự án thật".
- FIRST VIEWPORT: Left light-blue cover sidebar (notebook label with name and current stage, nav, streak week). Main: "Hành trình" title with three stat chips right (points·level, streak, today's tasks); stage label; winding pencil path down the left-centre with done stops red-pen graded, the current stop enlarged in blue, upcoming stops dashed, the stage checkpoint in red dashes; current-lesson card to the right with scenario and the primary "Bắt đầu" button.
- FORM: Con đường (winding path), surface roll position 3 of 3 dealt (seed:38230fabb832640b); world: Vở ô li, IMPECCABLE'S PICK in direction roll seed:99f787685325c944, steered lighter, more modern, calmer grid. Signature move: red-pen grading drawn onto a stop when a lesson or real task completes.
- FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
