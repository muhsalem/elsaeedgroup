import { describe, expect, it } from "vitest";
import { formatSupplyDetails, supplyRequestSchema } from "./supply-request";

const request = { company: "مطعم الاختبار", contact_name: "مسؤول التوريد", phone: "01012345678", email: "test@example.com", city: "القاهرة", details: "", items: [{ name: "أرز", quantity: 25, unit: "كيلو" as const }] };
describe("wholesale supply requests", () => {
  it("preserves requested products and quantities for the owner", () => {
    expect(formatSupplyDetails(supplyRequestSchema.parse(request))).toContain("أرز: 25 كيلو");
  });
  it("requires contact information", () => {
    expect(supplyRequestSchema.safeParse({ ...request, phone: "", email: "" }).success).toBe(false);
  });
  it("requires at least one requested product", () => {
    expect(supplyRequestSchema.safeParse({ ...request, items: [] }).success).toBe(false);
  });
  it("rejects zero or negative quantities", () => {
    for (const quantity of [0, -1]) expect(supplyRequestSchema.safeParse({ ...request, items: [{ ...request.items[0], quantity }] }).success).toBe(false);
  });
});