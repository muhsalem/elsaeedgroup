import { z } from "zod";

export const shoppingRequestSchema = z.object({
  needs: z.string().trim().min(3, "اكتب احتياجاتك أولاً").max(3000, "اختصر احتياجاتك إلى ٣٠٠٠ حرف"),
  budget: z.number().finite().positive().max(1000000).optional(),
  preferences: z.string().trim().max(1500).optional(),
  subscription: z.object({ familySize: z.number().int().min(1).max(30) }).strict().optional(),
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

export type CatalogChoice = { id: string; name: string; handle: string; price: number; currency: string; description: string };
export type BudgetResult = { items: Array<CatalogChoice & { quantity: number }>; total: number; remaining: number; currency: string; notes: string };

export function validateBoxSelection(list: ShoppingList, catalog: CatalogChoice[]) {
  const allowed = ["صندوق فاكهة", "صندوق خضار طازج", "صندوق إفطار صحي", "صندوق وجبات جاهزة للطهي"];
  if (!allowed.includes(list.title)) throw new Error("تعذر تحديد نوع صندوق مناسب");
  const result = validateBudgetSelection(list, catalog, Number.MAX_SAFE_INTEGER / 100);
  return { ...result, boxKind: list.title };
}

export function validateBudgetSelection(list: ShoppingList, catalog: CatalogChoice[], budget: number): BudgetResult {
  const selected = new Map<string, CatalogChoice & { quantity: number }>();
  for (const item of list.categories.flatMap(category => category.items)) {
    const product = catalog.find(product => product.id === item.name);
    if (!product || !Number.isSafeInteger(item.quantity) || item.quantity <= 0 || item.quantity > 10000) throw new Error("القائمة تضم منتجًا أو كمية غير صالحة");
    const previous = selected.get(product.id);
    selected.set(product.id, { ...product, quantity: (previous?.quantity ?? 0) + item.quantity });
  }
  const items = [...selected.values()];
  if (!items.length) throw new Error(list.notes || "لا توجد منتجات مناسبة للميزانية والتفضيلات");
  const currency = items[0]?.currency ?? "EGP";
  if (items.some(item => item.currency !== currency)) throw new Error("تعذر حساب منتجات بعملات مختلفة");
  const totalCents = items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0);
  if (totalCents > Math.round(budget * 100)) throw new Error("القائمة المقترحة تتجاوز الميزانية؛ لم يتم اعتمادها");
  return { items, total: totalCents / 100, remaining: (Math.round(budget * 100) - totalCents) / 100, currency, notes: list.notes };
}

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