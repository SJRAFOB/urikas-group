import { describe, expect, it } from "vitest";
import { getWhatsAppUrl } from "./contact";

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
