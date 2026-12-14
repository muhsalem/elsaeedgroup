import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ClipboardList, Sparkles, Square, Trash2, Copy, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { shoppingRequestSchema, validateShoppingList, type ShoppingList, type BudgetResult } from "@/lib/shopping-list";

export const Route = createFileRoute("/shopping-list")({
  head: () => ({ meta: [
    { title: "قائمة التسوق الذكية | السعيد" },
    { name: "description", content: "حوّل احتياجات البقالة إلى قائمة تسوق مصنفة بكميات مقترحة مع السعيد." },
    { property: "og:title", content: "قائمة التسوق الذكية | السعيد" },
    { property: "og:description", content: "احتياجات مطبخك مرتبة في قائمة تسوق قابلة للتعديل." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ShoppingListPage,
});

function ShoppingListPage() {
  const { user, loading } = useAuth();
  const [needs, setNeeds] = useState("");
  const [budget, setBudget] = useState("");
  const [preferences, setPreferences] = useState("");
  const [budgetResult, setBudgetResult] = useState<BudgetResult | null>(null);
  const [list, setList] = useState<ShoppingList | null>(null);
  const [checked, setChecked] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [progress, setProgress] = useState(0);
  const abort = useRef<AbortController | null>(null);
  useEffect(() => () => abort.current?.abort(), []);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    const parsed = shoppingRequestSchema.safeParse({ needs, preferences, ...(budget ? { budget: Number(budget) } : {}) });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "راجع احتياجاتك"); return; }
    setBusy(true); setError(""); setStatus(""); setProgress(0);
    setBudgetResult(null); setList(null);
    const controller = new AbortController(); abort.current = controller;
    try {
      const { data } = await supabase.auth.getSession();
      if (!data.session) throw new Error("سجّل دخولك لإنشاء قائمة التسوق");
      const response = await fetch("/api/shopping-list", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session.access_token}` }, body: JSON.stringify(parsed.data), signal: controller.signal });
      if (!response.ok) { const failure = await response.json(); throw new Error(failure.error ?? "تعذر إعداد القائمة"); }
      const reader = response.body?.getReader();
      if (!reader) throw new Error("تعذر استقبال القائمة");
      const decoder = new TextDecoder(); let buffer = ""; let completed = false;
      const consume = (line: string) => {
        if (!line.trim()) return;
        const event = JSON.parse(line);
        if (event.type === "error") throw new Error(event.error);
        if (event.type === "partial") setProgress(event.list?.categories?.reduce((sum: number, c: { items?: unknown[] }) => sum + (c.items?.length ?? 0), 0) ?? 0);
        if (event.type === "complete") { setList(validateShoppingList(event.list)); setChecked([]); completed = true; }
        if (event.type === "budget-complete") { setBudgetResult(event.result); completed = true; }
      };
      while (true) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const lines = buffer.split("\n"); buffer = lines.pop() ?? "";
        lines.forEach(consume);
        if (done) { consume(buffer); break; }
      }
      if (!completed) throw new Error("انقطع إعداد القائمة؛ احتياجاتك محفوظة في الحقل");
    } catch (err) {
      if (controller.signal.aborted) setStatus("تم إيقاف إعداد القائمة");
      else setError(err instanceof Error ? err.message : "تعذر إعداد القائمة");
    } finally { setBusy(false); abort.current = null; }
  }

  function edit(categoryIndex: number, itemIndex: number, field: "name" | "quantity" | "unit", value: string) {
    if (!list) return;
    const next = structuredClone(list);
    const item = next.categories[categoryIndex]?.items[itemIndex];
    if (!item) return;
    if (field === "quantity") { const quantity = Number(value); if (quantity > 0 && quantity <= 10000) { item.quantity = quantity; item.suggested = false; } }
    else item[field] = value;
    setList(next);
  }

  async function copy() {
    if (!list) return;
    try {
      await navigator.clipboard.writeText([list.title, ...list.categories.flatMap(c => ["\n" + c.name, ...c.items.map(i => `${i.name}: ${i.quantity} ${i.unit}${i.suggested ? " (مقترح)" : ""}`)]), list.notes].join("\n"));
      setStatus("تم نسخ القائمة");
    } catch { setError("تعذر نسخ القائمة في هذا المتصفح"); }
  }

  return <section className="container mx-auto max-w-5xl px-4 py-10 md:py-14">
    <div className="mb-8 flex flex-wrap items-center gap-3"><ClipboardList className="h-9 w-9 text-primary" /><h1 className="text-3xl md:text-4xl">قائمة التسوق الذكية</h1><Button asChild variant="outline"><Link to="/meal-plan">خطة وجبات الأسبوع</Link></Button></div>
    <form onSubmit={generate} className="space-y-4 border-b border-border pb-8">
      <Label htmlFor="shopping-needs" className="text-base">إيه احتياجات مطبخك؟</Label>
      <Textarea id="shopping-needs" value={needs} onChange={e => setNeeds(e.target.value)} maxLength={3000} disabled={busy} className="min-h-36 text-base" placeholder="مثلاً: محتاج فطار لأربع أشخاص لمدة أسبوع، و٥ كيلو أرز ولتر زيت، من غير مكسرات." />
      <div className="grid md:grid-cols-[1fr_2fr] gap-4">
        <div className="space-y-2"><Label htmlFor="shopping-budget">الميزانية بالجنيه المصري (اختياري)</Label><Input id="shopping-budget" type="number" min="0.01" max="1000000" step="0.01" value={budget} onChange={e => setBudget(e.target.value)} disabled={busy} placeholder="مثال: ٥٠٠" /></div>
        <div className="space-y-2"><Label htmlFor="shopping-preferences">التفضيلات الغذائية والحساسيات</Label><Input id="shopping-preferences" maxLength={1500} value={preferences} onChange={e => setPreferences(e.target.value)} disabled={busy} placeholder="مثال: نباتي، بدون مكسرات" /></div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {user ? <Button type="submit" size="lg" disabled={busy || !needs.trim()}><Sparkles />{budget ? "اقترح مشتريات ضمن ميزانيتي" : "رتّب احتياجاتي"}</Button> : <Button asChild size="lg" disabled={loading}><Link to="/auth">تسجيل الدخول لإعداد القائمة</Link></Button>}
        {busy && <Button type="button" variant="outline" onClick={() => abort.current?.abort()}><Square />إيقاف</Button>}
        <span className="text-xs text-muted-foreground">{needs.length} / ٣٠٠٠</span>
      </div>
      {busy && <p role="status" className="flex items-center gap-2 text-primary"><Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" />{progress ? `جاري ترتيب ${progress} صنف…` : "جاري إعداد قائمتك…"}</p>}
      {error && <p role="alert" className="text-destructive break-words">{error}</p>}
      {status && <p role="status" className="text-primary">{status}</p>}
    </form>
    {budgetResult && <section className="py-8 space-y-5">
      <h2 className="text-2xl">مشتريات مناسبة لميزانيتك</h2>
      <div className="flex flex-wrap gap-6 border-y border-border py-4"><p>إجمالي المنتجات: <strong>{budgetResult.total.toFixed(2)} ج.م</strong></p><p>المتبقي: <strong>{budgetResult.remaining.toFixed(2)} ج.م</strong></p></div>
      {budgetResult.notes && <p className="text-sm text-muted-foreground">{budgetResult.notes}</p>}
      {budgetResult.items.map(item => <div key={item.id} className="flex flex-wrap justify-between gap-3 border-b border-border py-4">
        <Link to="/product/$handle" params={{ handle: item.handle }} className="text-primary font-semibold">{item.name}</Link>
        <p>{item.quantity} عبوة × {item.price.toFixed(2)} ج.م = {(item.quantity * item.price).toFixed(2)} ج.م</p>
      </div>)}
      <p className="text-sm text-muted-foreground">الأسعار والتوافر وقت إعداد القائمة؛ الشحن والضرائب غير محسوبة. راجع المكونات على العبوة للحساسيات.</p>
      <Button asChild variant="outline"><Link to="/baqala">تسوّق المنتجات</Link></Button>
    </section>}
    {list ? <div className="pt-8" aria-busy={busy}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl">{list.title}</h2><Button variant="outline" onClick={copy}><Copy />نسخ القائمة</Button></div>
      <p className="mb-6 text-sm text-muted-foreground">الكميات المعلّمة «مقترح» تقديرية. القائمة لا تضيف منتجات إلى سلة الشراء.</p>
      {list.notes && <p className="mb-6 border-s-2 border-accent ps-3 text-sm leading-relaxed">{list.notes}</p>}
      <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
        {list.categories.map((category, ci) => <section key={ci}>
          <h3 className="mb-2 border-b border-border pb-3 text-lg text-primary">{category.name}</h3>
          {category.items.map((item, ii) => { const id = `${ci}-${ii}`; return <div key={id} className="flex items-center gap-2 border-b border-border/60 py-3">
            <Checkbox aria-label={`تم شراء ${item.name}`} checked={checked.includes(id)} onCheckedChange={value => setChecked(prev => value ? [...prev, id] : prev.filter(v => v !== id))} />
            <div className="min-w-0 flex-1"><Input aria-label={`اسم الصنف ${id}`} value={item.name} onChange={e => edit(ci, ii, "name", e.target.value)} className={checked.includes(id) ? "line-through opacity-60" : ""} />{item.suggested && <span className="text-xs text-accent">مقترح</span>}</div>
            <Input aria-label={`كمية ${item.name}`} type="number" min="0.01" max="10000" step="0.25" value={item.quantity} onChange={e => edit(ci, ii, "quantity", e.target.value)} className="w-20" />
            <Input aria-label={`وحدة ${item.name}`} value={item.unit} onChange={e => edit(ci, ii, "unit", e.target.value)} className="w-16" />
            <Button variant="ghost" size="icon" aria-label={`حذف ${item.name}`} title={`حذف ${item.name}`} onClick={() => { const next = structuredClone(list); next.categories[ci].items.splice(ii, 1); next.categories = next.categories.filter(c => c.items.length); setList(next); setChecked([]); }}><Trash2 className="text-muted-foreground" /></Button>
          </div>; })}
        </section>)}
      </div>
      <Button asChild className="mt-8" variant="outline"><Link to="/products">تصفّح منتجات المتجر</Link></Button>
    </div> : !budgetResult && <div className="flex flex-col items-center gap-3 py-12 text-muted-foreground"><ClipboardList className="h-12 w-12" /><p>قائمتك في انتظار احتياجاتك</p></div>}
  </section>;
}