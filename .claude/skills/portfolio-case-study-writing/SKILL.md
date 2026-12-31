---
name: portfolio-case-study-writing
description: Plans, drafts, edits and reviews text for the designer's portfolio case studies on the Eleventy site — header, Context, Problem, My role, Discovery research, Process, Solution, Outcome, Reflection, captions and alt text — and builds each case's facts.md. Use it whenever a task touches a case study page or its facts file: writing, rewriting, shortening or reordering a section, auditing a draft, checking whether a reader understands the product and the problem, checking seniority signals or AI-sounding prose, even if the words "case study" are not used.
---

# Portfolio case study writing

Turns facts the designer provides into case study pages with a clear visual
structure, which make sense to a reader who only scans them.

The designer should not have to check the text again. Earlier drafts were
reviewed once and later rewrites weren't, so mistakes surfaced only when the
designer asked. That is why every text goes through the quality gate below
before the designer sees it, including one rewritten paragraph and a variant
shown in the chat.

## Choose the mode

| Mode | When | Steps |
|---|---|---|
| Small edit | Up to three sentences, captions or alt texts | Edit, quality gate, Before / After table with a Reason column |
| Section edit | Write, rewrite or shorten one section; section order and choice of decisions stay | Draft, quality gate, review, deliver |
| Page work | A new page, several sections, another order or other decisions | Plan and stop, then draft, quality gate, review, deliver |
| Audit | The designer asks what is wrong and hasn't asked for edits | Plan without the structure options, quality gate and both reviewers. No edits |
| Facts | `facts.md` is missing, or the designer adds or corrects information | Facts interview |

In every mode that changes text, first save a copy of the page to a temporary
file outside the repository. The quality gate compares with it.

If the designer asked for a proposal, show the text in the chat after the
quality gate and wait before writing it to the page.

Run the facts interview first, and say why, when `facts.md` is missing or
lacks a fact that the requested text can't do without. For Context and
Problem, those are the facts that answer the reader questions in the section
model. In an audit, list the missing facts as questions instead.

## Read only what the task needs

Read each file once per session. Where sections are named, read only those.

| File | Small edit | Section edit | Page work, audit |
|---|---|---|---|
| The case page | Whole | Whole | Whole |
| `facts.md` next to it | Blocks about the edited text | Context, Product and situation, Page decisions, blocks about the section | Whole |
| `references/section-model.md` | Limits, Rules for every section | Whole | Whole |
| `.claude/docs/writing_guidelines.md` | — | Whole | Whole |
| `.claude/docs/quality_criteria.md` | — | "Attribution" | The core test, "Attribution", "Metric provenance", "Criteria for strong portfolio case study content", "Criteria for visuals" |
| `references/examples.md` | — | The target section | The sections you draft, "Bad example" |

Read the rest only when the case comes up:

- `notes.md` next to the page: in the facts interview, to resolve a `[GAP]`,
  and to check who proposed a decision. Search it, don't read it whole. It is
  the designer's raw material and never a direct source for text.
- `references/visuals.md`: before changing an image, carousel or callout.
- `references/quality-flags.md`: when judging word choice.
- `.claude/docs/decisions_portfolio.md`, `decisions_rules.md`: for a "should
  we…" question. If no row covers it, use the four-step test, and once the
  designer settles it, propose a new row.
- `.claude/docs/my_profile.md`, `market_context.md`: only for positioning,
  never for case facts.

## Ground rules

- **Facts come from `facts.md` and the designer's answers in this session.**
  A figure found only in the page draft or in `notes.md` is unconfirmed:
  earlier AI rewrites have changed numbers.
- **A missing fact becomes `[GAP: question]`.** Keep writing around it. A
  plausible guess is worse than a visible gap, because the designer can't
  defend it in an interview.
- **Examples and old briefs give form and direction only.** Never carry
  their content, numbers or wording into a case.
- **No retrofitting.** Don't add methods, tools or AI use that weren't part
  of the project.
- **NDA work:** anonymise and redact in place; never a "can't show this"
  placeholder.
- **British English.** The US spelling exception is for CV keywords only.

## Facts interview

1. If `facts.md` or `notes.md` doesn't exist, copy it from
   `assets/facts-template.md` or `assets/notes-template.md`. Ask the designer
   to drop raw material into `notes.md` first.
2. Pre-fill `facts.md` from `notes.md` and the page draft, in English. Mark
   every pre-filled line `from draft — unconfirmed`.
3. Put conflicts between sources at the top of Open questions.
4. Ask one question at a time: conflicts, then the "Product and situation"
   table, then each decision's why, alternatives, trade-off and who proposed
   it, then evidence. Use AskUserQuestion when the answer is one of a few
   options. Skip what doesn't apply to this project. "Not recorded" is a
   valid answer: write it down and don't ask again.
5. Write each answer into `facts.md` straight away.

Designers usually feel they have said everything. What is missing is what
the product is and how things were before the project, because both seem
obvious to them, and then why a decision was made, what else was considered
and what proved it.

## Plan, then stop

