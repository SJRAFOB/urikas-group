/**
 * Numéro WhatsApp du groupe, avec l'indicatif du Nigeria (+234).
 * Il sera modifiable dans l'admin à l'étape 3.
 */
export const whatsappNumber: string | null = "+234 803 949 5028";

/** Lien qui lance un appel. */
export function getPhoneUrl(number: string): string {
  return `tel:${number.replace(/[^\d+]/g, "")}`;
}

/** Lien qui ouvre WhatsApp avec un message prérempli. Renvoie null sans numéro. */
export function getWhatsAppUrl(number: string | null, message: string): string | null {
  const digits = number?.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : null;
}

/** Message en plusieurs lignes : une phrase, puis une ligne par réponse donnée. Les réponses vides sont ignorées. */
export function buildMessage(intro: string, answers: { label: string; values: string[] }[]): string {
  const lines = answers
    .map(({ label, values }) => ({ label, text: values.map((value) => value.trim()).filter(Boolean).join(", ") }))
    .filter(({ text }) => text)
    .map(({ label, text }) => `${label}: ${text}`);
  return [intro, ...lines].join("\n");
}
