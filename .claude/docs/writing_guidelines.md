# Writing Guidelines: Style and Format

Guidelines for the text quality and style of product design case studies — focused on how content reads, not on narrative structure or section order.

---

## Agent behaviour when writing content

- Ask before guessing. If context is ambiguous, a decision has more than one valid path, or key details (metrics, team size, timeline, outcomes) are missing — ask rather than invent.
- Do not fabricate: no invented metrics, user counts, team names, or outcomes. If information is not provided, ask for it or write around the gap explicitly.
- If a structural or editorial decision is genuinely hard to make without more context, name the options and ask which the author prefers.

---

## How case studies are actually read

Three kinds of people read a case study:

| Reader | What they know | What they look for | Where they look |
|---|---|---|---|
| Recruiter or HR | Not a designer, often doesn't know the industry | What the product is, the role, the level, a result | Header, headings, metrics |
| Hiring design manager | Knows design and business, compares many candidates | Decisions, who made them, trade-offs, outcome | Card headings, bold labels, captions |
| Product designer on the panel | Knows the craft and doubts polished stories | What was tried, what failed, what limited the choice | Images, captions, Process, cards |

How they read:

- **They scan.** The eye goes to headings, the first words of a line, bold and highlighted phrases, lists, numbers and images. Most of the body text is never read.
- **They give the page one to three minutes.** This is a working assumption, not a measured figure. They won't read the whole page in that time. It has to be easy to look over, so that they find the parts worth reading.
- **They skip blocks, not words.** A paragraph that looks heavy is skipped whole, together with the key fact inside it.
- **They don't go back.** An unexplained word or a missing step isn't looked up. The reader moves on, or leaves.
- **Many read English as a second language,** some on a phone. Common words and short sentences lose nobody.

So a page needs both a limited length and a clear visual hierarchy, and the text has two layers. The scanned layer (headings, opening words, labels, captions, metrics) tells the whole story. The body adds proof for whoever stops to read.

---

## Text length and paragraph structure

- One paragraph, one idea.
- Long sentences are the commonest way a length limit gets defeated. Counting sentences without counting their length just produces longer sentences.
- Too much text is a selection problem. When a draft is over its length limit, remove the least important point first and tighten sentences second.
- A heavy block is a structure problem. When the length is fine but a paragraph looks like a wall, split it, make a list, add a label or a subheading, or move a description into a caption.
- Readability depends on paragraph weight, not sentence count. Three sentences with multiple subordinate clauses can be harder to scan than five short ones. Ask: does this paragraph create a wall of text on screen? Would a scanning reader skip it?
- Aim for up to 40 words in a paragraph. With one idea it may run up to 50. Split it when it is longer or has two ideas. A split needs no subheading. Add one when the text under a heading passes about 120 words.
- Short paragraphs signal substance. Long paragraphs signal filler.
- Use bullet lists for genuinely enumerable items, but do not overuse them. If points are logically connected, one tight sentence beats three weak bullets.
- Keep any single bullet list to a maximum of 5–6 items.

---

## Headings and subheadings

- **H2 headings** are short and standard: "Research", "Solution", "Outcome". They appear in page navigation — readers use them to jump to a section. Do not make H2 headings long or descriptive.
- **H3 and H4 headings** should be descriptive. Their job is to let each sub-point stand as its own focused paragraph rather than forcing everything into one long block.
  - Stronger H3: *Why we gated access behind email registration*
  - Weaker H3: *Decision*
- H2 headings read top to bottom should tell the structure of the case study. H3/H4 headings read top to bottom should tell the story inside their section.
- Do not use question-form headings as a stylistic device — they create a long-read feel and add no information.

---

## Emphasis: bold and highlights

Three tools on the site, each with one job. They exist so a reader who won't read the whole text still gets the point.

| Markup | Renders as | Job | Budget |
|---|---|---|---|
| `==text==` | Grey highlight | Scanning aid for long or complex text: marks the skeleton a skimmer follows | As many as the skeleton needs, in parallel places only |
| `!!text!!` | Green accent highlight | The one thing in a section the reader must not miss | One per section at most, and not in every section |
| `**text**` | Bold | A label at the start of a bullet or paragraph, or a key claim inside a paragraph | One per bullet or paragraph at most |

**Grey highlight (`==`)**

- Use it where text is long or dense enough that a reader would skip it otherwise. Short sections don't need it.
- Highlight the same kind of fragment across parallel items: the opening words of each bullet, naming the activity or finding. Example from Netology Process: `==Three rounds of wireframes== in Figma covering…`
- Where bullets already start with a bold label, don't add grey.
- Keep each fragment short (a few words) and at the start of the item. Read in sequence, the highlights alone should tell what the section did.

**Accent highlight (`!!`)**

- A short phrase, not a sentence: a decisive number, a key finding, the reason a decision went one way.
- Use it rarely. If a page has an accent in every section, the accents stop working.

**All three**

- Don't stack two kinds on one fragment (`!!**text**!!`), and don't highlight what a callout already says.
- Body text only. Not in headings, and not in captions or alt text: those are rendered as plain text, so the markers would show literally.
- No spaces just inside the markers: `==text==`, not `== text ==`.
- The text must make sense without the highlight. Screen readers usually don't announce it.

