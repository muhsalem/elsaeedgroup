import { describe, expect, it } from "vitest";
import { formatCommercialInquiry, getInquiryTopic } from "./commercial-inquiry";
describe("commercial inquiry routing", () => {
  it("accepts only agency and franchise inquiry types", () => { expect(getInquiryTopic("agency")).toBe("agency"); expect(getInquiryTopic("franchise")).toBe("franchise"); expect(getInquiryTopic("https://external.example")).toBeUndefined(); });
  it("preserves proposed distribution quantities in the existing inbox", () => { const result = formatCommercialInquiry("agency", { brand: "زيت", city: "القاهرة", company: "منشأة اختبار", phone: "01012345678", budget: "100 كرتونة شهريًا", message: "توزيع تجريبي" }); expect(result).toContain("100 كرتونة شهريًا"); expect(result).toContain("القاهرة"); });
});