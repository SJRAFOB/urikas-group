import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { farmLocations, getMapUrl } from "./farm-locations";

describe("fermes", () => {
  it.each(farmLocations)("$id : position au Nigeria et photo présente", ({ latitude, longitude, photo }) => {
    expect(latitude).toBeGreaterThan(4);
    expect(latitude).toBeLessThan(14);
    expect(longitude).toBeGreaterThan(2.5);
    expect(longitude).toBeLessThan(15);
    expect(existsSync(`public${photo}`)).toBe(true);
  });

  it("crée un lien Google Maps", () => {
    expect(getMapUrl({ latitude: 7.1, longitude: 3.8 })).toBe("https://www.google.com/maps/search/?api=1&query=7.1%2C3.8");
  });
});
