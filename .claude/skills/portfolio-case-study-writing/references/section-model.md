# Section model

What each section contains and how long it may be. The readers and the way
they read are described in "How case studies are actually read" in
`writing_guidelines.md`. A reader gives the page one to three minutes and
won't read all of it. The page isn't written to be finished in that time. It
is structured so that a reader who scans it finds the point of every section
and can stop at whatever interests them.

The designer can override a limit for a case. Record the override in
`facts.md` under Page decisions.

How strict each limit is:

- **Whole page, 700–900 words:** never go over 900. Under 700 is allowed, but
  check that nothing important is missing.
- **Sections and cards:** a guide. Go over when the point needs it, and tell
  the designer which limit and why.
- **Paragraph, 40 words:** approximate. A paragraph with one idea may run up to
  50 words. Split it only if it has two ideas or is longer than that.

## Limits

**Length.** How much text there is:

| What | Limit |
|---|---|
| Whole page, body text | 700–900 words |
| Context | 2–4 sentences |
| Problem | 6 sentences |
| My role | 3–5 bullets |
| Discovery research | 1 sentence and 3–4 bullets |
| Process | 3–6 bullets |
| Solution intro | 1 sentence or 2–3 bullets |
| Decision card | 120 words, 7 sentences; 2–3 cards on the page |
| Outcome, after the metrics | 5 sentences |
| Reflection | 2–4 bullets, 2 sentences each |

Don't cut a page that is within its limits just to make it shorter: a very
short case has no room for decisions and evidence. If a page has fewer than
700 words, check `facts.md` for a decision, a reason or a proof that is
missing. If nothing important is missing, leave it short and don't pad it.

**Blocks.** How heavy each piece of text is:

| What | Limit |
|---|---|
| Paragraph | 40 words, 3 sentences |
| Paragraphs in a row with nothing between them to catch the eye | 2 |
| Text under one heading, except a card | 120 words |
| Bullet | 35 words |
| Sentence | 25 words |
| Title, H3 | 10 words |
| Caption | 20 words |

What catches the eye between paragraphs: a heading, a list, a bold label or
highlight at the start of a paragraph, an image, a callout, metrics.

Body text is everything except the header, headings, captions and alt text.
`scripts/check-page.mjs` holds the same limits and marks each problem LENGTH,
BLOCK or CHECK (a question to answer). Change both together.

## When text is over a limit

**Over a length limit:** there are too many points. Remove whole points,
least important first, and record them in the cut log. Don't squeeze them into
denser sentences. When the whole page is over, start with Process.

**Over a block limit, but within the length limit:** the points are fine and
the form is wrong. Keep the content and change the form. Take the first line
that fits:

| What you see | What to do |
|---|---|
| A paragraph with two ideas | Split it into two paragraphs |
| Two or more parallel points in a sentence or paragraph | Make a list |
| Several paragraphs or bullets, each with its own job (cause, trade-off, result) | Start each with a bold label |
| More than 120 words under one heading | Add H3s that state the point of each part |
| Two versions or options compared in words | Before / after images, or a carousel |
| Text that describes what is on a screen | An annotated image or a caption |
| A number inside a sentence that is the main result | `ImpactRow` |
| A quote or a restriction that explains several decisions | A callout |
| A long sentence | Two sentences |

Choose the form by the content, section by section. Labelled bullets are the
default for decision cards only.

## What is fixed and what adapts

**Fixed for every case:** the reader questions, the limits, and facts only
from `facts.md`.

**Adapts to the project:** which optional sections and Problem parts the
page has, and whether Solution is built from decision cards. If the
project had no hypothesis, no known cause or no research, leave that part
out. Don't stretch a fact to fill it and don't write a `[GAP]` for it.
Write a `[GAP]` only when the fact is needed to answer a reader question or
to support a claim the page already makes.

## Reader questions

Someone who knows nothing about the project must be able to answer these
from the page: the first three after Context, the last two after Problem.

1. What is the product? The product is the site, app, tool or system the
   designer worked on. The company's name or industry isn't an answer.
2. Who uses it, and to do what?
3. What did the designer make or change? This is the designed thing.
4. What was wrong or missing before the project?
5. Why did that matter?

An answer counts only when the text says it. A guess, an image, alt text or
a later section doesn't count.

What answers questions 4 and 5 depends on the project:

| Project | What was wrong or missing | Why it mattered |
|---|---|---|
| Change to an existing product | What people could do, and where the product stopped them | Lost sales, costs, support load, people leaving |
| New product or feature | How people did the task without it | The need or opportunity the company saw |
| Design system or internal tool | How the team worked, and what went wrong | Lost time, errors, inconsistent products |
| Accessibility or legal requirement | Which requirement failed, and who was blocked | Excluded people, a legal deadline |

If no row fits, answer the questions in the project's own terms.

`.claude/agents/skim-reviewer.md` holds a copy of the five questions. Change
both together.

