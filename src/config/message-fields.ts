/** Condition d'affichage : une réponse donnée à une question précédente. */
export type ShowIf = {
  field: string;
  /** Réponses qui ouvrent la question. Absent : n'importe quelle réponse. */
  is?: readonly string[];
};

export type FieldOption = { id: string; label: string };

/** Unité d'une taille : 2 côtés (longueur × largeur), ou 1 seul nombre (parcelles). */
export type SizeUnit = FieldOption & { sides: 1 | 2 };

export type MessageField = {
  id: string;
  /** Question posée au visiteur. */
  label: string;
  /** Nom court, écrit dans le message. Par défaut : la question. */
  short?: string;
  showIf?: readonly ShowIf[];
} & (
  | { type: "one" | "many"; options: FieldOption[] }
  | { type: "text"; placeholder: string }
  /** Taille, avec son unité. La première unité est choisie au départ. */
  | { type: "size"; units: SizeUnit[] }
  /** Montant en nairas. Les périodes (par an, par mois) sont facultatives. */
  | { type: "money"; periods?: FieldOption[] }
);

/** Réponses par question : identifiants des choix, texte écrit, ou [unité, nombre, nombre] pour une taille ou un montant. */
export type Answers = Record<string, string[]>;

/**
 * Questions à montrer selon les réponses : toutes leurs conditions doivent être remplies.
 * Une question ne compte que si elle est elle-même visible. Sinon, une réponse donnée
 * avant de changer d'avis ouvrirait encore ses questions.
 */
export function getVisibleFields<T extends { id: string; showIf?: readonly ShowIf[] }>(fields: readonly T[], answers: Answers): T[] {
  const visible: T[] = [];
  for (const field of fields) {
    const open = (field.showIf ?? []).every(({ field: parent, is }) => {
      if (!visible.some(({ id }) => id === parent)) return false;
      const given = (answers[parent] ?? []).filter((value) => value.trim());
      return is ? given.some((value) => is.includes(value)) : given.length > 0;
    });
    if (open) visible.push(field);
  }
  return visible;
}

/** Garde un nombre avec 2 décimales au plus. La virgule devient un point : « 4,5 » donne « 4.5 ». */
export function cleanNumber(text: string): string {
  return text.replace(/,/g, ".").replace(/[^\d.]/g, "").match(/^\d{0,6}(\.\d{0,2})?/)?.[0] ?? "";
}

/** Garde les chiffres d'un montant et sépare les milliers : « 2500000 » donne « 2,500,000 ». */
export function cleanAmount(text: string): string {
  const digits = text.replace(/\D/g, "").replace(/^0+/, "").slice(0, 12);
  return digits.replace(/\B(?=(\d{3})+$)/g, ",");
}

/** Unité choisie, ou la première de la liste. */
export function getChosen<T extends { id: string }>(options: readonly T[], id: string | undefined): T | undefined {
  return options.find((option) => option.id === id) ?? options[0];
}

/** Valeurs d'une question, prêtes à lire. */
function getValues(field: MessageField, given: string[]): string[] {
  switch (field.type) {
    case "text":
      return given;
    case "size": {
      const unit = getChosen(field.units, given[0]);
      const numbers = given.slice(1, 1 + (unit?.sides ?? 0));
      if (!unit || !numbers.some(Boolean)) return [];
      // Un côté oublié est écrit « ? » : l'équipe sait qu'il faut le demander.
      const sides = Array.from({ length: unit.sides }, (_, index) => numbers[index] || "?");
      return [`${sides.join(" × ")} ${unit.label}`];
    }
    case "money": {
      const amount = cleanAmount(given[1] ?? "");
      const period = getChosen(field.periods ?? [], given[0]);
      return amount ? [`₦${amount}${period ? ` ${period.label}` : ""}`] : [];
    }
    default:
      return field.options.filter(({ id }) => given.includes(id)).map(({ label }) => label);
  }
}

/** Réponses à écrire dans le message : seulement celles des questions visibles, dans l'ordre affiché. */
export function getMessageAnswers(fields: readonly MessageField[], answers: Answers): { label: string; values: string[] }[] {
  return getVisibleFields(fields, answers).map((field) => ({
    label: field.short ?? field.label,
    values: getValues(field, answers[field.id] ?? []),
  }));
}
