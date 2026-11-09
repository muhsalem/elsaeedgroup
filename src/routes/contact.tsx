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

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا | بركة" },
      { name: "description", content: "تواصل مع فريق بركة لأي استفسار أو طلب توريد." },
      { property: "og:title", content: "تواصل معنا | بركة" },
      { property: "og:description", content: "نحن هنا للإجابة على استفساراتك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const fd = new FormData(form);
    setSubmitting(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      subject: String(fd.get("subject") || ""),
      message: String(fd.get("message") || ""),
    });
    setSubmitting(false);
    if (error) {
      toast.error("حصل خطأ، حاول مرة تانية", { description: error.message });
      return;
    }
    toast.success("تم إرسال رسالتك بنجاح");
    form.reset();
  };

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-right mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">تواصل معنا</h1>
        <p className="text-muted-foreground text-lg">
          نسعد بخدمتك، أرسل لنا استفسارك وهنرد عليك في أقرب وقت.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 mb-10">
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
      </div>

      <Card className="max-w-2xl mx-auto p-6 md:p-10">
        <form onSubmit={handleSubmit} className="space-y-4 text-right">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم</Label>
              <Input id="name" name="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input id="email" name="email" type="email" required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="subject">الموضوع</Label>
            <Input id="subject" name="subject" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">الرسالة</Label>
            <Textarea id="message" name="message" rows={5} required />
          </div>
          <Button type="submit" size="lg" disabled={submitting}>
            {submitting ? "جاري الإرسال..." : "إرسال"}
          </Button>
        </form>
      </Card>
    </section>
  );
}
