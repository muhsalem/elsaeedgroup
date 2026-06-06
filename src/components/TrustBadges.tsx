import { ShieldCheck, Truck, RotateCcw, Headphones } from "lucide-react";

const badges = [
  { icon: Truck, title: "شحن سريع", desc: "1-3 أيام عمل لكل المحافظات" },
  { icon: ShieldCheck, title: "دفع آمن", desc: "بطاقة، محفظة، أو عند الاستلام" },
  { icon: RotateCcw, title: "استرجاع سهل", desc: "خلال 48 ساعة من الاستلام" },
  { icon: Headphones, title: "دعم على واتساب", desc: "من 9 صباحاً حتى 9 مساءً" },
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
