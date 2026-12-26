/** Condition d'affichage : une réponse donnée à une question précédente. */
export type ShowIf = {
  field: string;
  /** Réponses qui ouvrent la question. Absent : n'importe quelle réponse. */
  is?: readonly string[];
};

export type FieldOption = { id: string; label: string };

export type MessageField = {
  id: string;
  /** Question posée au visiteur. */
  label: string;
  /** Nom court, écrit dans le message. Par défaut : la question. */
  short?: string;
  showIf?: readonly ShowIf[];
} & ({ type: "one" | "many"; options: FieldOption[] } | { type: "text"; placeholder: string });

/** Réponses par question : identifiants des choix, ou texte écrit. */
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

/** Réponses à écrire dans le message : seulement celles des questions visibles, dans l'ordre affiché. */
export function getMessageAnswers(fields: readonly MessageField[], answers: Answers): { label: string; values: string[] }[] {
  return getVisibleFields(fields, answers).map((field) => {
    const given = answers[field.id] ?? [];
    return {
      label: field.short ?? field.label,
      values: field.type === "text" ? given : field.options.filter(({ id }) => given.includes(id)).map(({ label }) => label),
    };
  });
}
