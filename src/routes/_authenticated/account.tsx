import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/_authenticated/account")({
  component: AccountPage,
  head: () => ({ meta: [{ title: "حسابي | السعيد" }, { name: "description", content: "بيانات حسابك وعنوانك في السعيد." }, { property: "og:title", content: "حسابي | السعيد" }, { property: "og:description", content: "بيانات حسابك وعنوانك في السعيد." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
});

function AccountPage() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ full_name: "", phone: "", governorate: "", address: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle().then(({ data }) => {
      if (data)
        setForm({
          full_name: data.full_name ?? "",
          phone: data.phone ?? "",
          governorate: data.governorate ?? "",
          address: data.address ?? "",
        });
    });
  }, [user]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from("profiles").upsert({ id: user.id, ...form, updated_at: new Date().toISOString() });
    setSaving(false);
    if (error) toast.error("تعذر الحفظ");
    else toast.success("تم حفظ بياناتك");
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section className="container mx-auto px-4 py-12 max-w-2xl text-right space-y-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h1 className="text-3xl font-bold">حسابي</h1>
        <div className="flex gap-2">
          {isAdmin && (
            <Button asChild variant="secondary"><Link to="/admin">لوحة الإدارة</Link></Button>
          )}
          <Button variant="outline" onClick={signOut}>تسجيل الخروج</Button>
        </div>
      </div>
      <p className="text-muted-foreground">{user?.email}</p>
      <Card className="p-6">
        <form onSubmit={save} className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1"><Label>الاسم بالكامل</Label><Input value={form.full_name} onChange={set("full_name")} /></div>
          <div className="space-y-1"><Label>رقم الموبايل</Label><Input dir="ltr" value={form.phone} onChange={set("phone")} /></div>
          <div className="space-y-1"><Label>المحافظة</Label><Input value={form.governorate} onChange={set("governorate")} /></div>
          <div className="space-y-1 md:col-span-2"><Label>العنوان بالتفصيل</Label><Input value={form.address} onChange={set("address")} /></div>
          <Button type="submit" disabled={saving} className="md:col-span-2">حفظ البيانات</Button>
        </form>
      </Card>
      <p className="text-sm text-muted-foreground">سجل الطلبات يظهر في صفحة تأكيد الطلب ورسائل البريد الواردة من المتجر.</p>
    </section>
  );
}
