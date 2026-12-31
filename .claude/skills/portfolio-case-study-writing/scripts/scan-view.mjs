import { plainText, splitSentences } from "./page-parser.mjs";

const EMPHASIS = /==(.+?)==|!!(.+?)!!|\*\*(.+?)\*\*/g;
const METRIC_KEYS = ["name", "valueNew", "goal"];
const ITEM_START_WORDS = 6;

function renderBlock({ type, text }) {
	const emphasised = [...text.matchAll(EMPHASIS)].map((match) => match[1] ?? match[2] ?? match[3]);
	const start = type === "item"
		? plainText(text).split(" ").slice(0, ITEM_START_WORDS).join(" ")
		: splitSentences(text)[0] ?? "";
	const seen = emphasised.map(plainText).filter((phrase) => !start.includes(phrase));
	return `${type === "item" ? "  - " : "  "}${start}${type === "item" ? "…" : ""}${seen.length ? ` [${seen.join("; ")}]` : ""}`;
}

function renderPart(part) {
	const captions = part.attributes.filter(({ key }) => key === "caption").map(({ value }) => `  (caption) ${value}`);
	const metrics = part.attributes.filter(({ key, value }) => METRIC_KEYS.includes(key) && value).map(({ key, value }) => `${key}: ${value}`);
	const metricLine = metrics.length ? [`  (metrics) ${metrics.join(", ")}`] : [];
	const textBlocks = part.blocks.filter(({ type }) => type !== "visual");
	return [...(part.heading ? [`### ${part.heading}`] : []), ...metricLine, ...textBlocks.map(renderBlock), ...captions];
}

/** Returns the text a scanning reader notices: header, headings, openings, emphasis, captions, metrics. */
export function renderScanView(page) {
	const { title, result, description, headerInfo = [] } = page.header;
	const header = [`# ${title}`, ...(result ? [`Outcome: ${result}`] : []), description, ...headerInfo.map((row) => `${row.title}: ${row.text}`)];
	const body = page.sections.flatMap((section) => ["", `## ${section.heading}`, ...section.parts.flatMap(renderPart)]);
	return [...header, ...body].join("\n");
}
