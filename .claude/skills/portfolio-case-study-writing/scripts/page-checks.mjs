import { countWords, plainText, splitSentences } from "./page-parser.mjs";

// The same limits are stated in references/section-model.md. Change both together.
const PAGE_WORD_LIMIT = 900;
const PAGE_WORD_MINIMUM = 700;
const SENTENCE_LIMITS = { "Context": 4, "Problem": 6, "Outcome": 5 };
const BULLET_LIMITS = { "My role": 5, "Discovery research": 4, "Process": 6, "Solution": 3, "Reflection": 4 };
const CARD_SENTENCE_LIMIT = 7;
const CARD_WORD_LIMIT = 120;
const CARDS_LIMIT = 3;
const TEXT_UNDER_HEADING_WORD_LIMIT = 120;
const PARAGRAPH_WORD_LIMIT = 40;
const PARAGRAPH_WORD_TOLERANCE = 10;
const PARAGRAPH_SENTENCE_LIMIT = 3;
const PLAIN_PARAGRAPHS_IN_A_ROW_LIMIT = 2;
const ITEM_WORD_LIMIT = 35;
const ITEMS_IN_LIST_LIMIT = 6;
const SENTENCE_WORD_LIMIT = 25;
const CAPTION_WORD_LIMIT = 20;
const HEADING_WORD_LIMIT = 10;
const REQUIRED_SECTIONS = ["Context", "Problem", "My role", "Solution", "Outcome"];
const SECTION_ORDER = ["Context", "Problem", "My role", "Discovery research", "Process", "Solution", "Outcome", "Reflection"];
const STARTS_WITH_EMPHASIS = /^(?:\*\*|==|!!)/;
const LABEL = /^\*\*(.+?):?\*\*/;
const UNCLEAR_LABEL = /^(?:v\d+|(?:version|iteration) \d+|(?:first|second) (?:version|iteration|design)|explored|checked|tested|shipped|changed)$/i;
const VERSION_NUMBER = /\bv\d+\b/i;
const LEFTOVER = /\[(?:GAP|ADD|TODO|X\]|Placeholder|ДОБАВИТЬ)[^\]]*\]?|\bTODO\b/gi;
const TERM_VARIANTS = [
	["respondent", "participant", "tester"],
	["front-end", "frontend"],
	["back-end", "backend"],
	["mock-up", "mockup"],
	["e-mail", "email"],
];

const quote = (text) => `"${plainText(text).split(" ").slice(0, 8).join(" ")}…"`;
const partWords = (part) => part.blocks.reduce((sum, block) => sum + countWords(block.text), 0);
const partName = (section, part) => (part.heading ? `${section.heading} › ${part.heading}` : section.heading);
const listParts = (page) => page.sections.flatMap((section) => section.parts.map((part) => ({ part, place: partName(section, part) })));
const countItems = (part) => part.blocks.filter((block) => block.type === "item").length;
const countSentences = (parts) => parts.flatMap((part) => part.blocks).reduce((sum, block) => sum + splitSentences(block.text).length, 0);

function checkSize(place, what, words, limit, advice) {
	return words > limit ? [`BLOCK ${place}: ${what} of ${words} words, limit ${limit}. ${advice}`] : [];
}

function checkLength(place, count, unit, limit = Infinity) {
	return count > limit ? [`LENGTH ${place}: ${count} ${unit}, limit ${limit}. Remove the least important`] : [];
}

function checkSectionLength(section) {
	const [intro, ...cards] = section.parts;
	const sentences = checkLength(section.heading, countSentences(section.parts), "sentences", SENTENCE_LIMITS[section.heading]);
	const bullets = checkLength(section.heading, countItems(intro), "bullets", BULLET_LIMITS[section.heading]);
	if (section.heading !== "Solution") return [...sentences, ...bullets];
	const longCards = cards.flatMap((card) => [
		...checkLength(partName(section, card), countSentences([card]), "sentences", CARD_SENTENCE_LIMIT),
		...checkLength(partName(section, card), partWords(card), "words", CARD_WORD_LIMIT),
	]);
	return [...bullets, ...checkLength("Solution", cards.length, "cards", CARDS_LIMIT), ...longCards];
}

function checkBlock(block, place) {
	if (block.type === "visual") return [];
	const isParagraph = block.type === "paragraph";
	const sentences = splitSentences(block.text);
	const sizeProblems = isParagraph
		? checkSize(place, "paragraph", countWords(block.text), PARAGRAPH_WORD_LIMIT + PARAGRAPH_WORD_TOLERANCE, `Split it: ${quote(block.text)}`)
		: checkSize(place, "bullet", countWords(block.text), ITEM_WORD_LIMIT, `Shorten or split it: ${quote(block.text)}`);
	const tooManySentences = isParagraph && sentences.length > PARAGRAPH_SENTENCE_LIMIT
		? [`BLOCK ${place}: paragraph of ${sentences.length} sentences, limit ${PARAGRAPH_SENTENCE_LIMIT}. Split it: ${quote(block.text)}`]
		: [];
	const longSentences = sentences.flatMap((sentence) => (
		checkSize(place, "sentence", countWords(sentence), SENTENCE_WORD_LIMIT, `Make it two: ${quote(sentence)}`)
	));
	return [...sizeProblems, ...tooManySentences, ...longSentences];
}

