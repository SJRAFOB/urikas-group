import type { MessageField, ShowIf } from "@/config/message-fields";

/** Question d'un formulaire de message. Ses textes sont dans messages/, sous son identifiant. */
export type Question = {
  id: string;
  showIf?: readonly ShowIf[];
} & ({ type: "one" | "many"; options: readonly string[] } | { type: "text" | "money" } | { type: "size"; units: readonly SizeUnitId[] });

/** Unités, avec le nombre de cases à remplir. Les textes sont dans messageBuilder.units. */
export const sizeUnits = { feet: 2, metres: 2, plots: 1, blocks: 1 } as const;
export type SizeUnitId = keyof typeof sizeUnits;

export type QuestionTexts = Record<string, { label: string; short: string; options?: Record<string, string>; placeholder?: string }>;

/** Associe chaque question à ses textes. */
export function getFields(questions: readonly Question[], texts: QuestionTexts, units: Record<SizeUnitId, string>): MessageField[] {
  return questions.map((question) => {
    const { label, short, options = {}, placeholder = "" } = texts[question.id];
    const base = { id: question.id, showIf: question.showIf, label, short };
    switch (question.type) {
      case "text":
        return { ...base, type: question.type, placeholder };
      case "money":
        return { ...base, type: question.type };
      case "size":
        return { ...base, type: question.type, units: question.units.map((id) => ({ id, label: units[id], sides: sizeUnits[id] })) };
      default:
        return { ...base, type: question.type, options: question.options.map((id) => ({ id, label: options[id] })) };
    }
  });
}