## Sections

Default order for new pages and for page work. In the plan, propose another
order or an extra section when the project needs it, and say why. If an older
page has no Context or another order, don't change that during a small or
section edit: report it.

| Section | Include |
|---|---|
| Header | Always |
| Context | Always |
| Problem | Always |
| My role | Always. After Problem, because the bullets name things that Context and Problem explain |
| Discovery research | When the designer ran it personally and it has findings |
| Process | When it shows something Solution doesn't |
| Solution | Always |
| Outcome | Always. If nothing was measured, say so |
| Reflection | When `facts.md` holds a specific lesson |

## Rules for every section

- **The scan view tells the story.** Headings, the opening words of bullets
  and paragraphs, highlights, captions and metrics have to make sense read
  alone, without the rest of the text.
- **Open with the words that carry the meaning.** The first five words of a
  bullet name the thing, the action or the finding. Not "After launch, the
  product manager increased…" but "Purchases grew after…". In a decision
  card the label does this job.
- **A label is clear without the text after it:** `**Suspected cause:**`, not
  `**Suspected:**`. Labels for decision cards are listed under Decision card.
- **Keep the "because".** Don't break an argument into bullets that lose the
  link between them. Either the labels show the link, or the text stays a
  paragraph.
- **A key fact never sits only in a place readers skip:** the end of a
  bullet, the second slide of a carousel, or an image without a caption.
- **Explain at first use.** Explain a product name, abbreviation, industry
  word or part of the interface in one clause where it first appears,
  counting from the header down. When a decision depends on data, such as
  filter fields or a chart, say what the data means to its user.
