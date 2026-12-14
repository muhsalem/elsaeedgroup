import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Target, Eye, Heart, ShoppingBasket, Building2, Package } from "lucide-react";
import { SISTER_BRANDS, SITE } from "@/lib/site-config";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن | السعيد" },
      {
        name: "description",
        content: "السعيد للأغذية: بقالة السعيد أونلاين للأسر، والسعيد للتوريد للمنشآت، وصناديق طبخة.",
      },
      { property: "og:title", content: "من نحن | السعيد" },
      { property: "og:description", content: "تعرّف على السعيد للأغذية وخطوط أعمالها." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const lines = [
  {
    icon: ShoppingBasket,
    title: SISTER_BRANDS.baqala.name,
    desc: "متجر بقالة أونلاين للأسر: زيوت، أرز وحبوب، بقوليات، بهارات، تمور ومكسرات، مع أدوات تساعدك تخطط مشترياتك.",
  },
  {
    icon: Building2,
    title: SISTER_BRANDS.supply.name,
    desc: "توريد المواد الغذائية للمطاعم والفنادق والكافيهات والمطابخ السحابية والشركات، بطلب عرض سعر حسب المنتجات والكميات والمواعيد.",
  },
  {
    icon: Package,
    title: SISTER_BRANDS.sofra.name,
    desc: "صناديق واشتراكات للأسرة، وأكل بيتي مطهي حسب الطلب.",
  },
];

function AboutPage() {
  return (
    <section className="container mx-auto px-4 py-16 text-right">
      <div className="max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">عن {SITE.name}</h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
          {SITE.legalName} شركة مصرية للمواد الغذائية، هدفها أن يكون خزين البيت ومطبخ المشروع مرتّبًا
          ومضبوطًا: منتجات واضحة، وأسعار عادلة، وطلب سهل.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          نعمل اليوم من خلال ثلاثة خطوط تحت اسم واحد: بقالة أونلاين للأسر، وتوريد للمنشآت، وصناديق اشتراك.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 mt-12">
        {lines.map((l) => (
          <Card key={l.title} className="p-6">
            <l.icon className="h-8 w-8 text-primary mb-3" aria-hidden="true" />
            <h3 className="font-semibold text-lg mb-2">{l.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{l.desc}</p>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-5 mt-8">
        {[
          { icon: Target, title: "رسالتنا", desc: "نوفّر احتياجات المطبخ المنزلي والتجاري بوضوح وسعر عادل." },
          { icon: Eye, title: "رؤيتنا", desc: "أن نكون الشريك الذي يعتمد عليه كل مطبخ في التخطيط والتموين." },
          { icon: Heart, title: "قيمنا", desc: "الوضوح، الالتزام، الإنصاف في السعر، والصدق في الوعد." },
        ].map((v) => (
          <Card key={v.title} className="p-6">
            <v.icon className="h-8 w-8 text-primary mb-3" aria-hidden="true" />
            <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
            <p className="text-muted-foreground">{v.desc}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
