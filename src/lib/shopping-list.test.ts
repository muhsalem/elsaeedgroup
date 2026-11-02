import { describe, expect, it } from "vitest";
import { shoppingRequestSchema, validateShoppingList } from "./shopping-list";

const list = { title: "البقالة", notes: "", categories: [{ name: "حبوب", items: [{ name: "أرز", quantity: 5, unit: "كيلو", suggested: false }] }] };
describe("shopping list", () => {
  it("retains an explicit quantity and category", () => {
    expect(validateShoppingList(list).categories[0].items[0]).toEqual({ name: "أرز", quantity: 5, unit: "كيلو", suggested: false });
  });
  it("keeps suggested quantities marked as estimates", () => {
    const suggested = structuredClone(list);
    suggested.categories[0].items[0].suggested = true;
    expect(validateShoppingList(suggested).categories[0].items[0].suggested).toBe(true);
  });
  it("rejects nonpositive quantities", () => {
    const invalid = structuredClone(list);
    invalid.categories[0].items[0].quantity = 0;
    expect(() => validateShoppingList(invalid)).toThrow();
  });
  it("rejects blank requests", () => {
    expect(shoppingRequestSchema.safeParse({ needs: "  " }).success).toBe(false);
  });
});