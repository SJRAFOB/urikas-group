import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import messages from "../../messages/en.json";
import { farmProducts, formatNaira, poultry } from "./farm-products";

describe("produits de la ferme", () => {
  it("contient les produits donnés par les propriétaires", () => {
    expect(farmProducts.map((product) => product.id)).toEqual([
      "peppers", "tomatoes", "plantains", "cucumbers", "watermelons", "corn", "bell-peppers",
    ]);
  });

  it.each(farmProducts)("$id a une image et des textes", ({ id }) => {
    expect(existsSync(path.join("public/images/products", `${id}.webp`))).toBe(true);
    expect(messages.farm.products.items[id].name).toBeTruthy();
  });

  it("affiche les prix en naira", () => {
    expect(formatNaira(1500, "en")).toBe("₦1,500");
  });
});

describe("élevage", () => {
  it.each(poultry)("%s a une image et un nom", (id) => {
    expect(existsSync(path.join("public/images/poultry", `${id}.webp`))).toBe(true);
    expect(messages.farm.poultry.items[id].name).toBeTruthy();
  });
});

describe("crédits", () => {
  it("cite chaque image publique", () => {
    const credits = readFileSync("IMAGES-CREDITS.md", "utf8");
    const files = readdirSync("public/images", { recursive: true, encoding: "utf8" })
      .filter((file) => file.endsWith(".webp"))
      .map((file) => file.replaceAll("\\", "/"));
    expect(files.filter((file) => !credits.includes(file))).toEqual([]);
  });
});
