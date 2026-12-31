import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { parsePage } from "./page-parser.mjs";
import { describeStructure, findProblems } from "./page-checks.mjs";
import { findLostFacts, findNumbersMissingFromFacts, findUnexplainedAbbreviations } from "./fact-checks.mjs";
import { renderScanView } from "./scan-view.mjs";

const USAGE = "Usage: node check-page.mjs <page.md> [--facts <facts.md>] [--before <previous.md>] [--scan]";
const OPTIONS = { facts: { type: "string" }, before: { type: "string" }, scan: { type: "boolean" } };

const readText = (path) => readFileSync(path, "utf8");

function printList(title, lines) {
	console.log(`\n${title}: ${lines.length || "none"}`);
	for (const line of lines) console.log(`- ${line}`);
}

function printReport(page, { facts, before }) {
	console.log("STRUCTURE");
	for (const line of describeStructure(page)) console.log(`- ${line}`);
	printList("PROBLEMS", findProblems(page));
	if (facts) printList("NUMBERS NOT FOUND IN facts.md", findNumbersMissingFromFacts(page, readText(facts)));
	else console.log("\nNUMBERS: NOT CHECKED, pass --facts");
	printList("ABBREVIATIONS NEVER WRITTEN OUT", findUnexplainedAbbreviations(page));
	if (before) printList("IN THE PREVIOUS VERSION, NOT IN THIS ONE", findLostFacts(parsePage(readText(before)), page));
	else console.log("\nPREVIOUS VERSION: NOT COMPARED, pass --before");
}

function main() {
	const { values, positionals } = parseArgs({ options: OPTIONS, allowPositionals: true });
	if (positionals.length !== 1) throw new Error(USAGE);
	const page = parsePage(readText(positionals[0]));
	if (!values.scan) {
		printReport(page, values);
		console.log("");
	}
	console.log(`SCAN VIEW\n${renderScanView(page)}`);
}

try {
	main();
} catch (error) {
	console.error(`check-page failed: ${error.message}`);
	process.exitCode = 1;
}