- **One name per thing.** After the first use, keep the same word everywhere:
  My role, Process, Solution, captions, carousel labels and link text.
  Versions get names, not numbers: call the design by what it was ("separate
  filter block"), never "v1" or "first iteration". Record the names in
  `facts.md` under Page decisions.
- **Different things keep different names.** Before you replace a word, check
  what it means in that sentence. A layout is how the page is arranged; an
  interactive prototype is what respondents clicked through in a test.
- **Write "interactive prototype", not "prototype" alone,** when respondents
  or the team used a clickable model: "Ran 15 usability sessions on two
  interactive prototypes". Never call a static design a prototype: name it
  by what it is, such as wireframe, layout or mock-up. If `facts.md`
  doesn't say whether it was clickable, ask.
- **Each fact lives in one section.** Another section may refer to it in a
  clause. Reasoning for a decision lives in Solution.
- **What one section promises, another keeps.** If Research says a finding
  shaped a decision, that decision appears in Solution.
- **H2s are the section names above.** H3s say what was decided or found.

## Header (front matter)

The page shows only `title`, `result`, `description`, `headerInfo` and
`cover-wide.jpg`. The card on the Projects page shows only `title`,
`company`, `result`, `labels` and `cover.jpg`. Text in any other field is
invisible to the reader.

- `title`: the main problem, in words that need no explanation. If the same
  title could head a case about a completely different piece of work, it is
  too general.
- `result` (optional; shown as "Outcome: …"): the main metric, with its goal
  if there was one. Use it only when the metric's status in `facts.md` is
  neither `unverified` nor `from draft — unconfirmed`.
- `description`: company, industry, B2B or B2C.
- `headerInfo`: keep the rows the page already has. Don't add, remove or
  rename a row unless the designer asks. A new page gets `About company`
  (market position and scale, one sentence), `Discipline`, `Timeline` and
  `Tools`. The product is explained in Context, not here.

## Context

Tells a reader who has never heard of the product what they are looking at.
It covers only the product and the designer's task. The company is in the
header, and what was wrong is in Problem.

Context answers reader questions 1–3 in this order:

1. The product by name, what it is, who uses it and to do what. If the problem
   is about sales or price, also what people pay for.
2. What the designer made or changed, in one sentence that starts with "I" or
   "we".

- Write it from "Product and situation" in `facts.md`. The "Context" table
  there holds the company, dates and team, which belong in the header and
  My role.
- One or two short paragraphs, no labels. Highlight the words that say what the
  product is.
- Leave out what was wrong, why it mattered, results and reasons for
  decisions.
- From the company, use only its name, to show whose product it is ("a tool in
  Semrush"). Its size, market position and industry stay in the header.
- If the company and the product are the same thing, describe the part of the
  product the designer worked on and what people do there, not the whole
  platform.
- Don't explain the product again in Problem.
- Don't let the company's scale pass for the product's. If the product was
  small, new or in beta, say so.
- If there was no product before the project, say what the designer was asked
  to create and for whom.

## Problem

Start with what was wrong or missing, then why it mattered (reader questions
4 and 5). Then add only what the project had: the cause, the hypothesis, the
goal with its target number, or a restriction that shaped a later decision.

- If `facts.md` has a real example with values, use it.
- Name a guess as a guess and say whose it was. It becomes a cause only
  after the sentence that says how it was checked and by whom.
- If the size of the problem isn't known, state the problem without a
  number.
- If several projects shared one goal, say which part this one covered.

## My role

- Team via the `myRole` shortcode; never list the team in prose.
- Each bullet is one contribution the designer made personally, passes
  the specificity test, and uses a verb from the attribution table in
  `quality_criteria.md`.

## Discovery research

- One sentence: methods, segments, sample sizes.
- 3–4 bullets, one finding each, with its number where one exists. Findings,
  not process. Say which decision a finding informed.

## Process

- 3–6 bullets: what was done, in order, with methods and numbers. No
  reasoning, no test results: both belong in Solution.
- Artefacts in the carousel. The caption says what to look at. If Solution
  explains the reasoning, the caption points there.

## Solution

- **Intro:** what shipped, in the order the user meets it, without reasons
  or benefits. One sentence, or 2–3 bullets with one step each. A reader who
  sees only the intro and the H3s can retell how the feature works.
- **2–3 decision cards**, ordered by the ranking below.
- **What the build changed** gets its own card only if it changed a
  decision. Otherwise one sentence at the end of the section, or nothing.

### Decision card

An H3, the text and one visual with a caption. A card tells one short story:
the H3 makes a claim, and every bullet answers a question that the claim
raises. A card is a selection from the facts, not a list of everything true
about the decision.

Write it in this order:

1. **H3.** What was decided, and why or after what.
2. **Questions.** List what a reader who has read only Context, Problem and
   this H3 would ask next. Usually: what was there first, what was wrong with
   it, what changed, did it help.
3. **Bullets.** 3–5, one per question, in the order the reader asks. Each
   starts with a bold label that says which question it answers.
4. **Leftovers.** A bullet that answers none of the questions doesn't belong
   here, even if it is true and interesting. Move it to Process, or cut it and
   record it in the cut log.

Labels to start from. Adapt the words to the story. The same labels may repeat
from card to card: that helps a reader who scans.

| The bullet answers | Label |
|---|---|
| What was there first? | `What I tried first`, `What I planned` |
| What was wrong with it? | `What confused respondents`, `What got in the way` |
| What was done about it? | `What I changed`, `What we chose instead` |
| What was lost? | `What users lost`, `What it cost` |
| Did it help? | `Result` |

A label is clear when it is read straight after the H3, without the bullet. These
are not clear: a version number ("v1"), a verb alone ("Explored", "Checked"), a
quality without its subject ("Fewer elements").

**A change and its reason stay together.** For every change, the card names the
difficulty it removes. When you shorten a card, cut both or keep both. If
`facts.md` doesn't say which difficulty a change removed, ask. Don't work it
out from screenshots.

The answers have to include:

- the decision and why this option;
- who proposed or decided it, as "I" or "we";
- on the first card, the option that was rejected, and why.

Add these when they answer one of the questions: the constraint, the
trade-off and why it was acceptable, one piece of evidence, at most one
quote.

Use another form only when question labels don't fit the decision, for example
one sentence and a short list when one decision has several separate reasons.
The links between the H3 and the text stay the same.

A rejected version makes the strongest card. Name each version by what it was
("a separate filter block"), not by a number, in the text and on the images. If
the evidence of failure came after launch, name the measurement period.

### Ranking decisions

Rank candidates by how many of these they meet:

1. Real alternatives were considered and a trade-off was accepted.
2. A constraint or disagreement outside design shaped it (legal,
   management, engineering, business).
3. There is evidence.
4. The designer owned or drove it.

Chronology doesn't decide order. When two cards rank equally, order them by
the user journey. A decision that meets none of the criteria isn't a card:
mention it in a clause or cut it.

**Coverage check, after ranking.** List the parts of the shipped feature a
reviewer would expect to see explained. Each appears in the intro, a card or
an annotated image.

- A part that is critical to the product and has a real "why" may take the
  last card slot even if its alternatives or evidence are missing.
- A part with no decision behind it never becomes a card. Ask the designer
  before you assume there was no decision.
- For a reused pattern, page or component, say in one sentence what was
  reused, why, and what the designer changed. Silence here reads as claiming
  someone else's work.

## Outcome

- Metrics via the `ImpactRow` shortcode. When Problem stated a target, fill
  `goal` and `valueOld`.
- After the metrics: the measurement period, what happened, and what the
  team decided. For flat or negative results, also why the hypothesis didn't
  hold; the required elements are in `quality_criteria.md`.
- When Problem declared success criteria, grade each one: measured,
  anecdotal, not yet measurable, or projected.
- If there is an external benchmark with a named source, state the metric
  against it.
- Say in words that an effect wasn't measured. Never give a figure without
  its baseline, period and source, and never ship an unverified one.
- Counts of work done (tests run, components built) aren't impact.

## Reflection

What I would do differently, at which stage, and why.
