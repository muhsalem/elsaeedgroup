import { z } from "zod";
import type { CatalogChoice } from "./shopping-list";

export const mealSlots = ["إفطار", "غداء", "عشاء"] as const;
export const weekDays = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"] as const;
export const mealRequestSchema = z.object({
  pantry: z.array(z.object({ id: z.string().min(1), name: z.string().trim().min(1).max(100), quantity: z.number().finite().positive().max(10000), unit: z.string().trim().min(1).max(30) }).strict()).max(40),
  familySize: z.number().int().min(1).max(30),
  slots: z.array(z.enum(mealSlots)).min(1).max(3),
  requirements: z.string().trim().min(3).max(2000),
  preferences: z.string().trim().max(1500),
  allergies: z.string().trim().max(1500).default(""),
}).strict().superRefine((data, ctx) => {
  if (new Set(data.pantry.map(i => i.id)).size !== data.pantry.length || new Set(data.slots).size !== data.slots.length) ctx.addIssue({ code: "custom", message: "راجع الأصناف والوجبات المكررة" });
});
export type MealRequest = z.infer<typeof mealRequestSchema>;

export const mealPlanSchema = z.object({
  title: z.string(), notes: z.string(),
  days: z.array(z.object({
    day: z.string(), meals: z.array(z.object({
      slot: z.string(), name: z.string(), preparation: z.string(),
      ingredients: z.array(z.object({ source: z.enum(["pantry", "catalog"]), id: z.string(), quantity: z.number(), unit: z.string() }).strict()),
    }).strict()),
  }).strict()),
}).strict();
export type MealPlan = z.infer<typeof mealPlanSchema>;

export function validateMealPlan(input: unknown, request: MealRequest, catalog: CatalogChoice[]) {
  const plan = mealPlanSchema.parse(input);
  if (!plan.title.trim() || plan.title.length > 150 || plan.notes.length > 4000 || plan.days.length !== 7 || new Set(plan.days.map(d => d.day)).size !== 7 || plan.days.some(d => !weekDays.some(day => day === d.day))) throw new Error("تعذر اعتماد خطة كاملة لسبعة أيام");
  const pantryUsed = new Map<string, number>();
  const catalogUsed = new Map<string, number>();
  for (const day of plan.days) {
    if (day.meals.length !== request.slots.length || new Set(day.meals.map(m => m.slot)).size !== request.slots.length) throw new Error("الخطة لا تغطي الوجبات المطلوبة");
    for (const meal of day.meals) {
      if (!request.slots.some(slot => slot === meal.slot) || !meal.name.trim() || meal.name.length > 150 || !meal.preparation.trim() || meal.preparation.length > 2000 || !meal.ingredients.length || meal.ingredients.length > 20) throw new Error("بيانات وجبة غير صالحة");
      for (const ingredient of meal.ingredients) {
        if (!Number.isFinite(ingredient.quantity) || ingredient.quantity <= 0 || ingredient.quantity > 10000) throw new Error("كمية مكوّن غير صالحة");
        if (ingredient.source === "pantry") {
          const item = request.pantry.find(i => i.id === ingredient.id);
          const used = (pantryUsed.get(ingredient.id) ?? 0) + ingredient.quantity;
          if (!item || ingredient.unit !== item.unit || used > item.quantity + 1e-9) throw new Error("الخطة تتجاوز الكميات الموجودة في البيت أو تغيّر وحداتها");
          pantryUsed.set(ingredient.id, used);
        } else {
          if (!catalog.some(i => i.id === ingredient.id) || ingredient.unit !== "عبوة") throw new Error("الخطة تتضمن منتجًا غير متاح");
          catalogUsed.set(ingredient.id, (catalogUsed.get(ingredient.id) ?? 0) + ingredient.quantity);
        }
      }
    }
  }
  const items = [...catalogUsed].map(([id, used]) => {
    const product = catalog.find(i => i.id === id);
    if (!product || Math.ceil(used - 1e-9) > 10000) throw new Error("كمية شراء غير صالحة");
    return { ...product, quantity: Math.ceil(used - 1e-9) };
  });
  if (items.some(i => i.currency !== "EGP")) throw new Error("عملة المنتجات مختلفة");
  const total = items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.quantity, 0) / 100;
  const days = weekDays.map(day => plan.days.find(d => d.day === day)).filter((day): day is MealPlan["days"][number] => Boolean(day));
  return { ...plan, days, items, total };
}
export type MealPlanResult = ReturnType<typeof validateMealPlan>;

export function validateMealResult(input: unknown, request: MealRequest): MealPlanResult {
  const result = z.object({
    items: z.array(z.object({ id: z.string().min(1), name: z.string().min(1), handle: z.string().min(1), price: z.number().finite().positive(), currency: z.literal("EGP"), description: z.string(), quantity: z.number().int().positive().max(10000) })),
    total: z.number().finite().nonnegative(),
  }).passthrough().parse(input);
  if (new Set(result.items.map(i => i.id)).size !== result.items.length) throw new Error("قائمة مشتريات مكررة");
  const validated = validateMealPlan(input && typeof input === "object" ? (({ items, total, ...plan }) => plan)(input as Record<string, unknown>) : input, request, result.items);
  if (validated.total !== result.total || validated.items.length !== result.items.length || validated.items.some(i => result.items.find(p => p.id === i.id)?.quantity !== i.quantity)) throw new Error("إجمالي المشتريات أو الكميات غير متطابق");
  return validated;
}