---
name: sblib
description: Vở ô li, a modern exercise notebook where beginners walk a pencilled path and the teacher's red pen grades real work.
colors:
  paper: "#ffffff"
  grid: "#edf1fa"
  margin-rule: "#f6caca"
  cover: "#d9ecff"
  cover-line: "#c3dcf7"
  surface: "#ffffff"
  ink: "#1d2a4d"
  muted: "#56627f"
  line: "#dce4f2"
  line-strong: "#c3cfe4"
  blue: "#2f80ed"
  blue-ink: "#1b62c4"
  blue-btn: "#1e6bd6"
  blue-btn-ink: "#ffffff"
  blue-soft: "#e6f1ff"
  red-pen: "#d42f32"
  red-soft: "#fff0f0"
  red-line: "#f3b9ba"
  amber: "#9a5b00"
  amber-soft: "#fff3dc"
  practice: "#f4f6fb"
  night-paper: "#0f1830"
  night-grid: "#172240"
  night-margin-rule: "#3d2536"
  night-cover: "#142243"
  night-surface: "#15213f"
  night-ink: "#e6ecfa"
  night-muted: "#a2aecb"
  night-line: "#26365c"
  night-blue: "#6aaeff"
  night-blue-ink: "#92c3ff"
  night-blue-btn-ink: "#0b1430"
  night-blue-soft: "#1a2c52"
  night-red-pen: "#ff7d7f"
  night-red-soft: "#33192a"
  night-red-line: "#6b2e3e"
  night-amber: "#f2b35b"
  night-practice: "#18264a"
typography:
  display:
    fontFamily: "Lexend, Segoe UI, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Lexend, Segoe UI, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  section:
    fontFamily: "Lexend, Segoe UI, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Lexend, Segoe UI, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Lexend, Segoe UI, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Lexend, Segoe UI, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 500
    lineHeight: 1.45
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "1.05rem"
    fontWeight: 600
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  red-pen:
    fontFamily: "Mali, Comic Sans MS, cursive"
    fontSize: "17px"
    fontWeight: 700
rounded:
  check: "6px"
  sm: "8px"
  md: "10px"
  btn: "11px"
  card: "12px"
  label: "14px"
  ex: "16px"
  panel: "18px"
  pill: "99px"
spacing:
  grid: "28px"
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "32px"
  page-x: "48px"
  margin-gutter: "88px"
components:
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.btn}"
    padding: "9px 16px"
  button-primary:
    backgroundColor: "{colors.blue-btn}"
    textColor: "{colors.blue-btn-ink}"
    rounded: "{rounded.btn}"
    padding: "9px 16px"
  pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  pill-blue:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.blue-ink}"
    rounded: "{rounded.pill}"
  pill-red:
    backgroundColor: "{colors.red-soft}"
    textColor: "{colors.red-pen}"
    rounded: "{rounded.pill}"
  stat-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.btn}"
    padding: "6px 12px"
  nav-item:
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "9px 12px"
  nav-item-current:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.blue-ink}"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "22px 24px"
  scenario:
    backgroundColor: "{colors.red-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "12px 14px"
  path-stop:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    size: "60px"
  path-stop-current:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.blue-ink}"
    size: "82px"
  exercise-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.ex}"
    padding: "18px 20px"
  real-task:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.ex}"
    padding: "18px 20px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "9px 11px"
---

# Design System: sblib

## Overview

**Creative North Star: "Vở ô li"**

sblib is a modern exercise notebook. The page is white grid paper with a single faint 28px grid and a pale red margin rule; the sidebar is the notebook's light-blue cover, carrying a white name label, the navigation and the week's streak. The learner walks a pencilled path across the paper, one stop per lesson, and the teacher's red pen grades the stops they have finished. Blue is the learner's own hand: the current lesson, the next action, the progress bar. Red belongs to the teacher alone.

The mood is calm, bright and encouraging: a school notebook made lighter and more modern, never childish. It rejects the category's cartoon mascots and green-button gamification, and it replaces sblib's earlier dark-teal documentation-library look outright. Dark mode is the same notebook at night: deep navy paper, the grid barely visible, blue and red brightened so they still read as pen.

