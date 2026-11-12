import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { authReturnPath } from "@/lib/auth-return";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { returnTo?: ReturnType<typeof authReturnPath> } => ({ returnTo: authReturnPath(search.returnTo) }),
  component: AuthPage,
  head: () => ({
    meta: [
      { title: "تسجيل الدخول | بركة" },
      { name: "description", content: "سجّل دخولك أو أنشئ حساباً في بركة لتتبع طلباتك وحفظ عنوانك." },
      { property: "og:title", content: "تسجيل الدخول | بركة" },
      { property: "og:description", content: "حسابك في بركة للمواد الغذائية." },
      { name: "robots", content: "noindex" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function AuthPage() {
  const { returnTo } = Route.useSearch();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "up") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin, data: { full_name: name } },
        });
        if (error) throw error;
        toast.success("تم إنشاء الحساب — راجع بريدك لتأكيده");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate({ to: returnTo ?? "/account" });
      }
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (r.error) toast.error("تعذر الدخول بجوجل");
    else if (!r.redirected) navigate({ to: returnTo ?? "/account" });
  };

  return (
    <section className="container mx-auto px-4 py-16 max-w-md">
      <Card className="p-6 space-y-5 text-right">
        <h1 className="text-2xl font-bold">{mode === "in" ? "تسجيل الدخول" : "إنشاء حساب"}</h1>
        <Button variant="outline" className="w-full" onClick={google}>
          المتابعة بحساب Google
        </Button>
        <div className="text-center text-xs text-muted-foreground">أو بالبريد الإلكتروني</div>
        <form onSubmit={submit} className="space-y-3">
          {mode === "up" && (
            <div className="space-y-1">
              <Label htmlFor="name">الاسم</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
          )}
          <div className="space-y-1">
            <Label htmlFor="email">البريد الإلكتروني</Label>
            <Input id="email" type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-1">
            <Label htmlFor="pw">كلمة المرور</Label>
            <Input id="pw" type="password" dir="ltr" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <Button type="submit" className="w-full" disabled={busy}>
            {mode === "in" ? "دخول" : "إنشاء الحساب"}
          </Button>
        </form>
        <Button
          type="button"
          variant="ghost"
          className="text-sm text-primary w-full"
          onClick={() => setMode(mode === "in" ? "up" : "in")}
        >
          {mode === "in" ? "ليس لديك حساب؟ أنشئ حساباً" : "لديك حساب؟ سجّل الدخول"}
        </Button>
      </Card>
    </section>
  );
}
