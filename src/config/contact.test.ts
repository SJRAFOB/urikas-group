import { describe, expect, it } from "vitest";
import { getPhoneUrl, getWhatsAppUrl, whatsappNumber } from "./contact";

describe("getWhatsAppUrl", () => {
  it("garde seulement les chiffres et encode le message", () => {
    expect(getWhatsAppUrl("+000 (00) 000-0000", "Peppers & corn, 2 kg?")).toBe(
      "https://wa.me/000000000000?text=Peppers%20%26%20corn%2C%202%20kg%3F",
    );
  });

  it("ne crée aucun lien sans numéro", () => {
    expect(getWhatsAppUrl(null, "Hello")).toBeNull();
    expect(getWhatsAppUrl("  ", "Hello")).toBeNull();
  });
});

describe("getPhoneUrl", () => {
  it("garde le + et les chiffres", () => {
    expect(getPhoneUrl("+000 (00) 000-0000")).toBe("tel:+000000000000");
  });
});

describe("numéro du groupe", () => {
  it("est un mobile nigérian complet : 234 puis 10 chiffres, sans le 0", () => {
    expect(whatsappNumber?.replace(/\D/g, "")).toMatch(/^234[789]\d{9}$/);
  });
});
