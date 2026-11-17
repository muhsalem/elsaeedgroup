import { ShieldCheck, Truck, RotateCcw, Headphones } from "lucide-react";

const badges = [
  { icon: Truck, title: "توصيل حسب المنطقة", desc: "التكلفة والموعد عند تأكيد الطلب" },
  { icon: ShieldCheck, title: "إتمام شراء عبر المتجر", desc: "وسائل الدفع المتاحة تظهر عند الإتمام" },
  { icon: RotateCcw, title: "سياسة للمرتجعات", desc: "بحسب حالة المنتج ونوعه" },
  { icon: Headphones, title: "تواصل مع الفريق", desc: "استفسارات وطلبات عبر نموذج التواصل" },
];

export function TrustBadges() {
  return (
    <section className="border-y border-border bg-secondary/30">
      <div className="container mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {badges.map((b) => (
          <div key={b.title} className="flex items-center gap-3 text-right">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <b.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-sm">{b.title}</p>
              <p className="text-xs text-muted-foreground">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
