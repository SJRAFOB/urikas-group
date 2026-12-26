import type { Question } from "./questions";

/**
 * Demande de glace d'Ice-Haven. Textes : iceHaven.ask.fields.<id>.
 * Une question vient toujours après celles dont elle dépend.
 * TODO: à relire avec les propriétaires (tailles des blocs, zones de livraison).
 */
export const iceQuestions: readonly Question[] = [
  { id: "use", type: "one", options: ["home", "party", "business"] },
  { id: "often", type: "one", options: ["once", "week", "day"], showIf: [{ field: "use", is: ["business"] }] },
  // Sert à conseiller une quantité quand le visiteur ne la connaît pas.
  { id: "keepCold", type: "many", options: ["drinks", "food", "fish", "other"] },
  { id: "blocks", type: "size", units: ["blocks"] },
  { id: "day", type: "text" },
  { id: "time", type: "one", options: ["morning", "afternoon", "any"] },
  { id: "receive", type: "one", options: ["delivery", "collect"] },
  { id: "place", type: "text", showIf: [{ field: "receive", is: ["delivery"] }] },
];
