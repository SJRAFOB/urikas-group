import { describe, expect, it } from "vitest";
import messages from "../../messages/en.json";
import { getBusinessData } from "./business-data";
import { businessIds } from "./sites";

describe("fiche de l'entreprise pour Google", () => {
  it("relie chaque société au groupe, et le groupe à ses sociétés", () => {
    const group = getBusinessData("group", "Urikas Group", "", "en");
    const companies = businessIds.map((id) => getBusinessData(id, id, "", "en"));
    expect(group).toMatchObject({ subOrganization: companies.map((company) => ({ "@id": company["@id"] })) });
    for (const company of companies) expect(company).toMatchObject({ parentOrganization: { "@id": group["@id"] } });
  });

  it("ne publie aucune information à compléter", () => {
    for (const id of ["group", ...businessIds] as const) {
      const { name, description } = messages.sites[id];
      expect(JSON.stringify(getBusinessData(id, name, description, "en"))).not.toContain("TODO");
      // Google coupe les descriptions trop longues.
      expect(description.length).toBeGreaterThanOrEqual(90);
      expect(description.length).toBeLessThanOrEqual(160);
    }
  });
});