1. **Story map.** The reader questions, each with the page's answer or "not
   stated". Then one line per H2: what a scanning reader takes from it.
2. **Decision inventory** (for Solution work). Table: decision | why |
   alternatives | trade-off | evidence | owner, each cell ✓ / partial / ✗
   according to `facts.md`, ranked by the section model.
3. **Two structure options** for the target, each with the strongest
   argument against it, and a recommendation.
4. **Page issues.** What the quality gate finds on the whole page, and
   choices under Page decisions that contradict the section model. Those
   choices stay in force until the designer changes them.
5. **Blocking questions.** Five at most.

Then wait. Record the designer's choices in `facts.md` under Page decisions.

## Draft

1. Write the scan view first: the heading, the opening words of each bullet
   or paragraph, the caption. If it doesn't tell the story alone, change
   these words first, then the choice and order of points. For a decision
   card, write the H3 and the labels first, by the steps under Decision card.
2. Fill in the rest within the limits. Selection is the job: most of
   `facts.md` stays unused. Give each point its own short paragraph, bullet or
   caption. For text over a limit, follow "When text is over a limit" in the
   section model.
3. For a new or rewritten section, run the `humanizer` skill once. Facts, "I"
   and "we", British spelling, bold labels and limits must survive it.
4. Add emphasis last, by the rules in `writing_guidelines.md`.

## Quality gate

Run it on every text before the designer sees it. Text that exists only in
the chat goes into a temporary copy of the page first.

**1. Script.** From the repository root:

```
node .claude/skills/portfolio-case-study-writing/scripts/check-page.mjs <page.md> --facts <facts.md> --before <saved copy>
```

- PROBLEMS: fix each one in the text you changed. LENGTH means too many
  points: remove some. In a section or card you may keep them and tell the
  designer why; the 900-word page limit has no exceptions. BLOCK means the
  wrong form: split or restructure. CHECK asks a question: answer it.
- NUMBERS NOT FOUND: correct the number, or show which facts it adds up from.
- ABBREVIATIONS: write out or explain each one a recruiter wouldn't know.
- IN THE PREVIOUS VERSION, NOT IN THIS ONE: numbers, names, and what "I" or
  "we" did. Restore the fact, or put it in the cut log.

The script can't judge meaning. A number it accepts may still be attached to
the wrong thing.

**2. Scan view and visual structure.** Read only that part of the script's
output, as a recruiter who is scanning. If the point of a section can't be
understood from it, rewrite the headings and opening words. Then look at the
STRUCTURE lines: does each section have something to catch the eye?

For every decision card, read the H3 and the labels alone. Name the question
each bullet answers. If the labels don't tell the story, rewrite them. If a
bullet answers no question that the H3 raises, move it or cut it.

**3. Meaning.** Go through the changed text sentence by sentence and answer
each question. A general reread misses these.

- Which line of `facts.md` does it rest on? Is a guess worded as a guess?
- Who proposed it and who decided it? Is the designer's part stated, and is
  someone else's idea not presented as the designer's?
- Does it contradict a reason or a number elsewhere on the page? Do the parts
  add up to the total?
- Does every thing have the name used elsewhere on the page, captions and
  labels included? Does no word stand for two different things? List the
  places to rename in other sections; don't change them unless asked.
- Would a reader who hasn't seen `facts.md` understand it? Does it say what
  changed ("the count moved into the heading"), not how good it is ("a
  simpler layout")?
- What does the reader lose without it? If nothing, cut it. That includes a
  problem that didn't happen and a caption that repeats the text.
- Compared with the saved copy, is a who, a why or a proof gone? Does every
  change still have the difficulty it removes next to it?

Fix what you find and run the script again after the last change. If a
missing fact is only in `notes.md`, quote it and ask the designer to confirm
it. Report problems in sections you weren't asked to change; don't fix them.

## Review

Once the text is in the page file, run in parallel:

- `fact-checker`, always. Give it the page path, the `facts.md` path and the
  name of the changed section, or "whole page".
- `skim-reviewer`, for page work and audits, and for a section edit that
  changed the header, Context, Problem or an H3. Give it the page path and the scan
  view, which the script prints alone with `--scan`. Nothing else: its value
  is that it knows only what the page says.

Then make one round of fixes. Fix every fact-checker finding or turn it into
a `[GAP]`. Apply a skim-reviewer finding about clarity, missing context or
repetition, unless it conflicts with `facts.md`. The page must not get
longer: if a fix needs space, cut something else. Pass the quality gate again.

## Deliver

The diff of the page file is the Before / After. In the chat, give only what
the designer has to act on or might disagree with:

- **GAPs** — questions, one line each.
- **Problems left** — what the script still reports in the changed text, and
  why it stays.
- **Rejected findings** — with a one-line reason.
- **Cut log** — what was removed and from where.
- **Noticed elsewhere** — problems in other sections, one line each.

Never say that something was checked if that step didn't run.

## When the designer finds a problem

Don't fix only that sentence. Look for the same kind of problem on the whole
page, fix it in the text you were asked to change, and list the other places.
Then say which check should have caught it. If none covers it, propose one
line for the quality gate or the script.
