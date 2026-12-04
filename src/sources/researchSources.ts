import researchFindings from "../../docs/research-findings.md?raw";
import { parseSources } from "./parseSources";

/** The research findings' sources, keyed by the citation numbers used throughout the plan. */
export const RESEARCH_SOURCES = parseSources(researchFindings);
