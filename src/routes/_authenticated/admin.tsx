import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminPage,
  head: () => ({ meta: [{ title: "لوحة الإدارة | السعيد" }, { name: "description", content: "متابعة طلبات الخدمات ورسائل العملاء في السعيد." }, { property: "og:title", content: "لوحة الإدارة | السعيد" }, { property: "og:description", content: "متابعة طلبات الخدمات ورسائل العملاء في السعيد." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
});

const STATUS: Record<string, string> = { new: "جديد", in_progress: "قيد المتابعة", done: "تم" };

function AdminPage() {
  const { isAdmin, loading } = useAuth();
  const qc = useQueryClient();

  const supply = useQuery({
    queryKey: ["admin-supply"],
    enabled: isAdmin,
    queryFn: async () => (await supabase.from("supply_requests").select("*").order("created_at", { ascending: false })).data ?? [],
  });
  const contact = useQuery({
    queryKey: ["admin-contact"],
    enabled: isAdmin,
    queryFn: async () => (await supabase.from("contact_messages").select("*").order("created_at", { ascending: false })).data ?? [],
  });

  const setStatus = async (table: "supply_requests" | "contact_messages", id: string, status: string) => {
    await supabase.from(table).update({ status }).eq("id", id);
    qc.invalidateQueries({ queryKey: [table === "supply_requests" ? "admin-supply" : "admin-contact"] });
  };

  if (loading) return null;
  if (!isAdmin)
    return (
      <section className="container mx-auto px-4 py-20 text-center space-y-3">
        <h1 className="text-2xl font-bold">غير مصرح</h1>
        <p className="text-muted-foreground">هذه الصفحة لمديري المتجر فقط.</p>
        <Button asChild><Link to="/">الرئيسية</Link></Button>
      </section>
    );

  const count = (rows: { status: string }[] | undefined) => rows?.filter((r) => r.status === "new").length ?? 0;

  const StatusButtons = ({ table, id, status }: { table: "supply_requests" | "contact_messages"; id: string; status: string }) => (
    <div className="flex gap-1 flex-wrap">
      {Object.entries(STATUS).map(([k, v]) => (
        <Button key={k} size="sm" variant={status === k ? "default" : "outline"} onClick={() => setStatus(table, id, k)}>{v}</Button>
      ))}
    </div>
  );

  return (
    <section className="container mx-auto px-4 py-12 text-right space-y-6">
      <h1 className="text-3xl font-bold">لوحة الإدارة</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4"><p className="text-sm text-muted-foreground">طلبات توريد</p><p className="text-2xl font-bold">{supply.data?.length ?? 0}</p></Card>
        <Card className="p-4"><p className="text-sm text-muted-foreground">توريد جديد</p><p className="text-2xl font-bold text-primary">{count(supply.data)}</p></Card>
        <Card className="p-4"><p className="text-sm text-muted-foreground">رسائل</p><p className="text-2xl font-bold">{contact.data?.length ?? 0}</p></Card>
        <Card className="p-4"><p className="text-sm text-muted-foreground">رسائل جديدة</p><p className="text-2xl font-bold text-primary">{count(contact.data)}</p></Card>
      </div>
      <Tabs defaultValue="supply" dir="rtl">
        <TabsList>
          <TabsTrigger value="supply">طلبات التوريد</TabsTrigger>
          <TabsTrigger value="contact">رسائل التواصل</TabsTrigger>
        </TabsList>
        <TabsContent value="supply" className="space-y-3 pt-4">
          {supply.data?.length === 0 && <p className="text-muted-foreground">لا توجد طلبات بعد.</p>}
          {supply.data?.map((r) => (
            <Card key={r.id} className="p-4 space-y-2">
              <div className="flex justify-between gap-2 flex-wrap">
                <p className="font-bold">{r.company} — {r.contact_name}</p>
                <Badge variant="secondary">{new Date(r.created_at).toLocaleDateString("ar-EG")}</Badge>
              </div>
              <p className="text-sm" dir="ltr">{r.phone} · {r.email} · {r.city}</p>
              <p className="text-sm text-muted-foreground whitespace-pre-line">{r.details}</p>
              <StatusButtons table="supply_requests" id={r.id} status={r.status} />
            </Card>
          ))}
        </TabsContent>
        <TabsContent value="contact" className="space-y-3 pt-4">
          {contact.data?.length === 0 && <p className="text-muted-foreground">لا توجد رسائل بعد.</p>}
          {contact.data?.map((r) => (
            <Card key={r.id} className="p-4 space-y-2">
              <div className="flex justify-between gap-2 flex-wrap">
                <p className="font-bold">{r.subject}</p>
                <Badge variant="secondary">{new Date(r.created_at).toLocaleDateString("ar-EG")}</Badge>
              </div>
              <p className="text-sm">{r.name} · <span dir="ltr">{r.email}</span></p>
              <p className="text-sm text-muted-foreground whitespace-pre-line">{r.message}</p>
              <StatusButtons table="contact_messages" id={r.id} status={r.status} />
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </section>
  );
}