**Key Characteristics:**
- White grid paper (28px cells) with a red margin rule as the page ground; panels and cards sit on it as plain white sheets.
- Light-blue cover sidebar with dark navy ink.
- Blue for action and "where you are now"; red pen only for grades, ticks, checkpoints and real-work scenarios.
- One text face (Lexend), one number face (JetBrains Mono), one hand (Mali) used only for the red pen.
- Light and dark are both first-class; reduced motion turns drawn marks into finished marks.

## Colors

A cool paper-and-ink palette: navy ink on white, a light-blue cover, one blue for the learner, one red for the teacher, and amber held back for caution.

### Primary
- **Learner Blue** (#2f80ed; night #6aaeff): current path stop ring, progress bar fill, focus ring, selected stage, hover borders.
- **Blue Ink** (#1b62c4; night #92c3ff): links, blue text on soft-blue fills, points figures, current nav item text.
- **Button Blue** (#1e6bd6 with white text; night #6aaeff with #0b1430 text): primary button fill only, deepened from Learner Blue so white text passes contrast.
- **Blue Wash** (#e6f1ff; night #1a2c52): current stop fill, blue pills, table headers, inline code, hover rows.

### Secondary
- **Teacher's Red Pen** (#d42f32; night #ff7d7f): grade marks, ticks, completed checkpoints, correct answers, the scenario label, earned badge seals. The direction contract named #E5383B; the build darkened it to #d42f32 for text contrast on white and Red Wash, and the build is the record.
- **Red Wash** (#fff0f0; night #33192a) and **Red Rule** (#f3b9ba; night #6b2e3e): the fill and border of anything the red pen has marked: scenario cards, correct options, passed exercises, earned badges, the toast.

### Tertiary
- **Pencil Amber** (#9a5b00 on #fff3dc; night #f2b35b on #3a2c17): caution pills only (drafts awaiting review, due states that are not grades).

### Neutral
- **Notebook Paper** (#ffffff; night #0f1830): page ground and input wells.
- **Grid Line** (#edf1fa; night #172240): the 28px grid, empty streak days, stage code discs.
- **Margin Rule** (#f6caca; night #3d2536): the single vertical rule 52px from the page edge.
- **Cover Blue** (#d9ecff, edge #c3dcf7; night #142243, edge #22345e): sidebar only.
- **Sheet** (#ffffff; night #15213f): panels, cards, chips, the cover label.
- **Navy Ink** (#1d2a4d; night #e6ecfa): all body text and headings.
- **Pencil Grey** (#56627f; night #a2aecb): secondary text, upcoming-stop codes, captions.
- **Ruled Line** (#dce4f2) and **Strong Rule** (#c3cfe4): card borders and dashed or control borders respectively.
- **Practice Tint** (#f4f6fb; night #18264a): field-experience blocks, neutral feedback, crossed-out wrong answers.

### Named Rules
**The Red Pen Rule.** Red is the teacher's pen and nothing else: grades, ticks, checkpoints, scenarios, earned seals. Never use red for an action button, a navigation state or decoration; a wrong answer is crossed out in grey, not marked red.

**The Two Hands Rule.** Blue is what the learner is doing now; red is what has been checked. A single element never carries both meanings at once.

**The Same Notebook at Night Rule.** Every token has a night value; dark mode changes paper and brightness, never roles.

## Typography

**Text Font:** Lexend (fallback Segoe UI, system-ui, sans-serif). Wide, open letterforms tuned for reading ease, with full Vietnamese diacritics; it carries every heading, body line and label.
**Number Font:** JetBrains Mono (fallback ui-monospace, Menlo) with tabular figures, for lesson codes, points, counts, line numbers and code.
**Hand Font:** Mali (fallback Comic Sans MS, cursive), weights 600 to 700, only inside red-pen marks.

### Hierarchy
- **Display** (700, 2.5rem, line-height 1.2, -0.035em): the page title ("Hành trình"); lesson titles use 2.2rem; both drop to 1.9rem and 1.7rem under 860px.
- **Headline** (700, 1.5rem, -0.025em): panel titles such as the current-lesson card.
- **Section** (600, 1.35rem, -0.02em): lesson block headings, underlined by a 1px Ruled Line.
- **Title** (600, 1 to 1.1rem, -0.01em): exercise, quiz and sub-panel headings.
- **Body** (400, 16px, line-height 1.65, measure 68ch in lesson prose): reading text; panels and exercises use 0.92 to 0.94rem.
- **Label** (400 to 600, 0.74 to 0.86rem): chips, nav counts, captions, path stop labels.
- **Mono figures** (500 to 600, 0.66 to 1.05rem, tabular): stat values, stop codes, XP amounts.
- **Red-pen hand** (700, 15 to 17px in path marks, 1.05rem in toasts): grade words and point awards written by the teacher.

**The One Voice Rule.** Lexend says everything in words; JetBrains Mono only says codes and numbers; Mali only appears as the red pen. A heading in Mono or a label in Mali is wrong.

## Layout

A two-column shell: a 288px cover sidebar and a scrolling main page of grid paper. The page pads 30px top, 48px right and 88px left so content starts right of the margin rule at 52px. The journey view caps at 1150px with a path column (min 420px) and a 400px sticky side column, 32px apart; the lesson view caps at 760px with 30px between blocks.

Spacing follows small steps of 6, 8, 10, 12, 14 and 18px inside components, with 30 to 32px between major blocks; the 28px grid is the visual ground, not a snapping grid.

Breakpoints: at 1180px the journey stacks to one column with the side column first; at 860px the sidebar becomes a sticky top bar (label, level bar, horizontally scrolling nav), the margin rule moves to 18px, the page pads 16px/34px, and the lesson's finish bar shows only the current step with a full-width button.

## Elevation & Depth

Mostly flat paper: sheets sit on the grid with 1px borders, and depth is reserved for the few things that float above the page.

**Shadow Vocabulary**
- **Paper lift** (`0 1px 2px rgba(29,42,77,.06)`): the cover label and the current nav item, a sheet resting on the cover.
- **Panel float** (`0 18px 40px -28px rgba(29,42,77,.35)`): journey side panels.
- **Toast float** (`0 14px 30px -16px rgba(29,42,77,.45)`): point toasts.
- **Current-stop halo** (`0 0 0 8px` Learner Blue at 14%): the enlarged current stop; selected stops use a 5px halo at 18%.
- **Finish bar**: sticky, paper at 92% with an 8px backdrop blur and a top Ruled Line.

**The Paper Not Plastic Rule.** Shadows are soft, navy-tinted and blurred; never hard offset shadows.

## Shapes

Gently rounded sheets: 10px for rows, inputs and code blocks, 11px for buttons and stat chips, 12px for cards and callouts, 14px for the cover label and streak card, 16px for exercises and real tasks, 18px for panels. Chips, stage tabs and progress bars are full pills (99px); path stops are circles; the stage checkpoint is a rounded square (18px).

Line style carries state: dashed borders mean "not yet" (upcoming stops, unearned seals, real tasks awaiting evidence, rest days), solid borders mean done. Red dashes mark a checkpoint not yet passed.

## Components

### Buttons
Plain sheets with one blue action. Default: Sheet fill, Strong Rule border, Navy Ink, 500 weight, 0.94rem, 9px 16px padding, 11px radius; hover turns the border Learner Blue; active nudges down 1px; disabled drops to 50% opacity. Primary: Button Blue fill and border, white text, 600 weight; hover brightens 6%. Link buttons are underlined Blue Ink text.

### Chips and stats
Pills (2px 10px, 0.8rem) in neutral, blue, red and amber variants; coloured variants drop the border and use the wash fill. Stat chips in the header pair a Mono figure (600, 1.05rem) with a grey Lexend caption. Stage tabs are pills with a 22px code disc: Grid Line disc by default, Button Blue disc when selected, Red Wash disc with red code when passed.

### Navigation
The cover sidebar stacks the name label, nav and streak card with 18px gaps. Nav items are 9px 12px rows at 10px radius; hover lays a half-white wash; the current item becomes a white sheet with Blue Ink 600 text and paper lift. The streak week is seven square Mono cells: Grid Line empty, blue filled, blue inset ring for today, a dashed outline for a rest day.

### Path (signature)
A winding pencil line down the paper with circular stops. Upcoming stops are 60px Sheet circles with a 2px dashed border and grey Mono code; done stops turn solid with Blue Ink code and carry a red-pen mark; review stops use red dashes; the current stop grows to 82px with a 3px blue ring, Blue Wash fill and halo. The stage checkpoint is a rounded square in red dashes, filled Red Wash when open, solid when passed. Labels sit beside stops at 0.84rem with a 500 Ink title.

### Red-pen marks (signature)
Hand-drawn SVG ticks, circled scores and "ôn lại" notes in Red Pen, 2.4px round strokes, rotated -9 degrees, Mali 700 for any words. On completion the stroke draws in over 1.1s with the house ease, then the words fade in; under reduced motion the mark appears finished.

### Cards and panels
Panels are white sheets with a Ruled Line border, 18px radius, 22px 24px padding and panel float. The scenario card opening each lesson is a Red Wash sheet with a Red Rule border and a small red label with an icon. Field-experience blocks use Practice Tint with their fixed "Kinh nghiệm làm nghề · không phải trích nguồn" caption, keeping practice visibly separate from cited knowledge.

### Exercises
Ordering, find-the-bug and matching exercises sit in 16px white cards. Rows and options are Paper wells with a Ruled Line border at 10px radius; hover borders blue. A correct answer takes Red Wash and a red border; a wrong one goes Practice Tint, grey and struck through. The real-work task card uses a 1.5px red dashed border until evidence is sent, then a solid Red Rule.

### Inputs
Paper well, Strong Rule border, 10px radius, 9px 11px padding, inherited Lexend; textareas start at 110px and resize vertically. Focus uses the global 2.5px Learner Blue outline offset 2px.

### Report card (Phiếu điểm)
A torn-out notebook page on a solid desk: the main pane drops its grid and margin rule for Desk (#3567a8; night #0a1226), and one sheet (max 820px) lies on it with ragged left and bottom edges drawn in SVG to fit its content. The sheet stays light in both themes (#ffffff; night #eceff7), the one exception to the Same Notebook at Night Rule, so it always contrasts with the desk. Content sits directly on the paper, divided by ruled lines, with no cards inside. The average is circled in red pen; grades in tables are red, ungraded cells are a plain dash.

Grades (0 to 10) are separate from points: "điểm tích lũy" raises the level, "điểm" is a grade. Path stops carry the lesson's grade in a red circle, or a plain tick when ungraded.

### Toasts
Bottom-right white sheets with a Red Rule border and toast float; the point award is written in Mali 700 Red Pen. They rise in over 0.45s.

## Do's and Don'ts

### Do:
- **Do** keep the page ground white paper (#ffffff) with the 28px Grid Line (#edf1fa) grid and the single Margin Rule (#f6caca) at 52px.
- **Do** use Button Blue (#1e6bd6) for the one primary action per view and Learner Blue (#2f80ed) for the current position.
- **Do** reserve Red Pen (#d42f32) for grades, ticks, checkpoints, correct answers and scenarios.
- **Do** set codes, points and counts in JetBrains Mono with tabular figures.
- **Do** use dashed borders for not-yet and solid borders for done.
- **Do** define a night value for every new token and test both themes.
- **Do** let reduced motion show red-pen marks already drawn.

### Don't:
- **Don't** use red for buttons, navigation or decoration; wrong answers are struck through in grey.
- **Don't** use Mali outside red-pen marks, or Mono for headings and prose.
- **Don't** add cartoon mascots, green success buttons, leaderboards or guilt mechanics.
- **Don't** bring back the dark-teal documentation-library look or Lora.
- **Don't** use hard offset shadows; shadows stay soft and navy-tinted.
- **Don't** blur field-experience blocks into cited content; Practice Tint and its caption stay distinct.
