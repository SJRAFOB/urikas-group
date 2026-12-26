import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import messages from "../../messages/en.json";
import { getAvailableListings, getRoomPhoto, listings, rooms, type Listing } from "./listings";

describe("annonces", () => {
  it.each(listings)("$id : photos et description présentes", ({ id, photo }) => {
    for (const src of [photo, ...rooms.map((room) => getRoomPhoto({ id }, room))]) {
      expect(existsSync(`public${src}`), src).toBe(true);
    }
    expect(messages.realEstate.listings.photoAlt[id]).toBeTruthy();
  });

  it("cache les maisons louées ou vendues, et sépare location et vente", () => {
    const all: Listing[] = [
      { ...listings[0], offer: "rent", status: "rented" },
      { ...listings[1], offer: "rent", status: "available" },
      { ...listings[2], offer: "sale", status: "sold" },
    ];
    expect(getAvailableListings("rent", all)).toEqual([all[1]]);
    expect(getAvailableListings("sale", all)).toEqual([]);
  });
});
