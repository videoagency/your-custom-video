import { describe, expect, test } from "bun:test";
import { bookingUrl, comparisonRows, offer, packages } from "./video-offer";

describe("video offer", () => {
  test("delivery is 7 to 14 days", () => expect(offer.deliveryDays).toEqual([7, 14]));
  test("one revision round is included", () => expect(offer.revisionRounds).toBe(1));
  test("scripting is included", () => expect(offer.scriptingIncluded).toBe(true));
  test("full commercial rights are included", () => expect(offer.commercialRightsIncluded).toBe(true));
  test("customers do not need to film or hire actors", () => expect(offer.filmingOrActorsRequired).toBe(false));
  test("Starter costs 300 to 500 dollars", () => expect([packages[0].minPrice, packages[0].maxPrice]).toEqual([300, 500]));
  test("Pro costs 1000 to 1500 dollars", () => expect([packages[1].minPrice, packages[1].maxPrice]).toEqual([1000, 1500]));
  test("Premium costs 4000 to 8000 dollars", () => expect([packages[2].minPrice, packages[2].maxPrice]).toEqual([4000, 8000]));
  test("calls use the existing meeting destination", () => expect(bookingUrl).toBe("https://cal.com/customvideos/meeting"));
  test("comparison retains existing agency values", () => expect(comparisonRows.map(row => row.traditional)).toEqual(["2–6+ weeks", "$10,000–$50,000+", "Often Extra", "Actors, studios, scheduling"]));
});