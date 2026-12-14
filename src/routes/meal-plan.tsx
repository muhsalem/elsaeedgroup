import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, Plus, Trash2, Sparkles, Square, Copy, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { mealRequestSchema, mealSlots, validateMealResult, type MealPlanResult } from "@/lib/meal-plan";
import kitchenImage from "@/assets/home-kitchen.jpg";

export const Route = createFileRoute("/meal-plan")({
  head: () => ({ meta: [
    { title: "خطة وجبات الأسبوع | السعيد" },
    { name: "description", content: "خطة وجبات أسبوعية تراعي حساسياتك وتفضيلاتك الغذائية مع قائمة مشتريات من منتجات بقالة السعيد المتاحة." },
    { property: "og:title", content: "خطة وجبات الأسبوع | السعيد" },
    { property: "og:description", content: "وجبات للأسرة تراعي الحساسيات والتفضيلات الغذائية وكميات مطبخك من المنتجات المتاحة." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: MealPlanner,
});

function MealPlanner() {
  const { user, loading } = useAuth();
  const [pantry, setPantry] = useState([{ id: "pantry-1", name: "", quantity: "", unit: "كيلو" }]);
  const nextId = useRef(2);
  const [familySize, setFamilySize] = useState("4");
  const [slots, setSlots] = useState<Array<typeof mealSlots[number]>>(["غداء"]);
  const [requirements, setRequirements] = useState("");
  const [preferences, setPreferences] = useState("");
  const [allergies, setAllergies] = useState("");
  const [plan, setPlan] = useState<MealPlanResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [progress, setProgress] = useState(0);
  const [checked, setChecked] = useState<string[]>([]);
  const abort = useRef<AbortController | null>(null);
  const [draftReady, setDraftReady] = useState(false);
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("baraka-meal-draft");
      if (raw) {
        const saved = JSON.parse(raw);
        const parsed = mealRequestSchema.safeParse(saved);
        if (parsed.success) {
          setPantry(parsed.data.pantry.map(i => ({ ...i, quantity: String(i.quantity) })));
          nextId.current = 100;
          setFamilySize(String(parsed.data.familySize)); setSlots(parsed.data.slots);
          setRequirements(parsed.data.requirements); setPreferences(parsed.data.preferences);
          setAllergies(parsed.data.allergies);
        }
      }
    } catch { /* Storage can be unavailable in private browsing. */ }
    setDraftReady(true);
  }, []);
  useEffect(() => {
    if (!draftReady) return;
    try {
      const draft = { pantry: pantry.filter(i => i.name.trim() || i.quantity).map(i => ({ ...i, quantity: Number(i.quantity) })), familySize: Number(familySize), slots, requirements, preferences, allergies };
      if (mealRequestSchema.safeParse(draft).success) sessionStorage.setItem("baraka-meal-draft", JSON.stringify(draft));
    } catch { /* Keep the form usable without storage. */ }
  }, [draftReady, pantry, familySize, slots, requirements, preferences, allergies]);
  useEffect(() => () => abort.current?.abort(), []);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    const parsed = mealRequestSchema.safeParse({ pantry: pantry.filter(i => i.name.trim() || i.quantity).map(i => ({ ...i, quantity: Number(i.quantity) })), familySize: Number(familySize), slots, requirements, preferences, allergies });
    if (!parsed.success) { setError("راجع أسماء الأصناف وكمياتها ووحداتها وعدد الأفراد، واكتب احتياجات الوجبات واختر نوع وجبة واحدًا على الأقل."); return; }
    setBusy(true); setError(""); setStatus(""); setProgress(0); setPlan(null); setChecked([]);
    const controller = new AbortController(); abort.current = controller;
    let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;
    try {
      const { data } = await supabase.auth.getSession();
      if (!data.session) throw new Error("سجّل دخولك لإعداد خطة الوجبات");
      const response = await fetch("/api/meal-plan", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session.access_token}` }, body: JSON.stringify(parsed.data), signal: controller.signal });
      if (!response.ok) { const failure = await response.json(); throw new Error(failure.error ?? "تعذر إعداد الخطة"); }
      reader = response.body?.getReader();
      if (!reader) throw new Error("تعذر استقبال الخطة");
      const decoder = new TextDecoder(); let buffer = ""; let complete = false;
      const consume = (line: string) => {
        if (!line.trim()) return;
        const event = JSON.parse(line);
        if (event.type === "error") throw new Error(event.error);
        if (event.type === "partial") setProgress(Math.min(7, event.plan?.days?.length ?? 0));
        if (event.type === "complete") { setPlan(validateMealResult(event.plan, parsed.data)); complete = true; }
      };
      while (true) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const lines = buffer.split("\n"); buffer = lines.pop() ?? ""; lines.forEach(consume);
        if (done) { consume(buffer); break; }
      }
      if (!complete) throw new Error("انقطع إعداد الخطة؛ مدخلاتك لم تتغير");
    } catch (err) {
      if (controller.signal.aborted) setStatus("تم إيقاف إعداد الخطة");
      else setError(err instanceof Error ? err.message : "تعذر إعداد الخطة");
    } finally { await reader?.cancel().catch(() => {}); setBusy(false); abort.current = null; }
  }

  function ingredientName(id: string, source: string) {
    return source === "pantry" ? pantry.find(i => i.id === id)?.name ?? "" : plan?.items.find(i => i.id === id)?.name ?? "";
  }
  async function copy() {
    if (!plan) return;
    try {
      await navigator.clipboard.writeText([plan.title, ...plan.days.flatMap(d => [d.day, ...d.meals.map(m => `${m.slot}: ${m.name}\n${m.ingredients.map(i => `${ingredientName(i.id, i.source)}: ${i.quantity} ${i.unit}`).join("، ")}\n${m.preparation}`)]), "قائمة المشتريات", ...plan.items.map(i => `${i.name}: ${i.quantity} عبوة — ${(i.quantity * i.price).toFixed(2)} ج.م`), `الإجمالي: ${plan.total.toFixed(2)} ج.م`, plan.notes].join("\n\n"));
      setStatus("تم نسخ الخطة وقائمة المشتريات");
    } catch { setError("تعذر النسخ في هذا المتصفح"); }
  }

  return <section className="container mx-auto max-w-6xl px-4 py-10">
    <div className="mb-8 flex items-center justify-between gap-6 border-b border-border pb-6">
      <div><CalendarDays className="mb-3 h-8 w-8 text-primary" /><h1 className="text-3xl md:text-4xl">خطة وجبات الأسبوع</h1></div>
      <img src={kitchenImage} alt="تجهيز وجبات منزلية" className="hidden h-32 w-48 rounded-lg object-cover sm:block" />
    </div>
    <form onSubmit={generate} className="space-y-6 border-b border-border pb-8">
      <fieldset disabled={busy} className="space-y-4">
        <legend className="mb-3 text-xl font-semibold">الموجود في البيت</legend>
        {pantry.map((item, index) => <div key={item.id} className="grid grid-cols-[1fr_1fr_40px] gap-2 sm:grid-cols-[2fr_1fr_1fr_40px]">
          <Input aria-label={`الصنف ${index + 1}`} placeholder="اسم الصنف" maxLength={100} value={item.name} className="col-span-2 sm:col-span-1" onChange={e => { setPlan(null); setPantry(p => p.map(i => i.id === item.id ? { ...i, name: e.target.value } : i)); }} />
          <Input aria-label={`كمية الصنف ${index + 1}`} placeholder="الكمية" type="number" min="0.01" max="10000" step="any" value={item.quantity} onChange={e => { setPlan(null); setPantry(p => p.map(i => i.id === item.id ? { ...i, quantity: e.target.value } : i)); }} />
          <Input aria-label={`وحدة الصنف ${index + 1}`} placeholder="كيلو، لتر، قطعة" maxLength={30} value={item.unit} onChange={e => { setPlan(null); setPantry(p => p.map(i => i.id === item.id ? { ...i, unit: e.target.value } : i)); }} />
          <Button type="button" variant="ghost" size="icon" className="col-start-3 row-start-1 sm:col-start-auto sm:row-start-auto" aria-label={`حذف الصنف ${index + 1}`} title="حذف الصنف" onClick={() => { setPlan(null); setPantry(p => p.filter(i => i.id !== item.id)); }}><Trash2 /></Button>
        </div>)}
        <Button type="button" variant="outline" disabled={pantry.length >= 40} onClick={() => { setPlan(null); setPantry(p => [...p, { id: `pantry-${nextId.current++}`, name: "", quantity: "", unit: "كيلو" }]); }}><Plus />إضافة صنف</Button>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2"><Label htmlFor="meal-family">عدد أفراد الأسرة</Label><Input id="meal-family" type="number" min="1" max="30" value={familySize} onChange={e => { setPlan(null); setFamilySize(e.target.value); }} /></div>
          <fieldset><legend className="mb-3 text-sm font-medium">الوجبات المطلوبة يوميًا</legend><div className="flex flex-wrap gap-5">{mealSlots.map(slot => <Label key={slot} className="flex items-center gap-2"><Checkbox checked={slots.includes(slot)} onCheckedChange={value => { setPlan(null); setSlots(s => value ? [...s, slot] : s.filter(i => i !== slot)); }} />{slot}</Label>)}</div></fieldset>
        </div>
        <div className="space-y-2"><Label htmlFor="meal-needs">احتياجات وجباتك</Label><Textarea id="meal-needs" maxLength={2000} value={requirements} onChange={e => { setPlan(null); setRequirements(e.target.value); }} placeholder="مثال: غداء لأربع أشخاص طوال الأسبوع، وصفات مصرية سريعة ومتنوعة" /></div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2"><Label htmlFor="meal-preferences">التفضيلات الغذائية</Label><Textarea id="meal-preferences" maxLength={1500} value={preferences} onChange={e => { setPlan(null); setPreferences(e.target.value); }} placeholder="مثال: نباتي، وجبات خفيفة، بدون لحوم" /></div>
          <div className="space-y-2"><Label htmlFor="meal-allergies">الحساسيات الغذائية</Label><Textarea id="meal-allergies" maxLength={1500} value={allergies} onChange={e => { setPlan(null); setAllergies(e.target.value); }} placeholder="مثال: الحليب، البيض، الفول السوداني، السمسم، القمح" aria-describedby="meal-safety" /></div>
        </div>
        <p id="meal-safety" className="text-sm leading-relaxed text-muted-foreground">الخطة ليست توصية طبية أو ضمانًا لخلو الطعام من مسببات الحساسية. راجع المكونات وتحذيرات آثار الحساسية على كل عبوة؛ للحساسية الشديدة استشر مختصًا قبل الاعتماد على الخطة.</p>
      </fieldset>
      <div className="flex flex-wrap gap-3">{user ? <Button type="submit" size="lg" disabled={busy}><Sparkles />إعداد خطة الأسبوع</Button> : <Button asChild size="lg" disabled={loading}><Link to="/auth" search={{ returnTo: "/meal-plan" }}>تسجيل الدخول لإعداد الخطة</Link></Button>}{busy && <Button type="button" variant="outline" onClick={() => abort.current?.abort()}><Square />إيقاف</Button>}</div>
      {busy && <p role="status" className="flex items-center gap-2 text-primary"><Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" />{progress ? `جاري إعداد ${progress} من ٧ أيام…` : "جاري مراجعة المنتجات وإعداد الوجبات…"}</p>}
      {error && <p role="alert" className="break-words text-destructive">{error}</p>}
      {status && <p role="status" className="text-primary">{status}</p>}
    </form>
    {plan && <div className="space-y-8 pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl">{plan.title}</h2><Button variant="outline" onClick={copy}><Copy />نسخ الخطة والمشتريات</Button></div>
      <p className="text-sm leading-relaxed text-muted-foreground">{plan.notes}</p>
      <div className="grid gap-4 md:grid-cols-2">{plan.days.map(day => <section key={day.day} className="rounded-lg border border-border p-5"><h3 className="mb-4 text-xl text-primary">{day.day}</h3>{day.meals.map(meal => <div key={meal.slot} className="mb-4 space-y-2 last:mb-0"><p className="text-sm text-accent">{meal.slot}</p><h4 className="text-lg">{meal.name}</h4><ul className="space-y-1 text-sm">{meal.ingredients.map((i, n) => <li key={n}>{ingredientName(i.id, i.source)} — {i.quantity} {i.unit} <span className="text-muted-foreground">({i.source === "pantry" ? "من البيت" : "من المتجر"})</span></li>)}</ul><p className="text-sm leading-relaxed text-muted-foreground">{meal.preparation}</p></div>)}</section>)}</div>
      <section className="space-y-4 border-t border-border pt-6"><h2 className="text-2xl">قائمة المشتريات</h2>{plan.items.length ? plan.items.map(item => <div key={item.id} className="flex items-center gap-3 border-b border-border py-3"><Checkbox aria-label={`تم شراء ${item.name}`} checked={checked.includes(item.id)} onCheckedChange={value => setChecked(c => value ? [...c, item.id] : c.filter(i => i !== item.id))} /><div className="min-w-0 flex-1"><Link to="/product/$handle" params={{ handle: item.handle }} className="font-semibold text-primary">{item.name}</Link><p className="text-sm text-muted-foreground">{item.quantity} عبوة × {item.price.toFixed(2)} ج.م</p></div><strong className="shrink-0 text-sm">{(item.quantity * item.price).toFixed(2)} ج.م</strong></div>) : <p>الموجود في البيت يكفي للوجبات المقترحة؛ لا تحتاج مشتريات إضافية.</p>}<p>إجمالي المنتجات: <strong>{plan.total.toFixed(2)} ج.م</strong></p><p className="text-sm text-muted-foreground">الأسعار والتوافر وقت إعداد الخطة؛ الشحن والضرائب غير محسوبة. راجع مكونات العبوات للحساسيات. لم تُضف منتجات للسلة ولم يتم شراء أي شيء.</p><Button asChild variant="outline"><Link to="/baqala">تسوّق بقالة السعيد</Link></Button></section>
    </div>}
  </section>;
}