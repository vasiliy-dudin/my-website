import { load } from "js-yaml";

const COMMENT = /\{#[\s\S]*?#\}/g;
const SHORTCODE = /\{%[\s\S]*?%\}/g;
const VISIBLE_ATTRIBUTE = /\b(caption|label|name|valueNew|valueOld|goal|role)\s*[:=]\s*"([^"]*)"/g;
const ALT_ATTRIBUTE = /\balt\s*[:=]\s*"([^"]*)"/g;
const VISUAL_SHORTCODE = /\{%\s*(image|carousel|callout|ImpactRow|myRole)\b[\s\S]*?%\}/g;
const VISUAL_MARKER = "\u0000";
const LIST_ITEM = /^\s*(?:[-*]|\d+\.)\s+/;
const SENTENCE_END = /(?<=[.!?])\s+(?=[A-Z0-9"“‘'])/;

/** Returns the text without link targets and emphasis markers. */
export function plainText(text) {
	return text
		.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/==|!!|\*\*/g, "")
		.replace(/\s+/g, " ")
		.trim();
}

/** Returns the number of words in the visible text. */
export function countWords(text) {
	return plainText(text).split(" ").filter((word) => /[\p{L}\d]/u.test(word)).length;
}

/** Returns the sentences of a paragraph or list item. */
export function splitSentences(text) {
	return plainText(text).split(SENTENCE_END).filter(Boolean);
}

function splitFrontMatter(source) {
	const match = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
	if (!match) throw new Error("The page has no front matter.");
	return { header: load(match[1]), body: match[2] };
}

function toBlocks(markdown) {
	const blocks = [];
	let paragraph = null;
	for (const line of markdown.split("\n")) {
		if (LIST_ITEM.test(line)) {
			blocks.push({ type: "item", text: line.replace(LIST_ITEM, "").trim() });
			paragraph = null;
		} else if (line.startsWith(VISUAL_MARKER)) {
			blocks.push({ type: "visual", name: line.slice(VISUAL_MARKER.length), text: "" });
			paragraph = null;
		} else if (!line.trim()) {
			paragraph = null;
		} else if (paragraph) {
			paragraph.text += ` ${line.trim()}`;
		} else {
			paragraph = { type: "paragraph", text: line.trim() };
			blocks.push(paragraph);
		}
	}
	return blocks;
}

function toPart(heading, source) {
	const shortcodes = source.match(SHORTCODE) ?? [];
	const attributes = shortcodes.flatMap((code) => [...code.matchAll(VISIBLE_ATTRIBUTE)]);
	const markdown = source.replace(VISUAL_SHORTCODE, `\n${VISUAL_MARKER}$1\n`).replace(SHORTCODE, "\n");
	return {
		heading,
		blocks: toBlocks(markdown),
		attributes: attributes.map(([, key, value]) => ({ key, value })),
		alts: shortcodes.flatMap((code) => [...code.matchAll(ALT_ATTRIBUTE)].map((match) => match[1])),
	};
}

function splitByHeading(source, level) {
	const marker = new RegExp(`^\\s*#{${level}}\\s+(.+)$`, "m");
	const [intro, ...rest] = source.split(marker);
	const parts = [];
	for (let index = 0; index < rest.length; index += 2) {
		parts.push({ heading: rest[index].trim(), source: rest[index + 1] });
	}
	return { intro, parts };
}

/** Parses a case study page into its header fields and sections; each section has parts split by H3. */
export function parsePage(rawSource) {
	const { header, body } = splitFrontMatter(rawSource.replace(/\r\n/g, "\n"));
	const { parts } = splitByHeading(body.replace(COMMENT, ""), 2);
	const sections = parts.map(({ heading, source }) => {
		const { intro, parts: cards } = splitByHeading(source, 3);
		return {
			heading,
			parts: [toPart(null, intro), ...cards.map((card) => toPart(card.heading, card.source))],
		};
	});
	return { header, body, sections };
}
