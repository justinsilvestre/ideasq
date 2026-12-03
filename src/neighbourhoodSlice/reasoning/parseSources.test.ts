import { describe, expect, it } from "vitest";
import { parseSources } from "./parseSources";

const FINDINGS = `# Findings

Some text citing [1].

1. Not a source, because it comes before the heading.

## Sources

1. Eurostat, *Population structure*, Statistics Explained. https://ec.europa.eu/eurostat/a
2. Dunbar, R., "Group size", *Brain Sciences* (1993). doi:10.1017/S0140
3. Eurostat, *Healthcare personnel*, Statistics Explained.
4. Kalkbreite, https://example.org/a and https://example.org/b ; Federal Office, *Report*, 2015.
`;

describe("parseSources", () => {
  it("reads only the numbered entries under the Sources heading", () => {
    expect(parseSources(FINDINGS).size).toBe(4);
  });

  it("keeps the citation text without links or emphasis marks", () => {
    expect(parseSources(FINDINGS).get(1)?.text).toBe(
      "Eurostat, Population structure, Statistics Explained.",
    );
  });

  it("keeps a source's web address", () => {
    expect(parseSources(FINDINGS).get(1)?.url).toBe(
      "https://ec.europa.eu/eurostat/a",
    );
  });

  it("turns a DOI into a web address", () => {
    expect(parseSources(FINDINGS).get(2)?.url).toBe(
      "https://doi.org/10.1017/S0140",
    );
  });

  it("keeps the text readable when a source lists two web addresses", () => {
    expect(parseSources(FINDINGS).get(4)?.text).toBe(
      "Kalkbreite; Federal Office, Report, 2015.",
    );
  });

  it("leaves out the web address when a source has none", () => {
    expect(parseSources(FINDINGS).get(3)?.url).toBeUndefined();
  });
});
