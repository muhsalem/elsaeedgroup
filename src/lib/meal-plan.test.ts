import { describe, expect, it } from "vitest";
import { mealRequestSchema, validateMealPlan, validateMealResult, weekDays, type MealRequest } from "./meal-plan";

const request: MealRequest = { pantry: [{ id: "home-rice", name: "أرز", quantity: 2, unit: "كيلو" }], familySize: 4, slots: ["غداء"], requirements: "غداء أسبوعي", preferences: "", allergies: "" };
const catalog = [{ id: "oil", name: "زيت", handle: "oil", price: 250, currency: "EGP", description: "زيت" }];
const makePlan = () => ({ title: "خطة الأسبوع", notes: "", days: weekDays.map(day => ({ day, meals: [{ slot: "غداء", name: "أرز", preparation: "اطه الأرز بالماء والزيت", ingredients: [{ source: "pantry", id: "home-rice", quantity: 0.25, unit: "كيلو" }, { source: "catalog", id: "oil", quantity: 0.1, unit: "عبوة" }] }] })) });
describe("weekly meal planning", () => {
  it("preserves allergies separately from dietary preferences", () => {
    const parsed = mealRequestSchema.parse({ ...request, allergies: "الحليب والفول السوداني", preferences: "نباتي" });
    expect(parsed.allergies).toBe("الحليب والفول السوداني"); expect(parsed.preferences).toBe("نباتي");
  });
  it("accepts earlier drafts without allergy fields", () => { const { allergies, ...older } = request; expect(mealRequestSchema.parse(older).allergies).toBe(""); });
  it("allows shoppers without pantry stock", () => expect(mealRequestSchema.safeParse({ ...request, pantry: [] }).success).toBe(true));
  it("rejects a streamed total that differs from actual pack prices", () => { const result = validateMealPlan(makePlan(), request, catalog); expect(() => validateMealResult({ ...result, total: 1 }, request)).toThrow(); });
  it("validates a complete streamed result", () => { const result = validateMealPlan(makePlan(), request, catalog); expect(validateMealResult(result, request).total).toBe(250); });
  it("includes seven days and rounds combined catalog fractions to one whole pack at the real price", () => {
    const result = validateMealPlan(makePlan(), request, catalog);
    expect(result.days).toHaveLength(7);
    expect(result.items[0]).toMatchObject({ id: "oil", quantity: 1, price: 250 });
    expect(result.total).toBe(250);
  });
  it("rejects incomplete weeks", () => { const plan = makePlan(); plan.days.pop(); expect(() => validateMealPlan(plan, request, catalog)).toThrow(); });
  it("rejects cumulative pantry usage greater than the two kilos entered", () => { const plan = makePlan(); plan.days[0].meals[0].ingredients[0].quantity = 1; expect(() => validateMealPlan(plan, request, catalog)).toThrow(); });
  it("rejects changed pantry units", () => { const plan = makePlan(); plan.days[0].meals[0].ingredients[0].unit = "جرام"; expect(() => validateMealPlan(plan, request, catalog)).toThrow(); });
  it("rejects products missing from the live catalog", () => { expect(() => validateMealPlan(makePlan(), request, [])).toThrow(); });
  it("rejects missing requested meals", () => { expect(() => validateMealPlan(makePlan(), { ...request, slots: ["إفطار", "غداء"] }, catalog)).toThrow(); });
  it("rejects zero pantry quantities", () => { expect(mealRequestSchema.safeParse({ ...request, pantry: [{ ...request.pantry[0], quantity: 0 }] }).success).toBe(false); });
  it("allows a plan with no shopping when pantry stock covers it", () => { const plan = makePlan(); plan.days.forEach(d => d.meals[0].ingredients.pop()); expect(validateMealPlan(plan, request, []).items).toEqual([]); });
});