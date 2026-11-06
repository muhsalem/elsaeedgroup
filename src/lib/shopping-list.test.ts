import { describe, expect, it } from "vitest";
import { shoppingRequestSchema, validateShoppingList, validateBudgetSelection } from "./shopping-list";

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

describe("budget recommendations", () => {
  const catalog = [{ id: "rice", name: "أرز", handle: "rice", price: 180, currency: "EGP", description: "" }];
  const selection = { title: "مشتريات", notes: "", categories: [{ name: "حبوب", items: [{ name: "rice", quantity: 2, unit: "عبوة", suggested: true }] }] };
  it("calculates actual catalog prices and remaining budget", () => {
    expect(validateBudgetSelection(selection, catalog, 500)).toMatchObject({ total: 360, remaining: 140 });
  });
  it("rejects selections over the shopper budget", () => {
    expect(() => validateBudgetSelection(selection, catalog, 300)).toThrow();
  });
  it("rejects invented or unavailable products", () => {
    expect(() => validateBudgetSelection(selection, [], 500)).toThrow();
  });
  it("rejects fractional product packs", () => {
    const invalid = structuredClone(selection); invalid.categories[0].items[0].quantity = 1.5;
    expect(() => validateBudgetSelection(invalid, catalog, 500)).toThrow();
  });
  it("rejects nonpositive budgets", () => {
    expect(shoppingRequestSchema.safeParse({ needs: "بقالة", budget: 0 }).success).toBe(false);
  });
});