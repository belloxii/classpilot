export const AIDA_STAGES = ["ATTENTION", "INTEREST", "DESIRE", "ACTION"] as const;
export type AidaStage = (typeof AIDA_STAGES)[number];

export function hasCompleteAidaCoverage(assets: Array<{ aidaStage: string }>): boolean {
  const present = new Set(assets.map((asset) => asset.aidaStage));
  return AIDA_STAGES.every((stage) => present.has(stage));
}
