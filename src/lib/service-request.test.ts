import { describe, it, expect } from "vitest";
import { serviceRequestSchema, formatServiceDetails, boxKinds } from "./service-request";
import { shoppingRequestSchema, validateBoxSelection, type ShoppingList } from "./shopping-list";
const request = { service: "supply", company: "مطبخ اختبار", contact_name: "اختبار", phone: "01012345678", email: "test@example.com", city: "القاهرة", address: "عنوان اختبار القاهرة", details: "كل يوم اثنين", items: [{ name: "أرز", quantity: 25, unit: "كيلو" }], familySize: 4, preferences: "بدون مكسرات", boxKind: boxKinds[0], frequency: "أسبوعي", deliveryDate: "2099-01-01", deliveryWindow: "٩ صباحًا – ١٢ ظهرًا" };
describe("service request rules", () => {
  it("retains homemade quantities and recurring delivery after merging into boxes brand", () => { const data = serviceRequestSchema.parse({ ...request, service: "homemade", items: [{ name: "وجبة مطهية", quantity: 6, unit: "قطعة" }] }); const details = formatServiceDetails(data); expect(data.service).toBe("homemade"); expect(details).toContain("وجبة مطهية: 6 قطعة"); expect(details).toContain("2099-01-01"); });
  it("offers all four weekly box options", () => { for (const boxKind of ["صندوق فاكهة", "صندوق خضار طازج", "صندوق إفطار صحي", "صندوق وجبات جاهزة للطهي"]) expect(serviceRequestSchema.safeParse({ ...request, service: "boxes", boxKind, frequency: "أسبوعي" }).success).toBe(true); });
  it("preserves product quantities and supply schedules", () => { const details = formatServiceDetails(serviceRequestSchema.parse(request)); expect(details).toContain("أرز: 25 كيلو"); expect(details).toContain("2099-01-01"); expect(details).toContain("كل يوم اثنين"); expect(details).toContain("أسبوعي"); });
  it("preserves family preferences for box requests", () => { const data = serviceRequestSchema.parse({ ...request, service: "boxes" }); expect(formatServiceDetails(data)).toContain("عدد أفراد الأسرة: 4"); expect(formatServiceDetails(data)).toContain("بدون مكسرات"); });
  it("rejects missing or past delivery dates", () => { for (const deliveryDate of ["", "2020-01-01", "2099-02-31"]) expect(serviceRequestSchema.safeParse({ ...request, deliveryDate }).success).toBe(false); });
  it("requires a positive integer family size for recommendations", () => { for (const familySize of [0, -1, 2.5]) expect(shoppingRequestSchema.safeParse({ needs: "صندوق للأسرة", subscription: { familySize } }).success).toBe(false); });
});
describe("catalog-only box recommendations", () => {
  const catalog = [{ id: "real", name: "تفاح", handle: "apple", price: 25, currency: "EGP", description: "تفاح" }];
  const list: ShoppingList = { title: "صندوق فاكهة", notes: "لأسبوع", categories: [{ name: "فاكهة", items: [{ name: "real", quantity: 4, unit: "عبوة", suggested: true }] }] };
  it("uses actual catalog prices and pack quantities", () => { const result = validateBoxSelection(list, catalog); expect(result.total).toBe(100); expect(result.items[0]?.name).toBe("تفاح"); expect(result.items[0]?.quantity).toBe(4); });
  it("rejects invented products", () => expect(() => validateBoxSelection({ ...list, categories: [{ name: "فاكهة", items: [{ name: "invented", quantity: 1, unit: "عبوة", suggested: true }] }] }, catalog)).toThrow());
  it("rejects fractional pack quantities", () => expect(() => validateBoxSelection({ ...list, categories: [{ name: "فاكهة", items: [{ name: "real", quantity: 1.5, unit: "عبوة", suggested: true }] }] }, catalog)).toThrow());
});