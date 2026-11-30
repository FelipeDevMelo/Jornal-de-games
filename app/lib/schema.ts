export const STATUSES = ["Playing", "Finished", "Backlog", "Dropped"] as const;

export const REVIEW_FIELDS = [
  { section: "technicalLens", label: "Technical Lens", fields: [
    ["coreLoop", "Core loop"],
    ["levelDesign", "Level design"],
    ["systemicSynergy", "Systemic synergy"],
    ["balanceDifficulty", "Balance & difficulty"],
  ] },
  { section: "playersSoul", label: "Player's Soul", fields: [
    ["gameFeel", "Game feel"],
    ["narrativeRhythm", "Narrative rhythm"],
    ["ludonarrativeHarmony", "Ludonarrative harmony"],
  ] },
  { section: "culturalContext", label: "Cultural Context", fields: [
    ["writingStyle", "Writing style"],
    ["standoutLines", "Standout lines"],
  ] },
  { section: "gameDevVerdict", label: "Game Dev Verdict", fields: [
    ["goldenTicket", "Golden ticket"],
    ["bugReport", "Bug report"],
  ] },
] as const;

export interface Game {
  id: string;
  status: string;
  title: string;
  platform: string;
  finishedDate: string;
  personalScore: number;
  image: string;
  review: Record<string, Record<string, string>>;
}
