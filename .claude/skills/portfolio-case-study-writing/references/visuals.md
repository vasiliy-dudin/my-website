# Visuals: images, carousels, callouts

Reviewers come to a portfolio to see the work, so this file is not an
argument for fewer images. It decides which images do a job, and stops
the page turning into a gallery the reader scrolls past.

**Only use shortcodes the site already has.** Available: `projectSection`,
`image`, `carousel`, `callout`, `myRole`, `ImpactRow` / `impact`. Never invent one —
an unknown shortcode breaks the build. If a rule below needs a component
that doesn't exist yet, say so and use the nearest available option.

## Image budget per page

- Header: one, `cover-wide.jpg`. The template places it under the header
  rows.
- Each decision card in Solution: one visual, always.
- Elsewhere: at most one supporting set, normally the Process artefacts.
- Anything beyond that is cut.

Every image needs a reason to exist, a caption saying what to look at,
and alt text. Criteria in `quality_criteria.md`.

## Cover images

`cover-wide.jpg` is the first picture of the product the reader sees. The
template gives it no caption. Context comes right after it and explains it.

So it shows the designed thing in the product, with interface text in
English that can be read at 920 px width.

`cover.jpg` is the image on the Projects page card, 450 px wide. It shows
the product too: brand graphics tell the reader nothing about the work.

If a cover breaks these rules, tell the designer what it should show. Don't
replace the file yourself.

## Which form to use

| Situation | Form |
|---|---|
| One image carries a decision or a finding | Single `image` with a caption |
| Two versions of one artefact, compared | `carousel`, each slide labelled with what it shows, not a version number |
| 3–4 artefacts of one kind, supporting rather than deciding | `carousel` |
| A dense UI screenshot that needs explaining | Single image with 3–5 numbered annotations baked into it |
| The image only shows that work happened | Cut it |

Annotations replace prose about the interface; never write both. Keep
each to a short phrase naming an element and why it is that way.

An annotated image may carry one lead-in sentence, and only for what an
annotation can't hold: what was reused from elsewhere, and what the
designer's own scope was. Never a summary of what the image shows.

The `image` shortcode has a `caption` parameter. Use it for the caption
of a single image.

## Carousels

Readers engage far less with anything past the first slide of a
carousel, and often don't advance at all. A labelled chip selector — the
`carousel` shortcode's `label` and `chipsLabel` — reduces that problem,
because the labels say what else is there, but it doesn't remove it.

Use a carousel when:

- The slides are a set the reader is meant to compare (versions of one
  screen, variants of one component, steps of one flow), **or**
- Several artefacts of the same kind support one point and putting them
  inline would add a screen of scrolling for the reader.

Rules:

- **Nothing essential past slide 1.** If a reviewer would miss the
  argument by never advancing, the content belongs inline. The shipped
  solution is never behind another slide.
- Slide 1 is the most important one, not the earliest in time — except
  in a version comparison, where chronological order is the point.
- 2–4 slides. More means the set is doing several jobs; split or cut.
- Every slide has a `label` (2–4 words, says what the slide is) and a
  caption saying what to look at.
- Alt text on every slide.
- At most two carousels per page.
- Never a carousel for a single image. Use `image` with `caption`.

Do not use a carousel to keep material that failed the image budget. A
carousel hides length; it doesn't remove it.

## Callouts

A callout is a short block set apart from the body. Use the paired
shortcode `{% callout %}…{% endcallout %}`.

A callout earns its place only when both are true:

1. A reader who skims the page and reads nothing else must still get
   this, and
2. It would lose force inside a paragraph — because it is someone
   else's words, or a constraint that explains more than one decision,
   or an admission about what is not known.

Permitted types, and nothing else:

| Type | What it holds |
|---|---|
| Evidence quote | A verbatim user or stakeholder line, with the speaker's role |
| External constraint | A limit imposed from outside design that shapes several decisions, stated once and referred to later |
| Honesty statement | What could not be measured, or was not validated, and why |

Never a callout for: the decision itself (that is the H3), the
trade-off (that is a sentence in the card), a metric (that is the
`ImpactRow`), a summary of the section, or anything already emphasised
in bold or a highlight.

Budget: at most one per section and three per page, never two in a row.
Two callouts near each other cancel out — the reason bold in every
sentence fails.

**Callout text counts against the card and page word budgets.** Moving a
sentence into a callout does not buy space.
