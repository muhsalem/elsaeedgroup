import { z } from "zod";

export const supplyUnits = ["كيلو", "جرام", "لتر", "عبوة", "كرتونة", "قطعة"] as const;
export const supplyRequestSchema = z.object({
  company: z.string().trim().min(1, "أدخل اسم المنشأة").max(150),
  contact_name: z.string().trim().min(1, "أدخل اسم المسؤول").max(100),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{7,25}$/, "أدخل رقم موبايل صحيح"),
  email: z.string().trim().email("أدخل بريدًا إلكترونيًا صحيحًا").max(255),
  city: z.string().trim().min(1, "أدخل المدينة أو المحافظة").max(150),
  details: z.string().trim().max(2000),
  items: z.array(z.object({
    name: z.string().trim().min(1, "أدخل اسم كل منتج").max(120),
    quantity: z.number().finite().positive("الكميات يجب أن تكون أكبر من صفر").max(1000000),
    unit: z.enum(supplyUnits),
  })).min(1, "أضف منتجًا واحدًا على الأقل").max(30),
});

export function formatSupplyDetails(data: z.infer<typeof supplyRequestSchema>) {
  return ["المنتجات والكميات المطلوبة:", ...data.items.map(item => `• ${item.name}: ${item.quantity} ${item.unit}`), data.details ? `\nملاحظات: ${data.details}` : ""].filter(Boolean).join("\n");
}