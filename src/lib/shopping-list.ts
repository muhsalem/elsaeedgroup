import { z } from "zod";

export const shoppingRequestSchema = z.object({
  needs: z.string().trim().min(3, "اكتب احتياجاتك أولاً").max(3000, "اختصر احتياجاتك إلى ٣٠٠٠ حرف"),
}).strict();

export const shoppingListSchema = z.object({
  title: z.string(),
  notes: z.string(),
  categories: z.array(z.object({
    name: z.string(),
    items: z.array(z.object({
      name: z.string(),
      quantity: z.number(),
      unit: z.string(),
      suggested: z.boolean(),
    }).strict()),
  }).strict()),
}).strict();

export type ShoppingList = z.infer<typeof shoppingListSchema>;

export function validateShoppingList(input: unknown): ShoppingList {
  const list = shoppingListSchema.parse(input);
  if (!list.categories.length || list.categories.length > 12) throw new Error("تعذر إعداد قائمة صالحة");
  let count = 0;
  for (const category of list.categories) {
    if (!category.name.trim() || !category.items.length) throw new Error("تعذر إعداد قائمة صالحة");
    for (const item of category.items) {
      count++;
      if (!item.name.trim() || !item.unit.trim() || !Number.isFinite(item.quantity) || item.quantity <= 0 || item.quantity > 10000) {
        throw new Error("تعذر تحديد كميات صالحة؛ وضّح الكميات المطلوبة");
      }
    }
  }
  if (count > 60) throw new Error("قسّم احتياجاتك إلى قوائم أصغر");
  return list;
}