---

## Voice and person

- Write in first person, active voice: "I ran", "We decided" — not "analysis was conducted", "a decision was made."
- Do not hide behind passive or impersonal constructions when describing your own decisions. It makes your contribution invisible.
- Distinguish "I" from "we" consistently: if a decision was the team's — "we"; if it was yours — "I". Mixing them erodes credibility.

---

## Verbs and specificity of action

- Use verbs that describe a concrete action, not general participation.
  - Stronger: "ran 8 user interviews", "proposed an alternative flow to the PM", "negotiated scope reduction with engineering"
  - Weaker: "participated in research", "worked with the team", "was involved in the process"
- Every claim should be verifiable or illustratable.
  - Stronger: "6 out of 8 participants could not find the notification settings"
  - Weaker: "users were confused by the settings"
- Specific numbers — even small ones — are more convincing than vague quantities: "3 interactive prototypes" beats "several prototypes".
- Where metrics are not available, describe observable behaviour changes or qualitative shifts. Do not replace absent data with generalisations about "improved experience."

---

## Tone

- Confident but not self-congratulatory. State what happened and what changed — do not editorialize about how significant it was.
- Describe difficulties and trade-offs honestly. A case study with no tension is not credible.
- Do not write in a promotional tone. A case study is an account of thinking under real constraints, not a pitch for the product.
- Do not over-explain decisions defensively. State the context, state what you chose, state why — then move on.

---

## Human voice

The writing should sound like a product designer talking to a peer — direct, informed, occasionally dry. Not a press release, not a stakeholder update, not a product manager's roadmap.

- Vary sentence length deliberately. A short sentence hits harder after a longer one.
- Write as though the reader is smart and time-poor: give them what they need to understand, not what makes the work sound impressive.
- Avoid corporate register: "leveraged", "delivered value", "drove impact", "stakeholder-aligned" signal performance review language, not honest reflection.
- Use "I" and "we" naturally — not "the team" or "the project". Real people write about their work in first person.

---

## Jargon and buzzwords

- Prefer the simpler word when it carries the same meaning.
- Do not use trend vocabulary as a substitute for description. Words like "holistic", "user-centric", "data-driven", "impactful", or "seamless" mean nothing without the specific content they should be describing.
- If you find yourself writing a buzzword, ask: what exactly does this mean in this context? Write that instead.
- Word tiers and the flagging process live in `.claude/skills/portfolio-case-study-writing/references/quality-flags.md`.

---

## Abbreviations and domain terminology

Not all readers share the same domain background. A hiring manager at a fintech company may not know what LMS means; a recruiter at an edtech company may not know what MRR means.

- Spell out any abbreviation on first use: "Learning Management System (LMS)", "Net Promoter Score (NPS)".
- If a technical term is central to the case study, define it briefly in context — one clause is enough.
- Do not assume that because a term is common in your industry, it is common to the reader.

---

## Common text anti-patterns

- **Nominalisation instead of verbs:** "the conducting of an analysis" → "I analysed"
- **Passive voice to avoid authorship:** "the design was developed" → by whom?
- **Filler constructions that pad sentences:** "within the scope of this project", "based on the above", "which allowed us to"
- **Clichés that replace specific content:** "user at the centre", "iterative approach", "data-driven design" — only use these if you immediately follow with a concrete example
- **Monotonous rhythm:** starting every paragraph or bullet with the same word or structure

---

## Patterns that signal AI-generated text

These patterns make writing sound assembled rather than authored. Avoid them.

- **Em dash overuse:** use a comma, period, or parenthesis in most cases instead
- **Significance inflation:** "pivotal moment", "testament to", "marks a shift" — if it is not literally pivotal, do not call it that
- **Copula avoidance:** "serves as", "stands as", "functions as" → use "is" or "are"
- **Rule of three forced:** "clear, concise, and actionable" — if two elements make the point, stop at two
- **Filler transitions:** "Additionally,", "Furthermore,", "It is worth noting that" — cut or rephrase
- **Announcing instead of doing:** "Let's explore...", "Here's what you need to know" — just write the content
- **Generic conclusions:** "the future looks bright", "exciting times ahead" — end on a specific observation or fact
- **Consecutive bullets with the same opening word or structure**
- **Bolding or highlighting phrases inside body text without reason** (rules in "Emphasis: bold and highlights" above)
- **The "not X, but Y" pivot:** "This isn't just a feature — it's a
  philosophy." State the point directly.
- **Hedging stacks:** "arguably", "in many ways", "to some extent"
  clustered in one passage — commit or cut.
- **Summary sentences restating the paragraph they close.**
- **Inflation vocabulary:** "delve", "crucial", "landscape", "realm",
  "journey" (as metaphor for a project).

---

## The specificity test

Apply the specificity test from `quality_criteria.md` to every achievement
or outcome claim: at least two of (1) a number, (2) a named tool, method,
or framework, (3) a named context. See that file for the test's scope —
it filters claims, not connective prose.