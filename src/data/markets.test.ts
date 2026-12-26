import { describe, expect, it } from "vitest";
import messages from "../../messages/en.json";
import { getMarketUrl, markets } from "./markets";

describe("marchés", () => {
  it.each(markets)("$id a un nom et un lien vers la carte", (market) => {
    expect(messages.farm.market.items[market.id]).toBeTruthy();
    const url = new URL(getMarketUrl(market));
    expect(url.origin + url.pathname).toBe("https://www.google.com/maps/search/");
    expect(url.searchParams.get("query")).toBe(market.search);
  });
});
