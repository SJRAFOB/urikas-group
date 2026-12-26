import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import messages from "../../messages/en.json";
import { getMarketUrl, markets } from "./markets";

describe("marchés", () => {
  it.each(markets)("$id a un nom, une photo et un lien vers la carte", (market) => {
    expect(messages.farm.market.items[market.id]).toBeTruthy();
    expect(existsSync(`public/images/markets/${market.id}.webp`)).toBe(true);
    const url = new URL(getMarketUrl(market));
    expect(url.origin + url.pathname).toBe("https://www.google.com/maps/search/");
    expect(url.searchParams.get("query")).toBe(market.search);
  });
});
