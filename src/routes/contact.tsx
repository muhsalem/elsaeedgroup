import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { SITE } from "@/lib/site-config";
import { formatCommercialInquiry, getInquiryTopic, inquiryTopics } from "@/lib/commercial-inquiry";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { topic?: keyof typeof inquiryTopics } => { const topic = getInquiryTopic(search.topic); return topic ? { topic } : {}; },
  head: () => ({
    meta: [
      { title: "تواصل معنا | السعيد" },
      { name: "description", content: "تواصل مع فريق السعيد لأي استفسار أو طلب توريد." },
      { property: "og:title", content: "تواصل معنا | السعيد" },
      { property: "og:description", content: "نحن هنا للإجابة على استفساراتك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const { topic } = Route.useSearch();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const fd = new FormData(form);
    setSubmitting(true);
    try {
    const { error } = await supabase.from("contact_messages").insert({
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      subject: topic ? inquiryTopics[topic] : String(fd.get("subject") || ""),
      message: topic ? formatCommercialInquiry(topic, { brand: String(fd.get("brand") || ""), city: String(fd.get("city") || ""), company: String(fd.get("company") || ""), phone: String(fd.get("phone") || ""), budget: String(fd.get("budget") || ""), message: String(fd.get("message") || "") }) : String(fd.get("message") || ""),
    });
    setSubmitting(false);
    if (error) {
      toast.error("حصل خطأ، حاول مرة تانية", { description: error.message });
      return;
    }
    toast.success("تم إرسال رسالتك بنجاح");
    form.reset();
    } catch { toast.error("تعذر إرسال الرسالة؛ بياناتك ما زالت موجودة، حاول مرة أخرى."); } finally { setSubmitting(false); }
  };

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-right mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">{topic ? inquiryTopics[topic] : "تواصل معنا"}</h1>
        <p className="text-muted-foreground text-lg">
          نسعد بخدمتك، أرسل لنا استفسارك وهنرد عليك في أقرب وقت.
        </p>
      </div>

      {SITE.contactVerified && <div className="grid md:grid-cols-3 gap-5 mb-10">
        {[
          { icon: Mail, label: "البريد", value: SITE.email },
          { icon: Phone, label: "الهاتف", value: SITE.phoneDisplay },
          { icon: MapPin, label: "العنوان", value: SITE.address },
        ].map((c) => (
          <Card key={c.label} className="p-5 flex items-center gap-4 text-right">
            <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <c.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{c.label}</p>
              <p className="font-semibold">{c.value}</p>
            </div>
          </Card>
        ))}
      </div>}

      <Card className="max-w-2xl mx-auto p-6 md:p-10">
        <form onSubmit={handleSubmit} className="space-y-4 text-right">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم</Label>
              <Input id="name" name="name" maxLength={100} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input id="email" name="email" type="email" maxLength={255} required />
            </div>
          </div>
          {topic && <><p className="text-sm text-muted-foreground">طلب مبدئي للمناقشة؛ لا يمثل منح وكالة أو امتياز ولا يستلزم دفع رسوم.</p><div className="grid sm:grid-cols-2 gap-4">{[{ key: "brand", label: "العلامة أو المنتجات المطلوبة" }, { key: "city", label: "المدينة ونطاق العمل" }, { key: "company", label: "اسم المنشأة أو المستثمر" }, { key: "phone", label: "رقم التواصل" }, { key: "budget", label: topic === "franchise" ? "الاستثمار المقترح (اختياري)" : "حجم التوزيع المقترح (اختياري)" }].map(f => <div key={f.key} className="space-y-2"><Label htmlFor={f.key}>{f.label}</Label><Input id={f.key} name={f.key} type={f.key === "phone" ? "tel" : "text"} required={f.key !== "budget"} maxLength={150} /></div>)}</div></>}
          <div className="space-y-2">
            <Label htmlFor="subject">الموضوع</Label>
            <Input key={topic || "general"} id="subject" name="subject" defaultValue={topic ? inquiryTopics[topic] : ""} readOnly={Boolean(topic)} maxLength={200} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">الرسالة</Label>
            <Textarea id="message" name="message" rows={5} maxLength={3000} required />
          </div>
          <Button type="submit" size="lg" disabled={submitting}>
            {submitting ? "جاري الإرسال..." : "إرسال"}
          </Button>
        </form>
      </Card>
    </section>
  );
}
