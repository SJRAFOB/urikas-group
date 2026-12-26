/**
 * TODO: mettre ici le numéro WhatsApp du groupe, avec l'indicatif du pays.
 * Il sera modifiable dans l'admin à l'étape 3.
 */
export const whatsappNumber: string | null = null;

/** Lien qui ouvre WhatsApp avec un message prérempli. Renvoie null sans numéro. */
export function getWhatsAppUrl(number: string | null, message: string): string | null {
  const digits = number?.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : null;
}
