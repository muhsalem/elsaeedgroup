import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Plus, Trash2, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { boxKinds, deliveryWindows, serviceRequestSchema, type ServiceRequest } from "@/lib/service-request";
import { supplyUnits } from "@/lib/supply-request";
import { submitServiceRequest } from "@/lib/service-request.functions";
import { SISTER_BRANDS } from "@/lib/site-config";

export function ServiceOrderForm({ service, boxKind = boxKinds[0], familySize = 4, preferences = "", suggestedItems }: { service: ServiceRequest["service"]; boxKind?: ServiceRequest["boxKind"]; familySize?: number; preferences?: string; suggestedItems?: ServiceRequest["items"] }) {
  const [items, setItems] = useState(suggestedItems?.map(item => ({ ...item, quantity: String(item.quantity) })) ?? [{ name: "", quantity: "", unit: "كيلو" }]);
  const [frequency, setFrequency] = useState(service === "homemade" ? "مرة واحدة" : "أسبوعي");
  const [window, setWindow] = useState<string>(deliveryWindows[0]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const submit = useServerFn(submitServiceRequest);
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (busy) return;
    const fd = new FormData(e.currentTarget);
    const parsed = serviceRequestSchema.safeParse({ service, company: fd.get("company") || `${service === "boxes" ? SISTER_BRANDS.sofra.name : SISTER_BRANDS.homemade.name} — ${fd.get("contact_name")}`, contact_name: fd.get("contact_name"), phone: fd.get("phone"), email: fd.get("email"), city: fd.get("city"), address: fd.get("address"), details: fd.get("details") || "", familySize: Number(fd.get("familySize") || familySize), preferences: fd.get("preferences") || preferences, boxKind, frequency, deliveryDate: fd.get("deliveryDate"), deliveryWindow: window, items: service === "boxes" && !suggestedItems ? [{ name: boxKind, quantity: 1, unit: "عبوة" }] : items.map(item => ({ ...item, quantity: Number(item.quantity) })) });
    setError(""); setSuccess(""); if (!parsed.success) { setError(parsed.error.issues[0]?.message || "راجع البيانات"); return; }
    setBusy(true);
    try { const result = await submit({ data: parsed.data }); if (result.ok) setSuccess(result.message); else setError(result.message); }
    catch { setError("تعذر إرسال الطلب؛ بياناتك ما زالت موجودة."); } finally { setBusy(false); }
  }
  if (success) return <div role="status" className="border-y border-border py-8 space-y-4"><CheckCircle2 className="text-primary h-8 w-8" /><p>{success}</p><Button variant="outline" onClick={() => setSuccess("")}>طلب جديد</Button></div>;
  return <form onSubmit={send} className="space-y-6">
    <h2 className="text-2xl">{service === "supply" ? "طلب عرض سعر للتوريد" : service === "boxes" ? `طلب اشتراك — ${boxKind}` : "طبخة — طلب أكل بيتي مطهي"}</h2>
    <p className="text-sm text-muted-foreground">طلب مبدئي؛ تأكيد التوافر والسعر ومصاريف التوصيل والموعد قبل الاتفاق والدفع.</p>
    <fieldset disabled={busy} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {service === "supply" && <div className="sm:col-span-2 space-y-2"><Label htmlFor="company">اسم المطعم / الشركة / المؤسسة / المطبخ السحابي</Label><Input id="company" name="company" required maxLength={150} /></div>}
        {[{ key: "contact_name", label: service === "supply" ? "اسم المسؤول" : "الاسم", type: "text", max: 100 }, { key: "phone", label: "رقم الموبايل", type: "tel", max: 25 }, { key: "email", label: "البريد الإلكتروني", type: "email", max: 255 }, { key: "city", label: "المدينة / المحافظة", type: "text", max: 150 }, { key: "address", label: "عنوان التوصيل", type: "text", max: 500 }].map(f => <div className="space-y-2" key={f.key}><Label htmlFor={f.key}>{f.label}</Label><Input id={f.key} name={f.key} type={f.type} maxLength={f.max} required /></div>)}
        {service !== "supply" && <><div className="space-y-2"><Label htmlFor="familySize">عدد أفراد الأسرة</Label><Input id="familySize" name="familySize" type="number" min={1} max={30} step={1} defaultValue={familySize} required /></div><div className="sm:col-span-2 space-y-2"><Label htmlFor="preferences">التفضيلات الغذائية والحساسيات</Label><Textarea id="preferences" name="preferences" defaultValue={preferences} maxLength={1500} /></div></>}
      </div>
      {(service !== "boxes" || suggestedItems) && <div className="space-y-4 border-y border-border py-5"><h3>{service === "homemade" ? "الوجبات والكميات المطلوبة" : "المنتجات والكميات"}</h3>{items.map((item, i) => <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-end"><div className="col-span-3 sm:col-span-1 space-y-2"><Label htmlFor={`service-item-${i}`}>{service === "homemade" ? "الوجبة" : "المنتج"} {i+1}</Label><Input id={`service-item-${i}`} value={item.name} required maxLength={120} onChange={e => setItems(current => current.map((v, j) => j === i ? { ...v, name: e.target.value } : v))} /></div><div className="space-y-2"><Label htmlFor={`service-quantity-${i}`}>الكمية {i+1}</Label><Input id={`service-quantity-${i}`} type="number" min="0.001" max="1000000" step="any" required value={item.quantity} onChange={e => setItems(current => current.map((v,j) => j === i ? { ...v, quantity: e.target.value } : v))} /></div><div className="flex gap-1 items-end"><div className="min-w-20 space-y-2"><Label>الوحدة {i+1}</Label><Select value={item.unit} onValueChange={unit => setItems(current => current.map((v,j) => j === i ? { ...v, unit } : v))} dir="rtl"><SelectTrigger aria-label={`الوحدة ${i+1}`}><SelectValue /></SelectTrigger><SelectContent>{supplyUnits.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}</SelectContent></Select></div><Button type="button" variant="ghost" size="icon" title="حذف الصنف" aria-label={`حذف الصنف ${i+1}`} disabled={items.length === 1} onClick={() => setItems(current => current.filter((_,j) => j !== i))}><Trash2 /></Button></div></div>)}<Button type="button" variant="outline" disabled={items.length >= 30} onClick={() => setItems(current => [...current, { name: "", quantity: "", unit: "كيلو" }])}><Plus />إضافة {service === "homemade" ? "وجبة" : "منتج"}</Button></div>}
      <div className="grid sm:grid-cols-3 gap-4"><div className="space-y-2"><Label>التكرار</Label><Select value={frequency} onValueChange={setFrequency} dir="rtl"><SelectTrigger aria-label="التكرار"><SelectValue /></SelectTrigger><SelectContent>{(service === "boxes" ? ["أسبوعي", "شهري"] : ["مرة واحدة", "أسبوعي", "شهري"]).map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent></Select></div><div className="space-y-2"><Label htmlFor="deliveryDate">{service === "supply" ? "أول موعد توريد مطلوب" : "أول موعد توصيل مطلوب"}</Label><Input id="deliveryDate" name="deliveryDate" type="date" required /></div><div className="space-y-2"><Label>الفترة المطلوبة</Label><Select value={window} onValueChange={setWindow} dir="rtl"><SelectTrigger aria-label="الفترة المطلوبة"><SelectValue /></SelectTrigger><SelectContent>{deliveryWindows.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent></Select></div></div>
      <div className="space-y-2"><Label htmlFor="details">ملاحظات ومواعيد إضافية (اختياري)</Label><Textarea id="details" name="details" maxLength={2000} placeholder="الأيام المتكررة أو متطلبات التجهيز والتوصيل" /></div>
      {error && <p role="alert" className="text-destructive">{error}</p>}
      <Button type="submit" size="lg"><Send />{busy ? "جاري الإرسال…" : service === "supply" ? "إرسال طلب عرض سعر" : "إرسال الطلب المبدئي"}</Button>
    </fieldset>
  </form>;
}
