import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Sparkles, Square, Package, Loader2 } from "lucide-react";
import { BrandServiceHeader } from "@/components/BrandServiceHeader";
import { ServiceOrderForm } from "@/components/ServiceOrderForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { boxKinds } from "@/lib/service-request";
import { shoppingRequestSchema, type BudgetResult } from "@/lib/shopping-list";
import { SISTER_BRANDS } from "@/lib/site-config";
import image from "@/assets/weekly-boxes.jpg";
import homeImage from "@/assets/home-kitchen.jpg";
export const Route = createFileRoute("/boxes")({ head: () => ({ meta: [{ title: "طبخة | صناديق واشتراكات وأكل بيتي" }, { name: "description", content: "صناديق الأسرة ومكونات جاهزة للطهي ووجبات أكل بيتي مطهية حسب الطلب تحت علامة طبخة." }, { property: "og:title", content: "طبخة | صناديق الأسرة والأكل البيتي" }, { property: "og:description", content: "اختر بين صناديق المكونات والاشتراكات وطلب الوجبات المنزلية المطهية." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Boxes });
function Boxes() {
  const [mode, setMode] = useState<"boxes" | "homemade">("boxes");
  const [kind, setKind] = useState<typeof boxKinds[number]>(boxKinds[0]);
  const [family, setFamily] = useState("4");
  const [preferences, setPreferences] = useState("");
  const [result, setResult] = useState<(BudgetResult & { boxKind: string }) | null>(null);
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false); const [status, setStatus] = useState("");
  const { user, loading } = useAuth();
  const abort = useRef<AbortController | null>(null);
  useEffect(() => () => abort.current?.abort(), []);
  async function suggest(e: React.FormEvent) {
    e.preventDefault(); if (busy) return;
    const parsed = shoppingRequestSchema.safeParse({ needs: "اقترح صندوق اشتراك مناسب لأسبوع واحد من المنتجات المتاحة", preferences, subscription: { familySize: Number(family) } });
    if (!parsed.success) { setError("عدد أفراد الأسرة من ١ إلى ٣٠، والتفضيلات حتى ١٥٠٠ حرف"); return; }
    const controller = new AbortController(); abort.current = controller; setBusy(true); setError(""); setStatus(""); setResult(null);
    try {
      const { data } = await supabase.auth.getSession(); if (!data.session) throw new Error("سجّل دخولك لاقتراح صندوق");
      const response = await fetch("/api/shopping-list", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session.access_token}` }, body: JSON.stringify(parsed.data), signal: controller.signal });
      if (!response.ok) { const failure = await response.json(); throw new Error(failure.error || "تعذر اقتراح الصندوق"); }
      const reader = response.body?.getReader(); if (!reader) throw new Error("تعذر استقبال الاقتراح");
      const decoder = new TextDecoder(); let buffer = ""; let complete = false;
      const consume = (line: string) => { if (!line.trim()) return; const event = JSON.parse(line); if (event.type === "error") throw new Error(event.error); if (event.type === "partial") setStatus("جاري اختيار منتجات الأسرة…"); if (event.type === "box-complete") { const selected = boxKinds.find(k => k === event.result.boxKind); if (!selected) throw new Error("تعذر تحديد الصندوق"); setKind(selected); setResult(event.result); complete = true; } };
      while (true) { const { done, value } = await reader.read(); buffer += decoder.decode(value, { stream: !done }); const lines = buffer.split("\n"); buffer = lines.pop() || ""; lines.forEach(consume); if (done) { consume(buffer); break; } }
      if (!complete) throw new Error("انقطع الاقتراح؛ حاول بطلب جديد"); setStatus("");
    } catch (err) { if (controller.signal.aborted) setStatus("تم إيقاف الاقتراح"); else setError(err instanceof Error ? err.message : "تعذر اقتراح الصندوق"); } finally { setBusy(false); abort.current = null; }
  }
  return <><BrandServiceHeader title={SISTER_BRANDS.sofra.name} subtitle="صناديق واشتراكات لمطبخك، وأكل بيتي مطهي لأسرتك — من عائلة بركة." image={mode === "boxes" ? image : homeImage} /><div className="container mx-auto max-w-5xl px-4 py-10 space-y-10">
    <div className="grid sm:grid-cols-2 gap-3" role="group" aria-label="خدمات طبخة"><Button variant={mode === "boxes" ? "default" : "outline"} aria-pressed={mode === "boxes"} onClick={() => setMode("boxes")} disabled={busy}>صناديق واشتراكات — مكونات للمطبخ</Button><Button variant={mode === "homemade" ? "default" : "outline"} aria-pressed={mode === "homemade"} onClick={() => setMode("homemade")} disabled={busy}>أكل بيتي — وجبات مطهية</Button></div>
    {mode === "boxes" ? <>
    <section><h2 className="text-2xl mb-5">اختر صندوقك الأسبوعي</h2><div className="grid sm:grid-cols-2 gap-3">{boxKinds.map((k,i) => <Button key={k} variant={kind === k ? "default" : "outline"} aria-pressed={kind === k} disabled={busy} onClick={() => { setKind(k); setResult(null); }} className="h-auto min-h-20 justify-start whitespace-normal text-right gap-4 rounded-lg"><Package className="shrink-0" /><span><span className="block text-base font-bold">{k}</span><span className="block text-sm font-normal mt-1">{["فاكهة للأسرة", "خضار للمطبخ", "اختيارات للفطار", "مكونات للطبخ المنزلي"][i]}</span></span></Button>)}</div></section>
    <form onSubmit={suggest} className="space-y-4 border-y border-border py-7"><h2 className="text-2xl">صندوق مناسب لأسرتك</h2><div className="grid sm:grid-cols-[1fr_3fr] gap-4"><div className="space-y-2"><Label htmlFor="box-family">عدد أفراد الأسرة</Label><Input id="box-family" type="number" min={1} max={30} step={1} required value={family} disabled={busy} onChange={e => { setFamily(e.target.value); setResult(null); }} /></div><div className="space-y-2"><Label htmlFor="box-preferences">التفضيلات الغذائية والحساسيات</Label><Textarea id="box-preferences" maxLength={1500} value={preferences} disabled={busy} onChange={e => { setPreferences(e.target.value); setResult(null); }} placeholder="مثلاً: نباتي، بدون مكسرات، إفطار لأربع أشخاص" /></div></div><div className="flex flex-wrap gap-3">{user ? <Button type="submit" disabled={busy}><Sparkles />اقترح صندوقًا لأسرتي</Button> : <Button asChild disabled={loading}><Link to="/auth">تسجيل الدخول لاقتراح صندوق</Link></Button>}{busy && <Button type="button" variant="outline" onClick={() => abort.current?.abort()}><Square />إيقاف</Button>}</div>{busy && <p role="status" className="flex gap-2 items-center"><Loader2 className="animate-spin motion-reduce:animate-none h-4 w-4" />{status || "جاري مراجعة المنتجات المتاحة…"}</p>}{error && <p role="alert" className="text-destructive break-words">{error}</p>}{!busy && status && <p role="status">{status}</p>}</form>
    {result && <section className="space-y-4"><h2 className="text-2xl">{result.boxKind} — الاقتراح</h2><p className="text-muted-foreground">{result.notes}</p>{result.items.map(item => <div key={item.id} className="flex flex-wrap gap-2 justify-between border-b border-border py-3"><Link to="/product/$handle" params={{ handle: item.handle }} className="text-primary">{item.name}</Link><span>{item.quantity} عبوة × {item.price.toFixed(2)} ج.م</span></div>)}<p className="font-bold">سعر المنتجات وقت الاقتراح: {result.total.toFixed(2)} ج.م</p><p className="text-sm text-muted-foreground">لا يشمل الشحن والضرائب. راجع المكونات على العبوة؛ لا يضمن الاقتراح سلامة الغذاء للحساسيات.</p></section>}
    <ServiceOrderForm key={`${kind}-${result ? "suggested" : "manual"}`} service="boxes" boxKind={kind} familySize={Number(family) || 4} preferences={preferences} suggestedItems={result?.items.map(item => ({ name: item.name.slice(0,120), quantity: item.quantity, unit: "عبوة" }))} />
    </> : <section className="space-y-6"><h2 className="text-3xl">أكل بيتي من طبخة</h2><p className="leading-8 text-muted-foreground">وجبات منزلية مطهية حسب الطلب، وليست صناديق مكونات. حدد الوجبات والكميات والتفضيلات والموعد المطلوب؛ المنيو المتاح وحجم الحصة والسعر والحفظ والتسخين تُؤكد مع الفريق قبل الاتفاق.</p><ServiceOrderForm service="homemade" /></section>}
    <p className="text-sm text-muted-foreground border-t border-border pt-6">الصناديق ليست وجبات مطهية إلا عند التصريح بذلك. اطلب بيان المكونات ومسببات الحساسية والحفظ والصلاحية قبل تأكيد أي وجبة أو منتج؛ اقتراحات الذكاء الاصطناعي ليست ضمانًا للخلو من مسببات الحساسية.</p>
  </div></>;
}
