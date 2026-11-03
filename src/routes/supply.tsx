import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Building2, FileCheck2, HandshakeIcon, Percent, Plus, Trash2, Send, CheckCircle2 } from "lucide-react";
import { supplyRequestSchema, supplyUnits } from "@/lib/supply-request";
import { submitSupplyRequest } from "@/lib/supply-request.functions";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/supply")({
  head: () => ({
    meta: [
      { title: "خدمة التوريد بالجملة | بركة" },
      {
        name: "description",
        content: "واحد من ثلاثة خطوط أعمال: توريد مواد غذائية للمطاعم، الفنادق، ومتاجر التجزئة بأسعار جملة.",
      },
      { property: "og:title", content: "خدمة التوريد بالجملة | بركة" },
      {
        property: "og:description",
        content: "اطلب عرض سعر للتوريد الجملة للمطاعم والفنادق والمتاجر.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SupplyPage,
});

function SupplyPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [items, setItems] = useState([{ name: "", quantity: "", unit: "كيلو" }]);
  const submitRequest = useServerFn(submitSupplyRequest);
  const updateItem = (index: number, field: string, value: string) => {
    setItems(current => current.map((item, i) => i === index ? { ...item, [field]: value } : item));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const parsed = supplyRequestSchema.safeParse({
      company: String(fd.get("company") || ""),
      contact_name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      city: String(fd.get("city") || ""),
      details: String(fd.get("details") || ""),
      items: items.map(item => ({ ...item, quantity: Number(item.quantity) })),
    });
    setFormError("");
    setSubmitted(false);
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "راجع البيانات المطلوبة");
      return;
    }
    setSubmitting(true);
    try {
      const result = await submitRequest({ data: parsed.data });
      if (!result.ok) { setFormError(result.message); return; }
      toast.success(result.message);
      setSubmitted(true);
      form.reset();
      setItems([{ name: "", quantity: "", unit: "كيلو" }]);
    } catch {
      setFormError("تعذر إرسال الطلب. بياناتك ما زالت موجودة، حاول مرة أخرى.");
    } finally { setSubmitting(false); }
  };

  return (
    <>
      <section className="bg-secondary/50">
        <div className="container mx-auto px-4 py-16 text-right">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">خدمة التوريد بالجملة</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            التوريد أحد ثلاثة خطوط أعمال بركة (عربية متنقلة · أونلاين · توريد). شريكك الموثوق
            في توريد المواد الغذائية للمطاعم، الفنادق، الكافيهات، السوبر ماركت، والمؤسسات.
            أسعار خاصة، توصيل منتظم، وعقود مرنة.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 grid md:grid-cols-4 gap-4">
        {[
          { icon: Percent, title: "أسعار جملة", desc: "خصومات على الكميات الكبيرة" },
          { icon: HandshakeIcon, title: "عقود مرنة", desc: "اتفاقيات شهرية أو سنوية" },
          { icon: FileCheck2, title: "فواتير ضريبية", desc: "كل المستندات الرسمية" },
          { icon: Building2, title: "حساب مخصص", desc: "مدير حساب لكل عميل" },
        ].map((f) => (
          <Card key={f.title} className="p-5 text-right border-border/60">
            <f.icon className="h-7 w-7 text-primary mb-3" />
            <h3 className="font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </Card>
        ))}
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-2 text-right">اطلب عرض سعر</h2>
          <p className="text-muted-foreground mb-6 text-right">
            طلب توريد للمطاعم والمتاجر
          </p>
          {submitted && <p role="status" className="mb-6 flex items-center gap-2 text-primary"><CheckCircle2 className="h-5 w-5" />تم استلام طلب التوريد بنجاح.</p>}
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4 text-right">
            <fieldset disabled={submitting} className="contents">
            <div className="space-y-2">
              <Label htmlFor="company">اسم المنشأة</Label>
              <Input id="company" name="company" maxLength={150} required placeholder="مطعم / فندق / متجر" autoComplete="organization" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">اسم المسؤول</Label>
              <Input id="name" name="name" maxLength={100} required placeholder="اسمك الكامل" autoComplete="name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">رقم الموبايل</Label>
              <Input id="phone" name="phone" type="tel" maxLength={25} required placeholder="+20..." autoComplete="tel" dir="ltr" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input id="email" name="email" type="email" maxLength={255} required placeholder="example@email.com" autoComplete="email" dir="ltr" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="city">المدينة / المحافظة</Label>
              <Input id="city" name="city" maxLength={150} required placeholder="القاهرة، الإسكندرية..." />
            </div>
            <div className="space-y-4 md:col-span-2 border-y border-border py-6">
              <h3 className="font-semibold">المنتجات والكميات المطلوبة</h3>
              {items.map((item, index) => (
                <div key={index} className="grid grid-cols-[1fr_1fr_auto] gap-3 items-end">
                  <div className="space-y-2 col-span-3 sm:col-span-1">
                    <Label htmlFor={`product-${index}`}>المنتج {index + 1}</Label>
                    <Input id={`product-${index}`} required maxLength={120} value={item.name} onChange={e => updateItem(index, "name", e.target.value)} placeholder="مثال: أرز مصري" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`quantity-${index}`}>الكمية {index + 1}</Label>
                    <Input id={`quantity-${index}`} type="number" min="0.001" max="1000000" step="any" required value={item.quantity} onChange={e => updateItem(index, "quantity", e.target.value)} />
                  </div>
                  <div className="flex items-end gap-2 col-span-2 sm:col-span-1">
                    <div className="space-y-2 min-w-24 flex-1">
                      <Label htmlFor={`unit-${index}`}>الوحدة {index + 1}</Label>
                      <Select value={item.unit} onValueChange={value => updateItem(index, "unit", value)} disabled={submitting} dir="rtl">
                        <SelectTrigger id={`unit-${index}`}><SelectValue /></SelectTrigger>
                        <SelectContent>{supplyUnits.map(unit => <SelectItem key={unit} value={unit}>{unit}</SelectItem>)}</SelectContent>
                      </Select>
                    </div>
                    <Button type="button" variant="ghost" size="icon" title="حذف المنتج" aria-label={`حذف المنتج ${index + 1}`} disabled={items.length === 1} onClick={() => setItems(current => current.filter((_, i) => i !== index))}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </div>
              ))}
              <Button type="button" variant="outline" disabled={items.length >= 30} onClick={() => setItems(current => [...current, { name: "", quantity: "", unit: "كيلو" }])}><Plus className="h-4 w-4" />إضافة منتج</Button>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="details">ملاحظات إضافية (اختياري)</Label>
              <Textarea
                id="details"
                name="details"
                maxLength={2000}
                rows={5}
                placeholder="العنوان التفصيلي أو أي متطلبات خاصة بالتوريد"
              />
            </div>
            {formError && <p role="alert" className="md:col-span-2 text-destructive">{formError}</p>}
            <div className="md:col-span-2 flex justify-start">
              <Button type="submit" size="lg" disabled={submitting} className="min-w-40">
                <Send className="h-4 w-4" />
                {submitting ? "جاري الإرسال..." : "إرسال الطلب"}
              </Button>
            </div>
            </fieldset>
          </form>
        </div>
      </section>
    </>
  );
}
