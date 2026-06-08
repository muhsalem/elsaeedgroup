import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Building2, FileCheck2, HandshakeIcon, Percent } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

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
    ],
  }),
  component: SupplyPage,
});

function SupplyPage() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const fd = new FormData(form);
    setSubmitting(true);
    const { error } = await supabase.from("supply_requests").insert({
      company: String(fd.get("company") || ""),
      contact_name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      city: String(fd.get("city") || ""),
      details: String(fd.get("details") || ""),
    });
    setSubmitting(false);
    if (error) {
      toast.error("حصل خطأ، حاول مرة تانية", { description: error.message });
      return;
    }
    toast.success("تم استلام طلبك", {
      description: "هيتواصل معاك فريقنا خلال 24 ساعة.",
    });
    form.reset();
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
        <Card className="max-w-3xl mx-auto p-6 md:p-10">
          <h2 className="text-2xl font-bold mb-2 text-right">اطلب عرض سعر</h2>
          <p className="text-muted-foreground mb-6 text-right">
            املأ البيانات وفريقنا هيتواصل معاك خلال 24 ساعة.
          </p>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4 text-right">
            <div className="space-y-2">
              <Label htmlFor="company">اسم المنشأة</Label>
              <Input id="company" name="company" required placeholder="مطعم / فندق / متجر" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">اسم المسؤول</Label>
              <Input id="name" name="name" required placeholder="اسمك الكامل" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">رقم الموبايل</Label>
              <Input id="phone" name="phone" type="tel" required placeholder="+20..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input id="email" name="email" type="email" required placeholder="example@email.com" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="city">المدينة / المحافظة</Label>
              <Input id="city" name="city" required placeholder="القاهرة، الإسكندرية..." />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="details">تفاصيل الطلب</Label>
              <Textarea
                id="details"
                name="details"
                required
                rows={5}
                placeholder="اذكر المنتجات المطلوبة، الكميات التقريبية، ومدة التوريد المطلوبة."
              />
            </div>
            <div className="md:col-span-2 flex justify-start">
              <Button type="submit" size="lg" disabled={submitting} className="min-w-40">
                {submitting ? "جاري الإرسال..." : "إرسال الطلب"}
              </Button>
            </div>
          </form>
        </Card>
      </section>
    </>
  );
}
