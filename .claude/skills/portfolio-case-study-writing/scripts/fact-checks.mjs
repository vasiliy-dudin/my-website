import { plainText } from "./page-parser.mjs";

const NUMBER = /(?<![\p{L}\d.,-])\d+(?:,\d{3})*(?:\.\d+)?/gu;
const NAME = /(?<![.!?:]\s|^)\b[A-Z][\p{L}]*(?:[ -][A-Z][\p{L}]*)*/gu;
const OWNERSHIP = /\b(?:I|we|We) (?!was\b|were\b|am\b|had\b|have\b)\p{L}+/gu;
const ABBREVIATION = /\b[A-Z][A-Z&]{1,5}\b/g;
const KNOWN_ABBREVIATIONS = new Set(["UX", "UI", "QA", "API", "URL", "HTML", "CSS", "PDF", "SEO", "AI", "ID"]);
const EDITOR_NOTE = /\[[^\]]*\]/g;
const CONTEXT_LENGTH = 30;

const normaliseNumber = (number) => number.replace(/,/g, "");
const collect = (texts, pattern) => new Set(texts.flatMap((text) => text.match(pattern) ?? []));

function listHeaderTexts({ title, result, description, headerInfo = [] }) {
	return [title, result, description, ...headerInfo.map((row) => row.text)].filter(Boolean).map((text) => plainText(String(text)));
}

function listSectionTexts(section) {
	return section.parts.flatMap((part) => [
		part.heading ?? "",
		...part.blocks.map((block) => block.text),
		...part.attributes.map((attribute) => attribute.value),
		...part.alts,
	]).map(plainText);
}

function listTexts(page) {
	return [...listHeaderTexts(page.header), ...page.sections.flatMap(listSectionTexts)];
}

function collectFacts(texts) {
	return new Set([NUMBER, NAME, OWNERSHIP].flatMap((pattern) => [...collect(texts, pattern)]));
}

function listLost(place, previousTexts, texts) {
	const current = collectFacts(texts);
	const lost = [...collectFacts(previousTexts)].filter((fact) => !current.has(fact));
	return lost.length ? [`${place}: ${lost.join("; ")}`] : [];
}

/** Returns numbers on the page that don't occur in facts.md, each with its context. */
export function findNumbersMissingFromFacts(page, facts) {
	const known = new Set((facts.match(NUMBER) ?? []).map(normaliseNumber));
	const missing = new Map();
	for (const text of listTexts(page)) {
		for (const match of text.matchAll(NUMBER)) {
			if (known.has(normaliseNumber(match[0])) || missing.has(match[0])) continue;
			const start = Math.max(0, match.index - CONTEXT_LENGTH);
			missing.set(match[0], `${match[0]}: "…${text.slice(start, match.index + CONTEXT_LENGTH)}…"`);
		}
	}
	return [...missing.values()];
}

/** Returns abbreviations that the page never writes out next to brackets. */
export function findUnexplainedAbbreviations(page) {
	const texts = listTexts(page).map((text) => text.replace(EDITOR_NOTE, ""));
	const all = texts.join("\n");
	const isExplained = (abbreviation) => all.includes(`(${abbreviation})`) || all.includes(`${abbreviation} (`);
	return [...collect(texts, ABBREVIATION)].filter((item) => !KNOWN_ABBREVIATIONS.has(item) && !isExplained(item));
}

/** Returns, per section, the numbers, names and "I did" or "we did" phrases that the previous version had and this one doesn't. */
export function findLostFacts(previousPage, page) {
	const lostInSections = previousPage.sections.flatMap((previous) => {
		const current = page.sections.find((section) => section.heading === previous.heading);
		return listLost(previous.heading, listSectionTexts(previous), current ? listSectionTexts(current) : []);
	});
	return [...listLost("Header", listHeaderTexts(previousPage.header), listHeaderTexts(page.header)), ...lostInSections];
}
