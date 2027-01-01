import { describe, expect, it } from "vitest";
import { AIDA_STAGES, hasCompleteAidaCoverage } from "../src/lib/growth/aida";

describe("AIDA campaign coverage", () => {
  it("defines the four ordered marketing stages", () => {
    expect(AIDA_STAGES).toEqual(["ATTENTION", "INTEREST", "DESIRE", "ACTION"]);
  });
  it("requires at least one asset for every stage", () => {
    expect(hasCompleteAidaCoverage(AIDA_STAGES.map((aidaStage) => ({ aidaStage })))).toBe(true);
    expect(hasCompleteAidaCoverage([{ aidaStage: "ATTENTION" }, { aidaStage: "ACTION" }])).toBe(false);
  });
});
