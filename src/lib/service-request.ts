import { z } from "zod";
import { supplyRequestSchema, formatSupplyDetails } from "./supply-request";
import { SISTER_BRANDS } from "./site-config";

export const boxKinds = ["صندوق فاكهة", "صندوق خضار طازج", "صندوق إفطار صحي", "صندوق وجبات جاهزة للطهي"] as const;
export const requestedDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "اختر تاريخًا صحيحًا").refine(value => {
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value && value >= new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" });
}, "اختر موعدًا اليوم أو لاحقًا");
export const deliveryWindows = ["٩ صباحًا – ١٢ ظهرًا", "١٢ ظهرًا – ٤ عصرًا", "٤ عصرًا – ٨ مساءً"] as const;
export const serviceRequestSchema = supplyRequestSchema.extend({
  service: z.enum(["boxes", "supply", "homemade"]),
  familySize: z.number().int().min(1).max(30),
  preferences: z.string().trim().max(1500),
  boxKind: z.enum(boxKinds),
  frequency: z.enum(["أسبوعي", "شهري", "مرة واحدة"]),
  deliveryDate: requestedDateSchema,
  deliveryWindow: z.enum(deliveryWindows),
  address: z.string().trim().min(3, "أدخل عنوان التوصيل").max(500),
});
export type ServiceRequest = z.infer<typeof serviceRequestSchema>;
export function formatServiceDetails(data: ServiceRequest) {
  const brand = { boxes: SISTER_BRANDS.sofra.name, supply: SISTER_BRANDS.supply.name, homemade: SISTER_BRANDS.homemade.name }[data.service];
  return [`الخدمة: ${brand}`, `التكرار: ${data.frequency}`, `موعد مطلوب: ${data.deliveryDate} — ${data.deliveryWindow}`, `العنوان: ${data.address}`, ...(data.service === "supply" ? [] : [`عدد أفراد الأسرة: ${data.familySize}`, `التفضيلات الغذائية: ${data.preferences || "لم تُحدد"}`]), ...(data.service === "boxes" ? [`نوع الصندوق: ${data.boxKind}`] : []), formatSupplyDetails(data), "طلب مبدئي؛ السعر والموعد والتوافر بحاجة إلى تأكيد الفريق."].join("\n");
}