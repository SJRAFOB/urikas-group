import { describe, expect, it } from "vitest";
import { buildMessage, getWhatsAppUrl } from "./contact";

describe("message préparé", () => {
  it("garde seulement les réponses données", () => {
    const message = buildMessage("Hello", [
      { label: "Bedrooms", values: ["3"] },
      { label: "Area", values: ["   "] },
      { label: "Ask about", values: ["Water", "Papers"] },
      { label: "Budget", values: [] },
    ]);
    expect(message).toBe("Hello\nBedrooms: 3\nAsk about: Water, Papers");
  });

  it("ne laisse pas une réponse modifier le lien", () => {
    const url = new URL(getWhatsAppUrl("+234 800", buildMessage("Hello", [{ label: "Area", values: ["A&phone=1#x"] }]))!);
    expect(url.host).toBe("wa.me");
    expect([...url.searchParams.keys()]).toEqual(["text"]);
    expect(url.searchParams.get("text")).toBe("Hello\nArea: A&phone=1#x");
    expect(url.hash).toBe("");
  });
});
