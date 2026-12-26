import type { ShowIf } from "@/config/message-fields";

export type QuoteQuestion = {
  /** Clé de texte : construction.ask.fields.<id>. */
  id: string;
  showIf?: readonly ShowIf[];
} & ({ type: "one" | "many"; options: readonly string[] } | { type: "text" | "money" } | { type: "size"; units: readonly SizeUnitId[] });

/** Unités des tailles. Les textes sont dans messageBuilder.units. */
export const sizeUnits = { feet: 2, metres: 2, plots: 1 } as const;
export type SizeUnitId = keyof typeof sizeUnits;

const work = (...is: string[]): ShowIf => ({ field: "work", is });
const anyWork: ShowIf = { field: "work" };

/**
 * Demande de prix de Construction. La première réponse choisit le parcours,
 * puis certaines réponses ouvrent une question plus précise.
 * Une question vient toujours après celles dont elle dépend.
 * TODO: à relire avec les propriétaires, selon les travaux qu'ils font vraiment.
 */
export const quoteQuestions: readonly QuoteQuestion[] = [
  { id: "work", type: "one", options: ["house", "extension", "repairs", "other"] },

  // Nouvelle maison
  { id: "stage", type: "one", options: ["idea", "land", "started"], showIf: [work("house")] },
  { id: "landSize", type: "size", units: ["feet", "metres", "plots"], showIf: [work("house"), { field: "stage", is: ["land", "started"] }] },
  { id: "built", type: "many", options: ["foundation", "walls", "slab", "roof"], showIf: [work("house"), { field: "stage", is: ["started"] }] },
  { id: "houseType", type: "one", options: ["bungalow", "duplex", "flats", "unsure"], showIf: [work("house")] },
  { id: "flats", type: "one", options: ["two", "three", "four", "more"], showIf: [work("house"), { field: "houseType", is: ["flats"] }] },
  { id: "bedrooms", type: "one", options: ["two", "three", "four", "more"], showIf: [work("house"), { field: "houseType", is: ["bungalow", "duplex", "unsure"] }] },

  // Agrandissement
  { id: "add", type: "many", options: ["bedroom", "kitchen", "bathroom", "floor", "shop", "garage"], showIf: [work("extension")] },
  { id: "roomCount", type: "one", options: ["one", "two", "more"], showIf: [work("extension"), { field: "add", is: ["bedroom"] }] },
  { id: "currentFloors", type: "one", options: ["ground", "one", "more"], showIf: [work("extension"), { field: "add", is: ["floor"] }] },
  { id: "currentRoof", type: "one", options: ["slab", "sheets", "unsure"], showIf: [work("extension"), { field: "add", is: ["floor"] }] },
  { id: "extensionSize", type: "size", units: ["feet", "metres"], showIf: [work("extension")] },

  // Réparations
  { id: "repair", type: "many", options: ["roof", "walls", "floor", "plumbing", "electricity", "doors", "paint"], showIf: [work("repairs")] },
  { id: "roofProblem", type: "many", options: ["leak", "sheets", "wood", "replace"], showIf: [work("repairs"), { field: "repair", is: ["roof"] }] },
  { id: "wallProblem", type: "many", options: ["cracks", "damp", "plaster", "fallen"], showIf: [work("repairs"), { field: "repair", is: ["walls"] }] },
  { id: "plumbingProblem", type: "many", options: ["leak", "blocked", "noWater", "newBathroom"], showIf: [work("repairs"), { field: "repair", is: ["plumbing"] }] },
  { id: "electricityProblem", type: "many", options: ["noPower", "sockets", "rewire"], showIf: [work("repairs"), { field: "repair", is: ["electricity"] }] },
  { id: "paintArea", type: "many", options: ["inside", "outside"], showIf: [work("repairs"), { field: "repair", is: ["paint"] }] },
  { id: "urgency", type: "one", options: ["now", "month", "wait"], showIf: [work("repairs")] },

  // Autre projet
  { id: "description", type: "text", showIf: [work("other")] },

  // Pour tous
  { id: "start", type: "one", options: ["soon", "months", "year", "unsure"], showIf: [work("house", "extension", "other")] },
  { id: "place", type: "text", showIf: [anyWork] },
  { id: "budget", type: "money", showIf: [anyWork] },
  { id: "ready", type: "many", options: ["plan", "photos", "measurements"], showIf: [anyWork] },
];