function checkCardLabels({ part, place }) {
	const labels = part.blocks.map((block) => block.text.match(LABEL)?.[1].replace(/:$/, "")).filter(Boolean);
	const unclear = labels.filter((label) => UNCLEAR_LABEL.test(label));
	return unclear.map((label) => `CHECK ${place}: label "${label}" says nothing without the text after it. Name what the bullet answers`);
}

function countPlainParagraphsInRow(blocks) {
	let longest = 0;
	let current = 0;
	for (const { type, text } of blocks) {
		if (type !== "paragraph") current = 0;
		else current = STARTS_WITH_EMPHASIS.test(text) ? 1 : current + 1;
		longest = Math.max(longest, current);
	}
	return longest;
}

function checkPart({ part, place }) {
	const isCard = place.startsWith("Solution › ");
	const items = countItems(part);
	const paragraphsInRow = countPlainParagraphsInRow(part.blocks);
	const captions = part.attributes.filter(({ key }) => key === "caption");
	return [
		...(isCard ? checkCardLabels({ part, place }) : checkSize(place, "text under one heading", partWords(part), TEXT_UNDER_HEADING_WORD_LIMIT, "Add H3s or change the form")),
		...(paragraphsInRow > PLAIN_PARAGRAPHS_IN_A_ROW_LIMIT ? [`BLOCK ${place}: ${paragraphsInRow} paragraphs in a row with nothing to catch the eye. Add a label, a list, an H3 or an image`] : []),
		...(items > ITEMS_IN_LIST_LIMIT ? [`BLOCK ${place}: ${items} bullets, limit ${ITEMS_IN_LIST_LIMIT}. Group them under H3s`] : []),
		...checkSize(place, "heading", countWords(part.heading ?? ""), HEADING_WORD_LIMIT, "Shorten it"),
		...captions.flatMap(({ value }) => checkSize(place, "caption", countWords(value), CAPTION_WORD_LIMIT, `Shorten it: ${quote(value)}`)),
		...part.blocks.flatMap((block) => checkBlock(block, place)),
	];
}

function checkSections(page) {
	const headings = page.sections.map((section) => section.heading);
	const known = headings.filter((heading) => SECTION_ORDER.includes(heading));
	const expected = SECTION_ORDER.filter((heading) => known.includes(heading));
	const missing = REQUIRED_SECTIONS.filter((heading) => !headings.includes(heading)).map((heading) => `CHECK Page: no "${heading}" section`);
	const isDefaultOrder = known.join() === expected.join();
	return [...missing, ...(isDefaultOrder ? [] : [`CHECK Page: section order differs from the default: ${expected.join(", ")}`])];
}

function checkShortPage(words) {
	return words < PAGE_WORD_MINIMUM ? [`CHECK Page: ${words} words, usual length 700–900. Is a decision, a reason or a proof missing?`] : [];
}

function checkLeftovers(page) {
	const source = JSON.stringify([page.header, page.sections]);
	return [...new Set(source.match(LEFTOVER) ?? [])].map((leftover) => `CHECK Leftover on the page: ${leftover}`);
}

function checkVersionNumbers(page) {
	return listParts(page).flatMap(({ part, place }) => {
		const texts = [part.heading ?? "", ...part.blocks.map((block) => plainText(block.text)), ...part.attributes.map(({ value }) => value)];
		return texts.filter((text) => VERSION_NUMBER.test(text)).map((text) => `CHECK ${place}: version number in ${quote(text)} Name what the version was`);
	});
}

function checkTermVariants(page) {
	const text = JSON.stringify(page.sections).toLowerCase();
	return TERM_VARIANTS
		.map((variants) => variants.filter((variant) => text.includes(variant)))
		.filter((used) => used.length > 1)
		.map((used) => `CHECK Several words for possibly one thing: ${used.join(", ")}`);
}

function countPageWords(page) {
	return listParts(page).reduce((sum, { part }) => sum + partWords(part), 0);
}

function describeForm(part) {
	const texts = part.blocks.filter((block) => block.type !== "visual");
	const paragraphs = texts.filter((block) => block.type === "paragraph").length;
	const labelled = texts.filter((block) => STARTS_WITH_EMPHASIS.test(block.text)).length;
	const visuals = part.blocks.filter((block) => block.type === "visual").map((block) => block.name);
	return [`${paragraphs} paragraphs`, `${texts.length - paragraphs} bullets`, `${labelled} labelled`, ...visuals].join(", ");
}

/** Returns one line per heading: its word count and the forms its content takes. */
export function describeStructure(page) {
	const lines = listParts(page).map(({ part, place }) => `${place}: ${partWords(part)} words; ${describeForm(part)}`);
	return [`Whole page: ${countPageWords(page)} words`, ...lines];
}

/** Returns every broken limit, missing section, leftover and term variant on the page. */
export function findProblems(page) {
	return [
		...checkSections(page),
		...checkShortPage(countPageWords(page)),
		...checkSize("Header", "title", countWords(page.header.title ?? ""), HEADING_WORD_LIMIT, "Shorten it"),
		...checkLength("Whole page", countPageWords(page), "words", PAGE_WORD_LIMIT),
		...page.sections.flatMap(checkSectionLength),
		...listParts(page).flatMap(checkPart),
		...checkLeftovers(page),
		...checkVersionNumbers(page),
		...checkTermVariants(page),
	];
}
