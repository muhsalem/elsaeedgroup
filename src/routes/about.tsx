import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Target, Eye, Heart } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن | بركة" },
      {
        name: "description",
        content: "بركة علامة مصرية متكاملة: عربية طعام متنقلة، متجر أونلاين، وتوريد شركات.",
      },
      { property: "og:title", content: "من نحن | بركة" },
      { property: "og:description", content: "تعرف على رحلتنا وقيمنا وخطوط أعمالنا الثلاثة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const lines = [
  {
    icon: "🚚",
    title: "عربية طعام متنقلة",
    desc: "نقدم طاسات جبنة ساخنة ومنتجات شهية مباشرة من عربيتنا المتنقلة في الفعاليات، الأحياء، والمناسبات الخاصة.",
  },
  {
    icon: "🛒",
    title: "متجر أونلاين",
    desc: "نوفر تجربة تسوق سهلة للأسر من بقالة جافة، زيوت، بهارات، تمور ومكسرات — مع توصيل سريع لكل المحافظات.",
  },
  {
    icon: "🏢",
    title: "توريد الشركات",
    desc: "عقود جملة مرنة للمطاعم، الفنادق، الكافيهات، والسوبر ماركت مع فواتير ضريبية ومدير حساب لكل عميل.",
  },
];

function AboutPage() {
  return (
    <section className="container mx-auto px-4 py-16 text-right">
      <div className="max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">عن بركة</h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
          بدأت بركة برؤية بسيطة: نوصل أجود المواد الغذائية لكل بيت ومشروع في مصر، بأسعار عادلة
          وجودة لا تتنازل. على مدار سنوات بنينا شبكة موردين موثوقة من المزارع المحلية وأفضل
          المصانع، وخدمنا مئات المطاعم والفنادق ومتاجر التجزئة.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          اليوم بنوفر ثلاث تجارب تحت سقف واحد من الثقة والاحتراف: عربية طعام متنقلة تقدم طاسات الجبنة
          الساخنة، متجر بقالة أونلاين للأسر، وخدمة توريد جملة للمنشآت.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 mt-12">
        {lines.map((l) => (
          <Card key={l.title} className="p-6">
            <div className="text-4xl mb-3">{l.icon}</div>
            <h3 className="font-semibold text-lg mb-2">{l.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{l.desc}</p>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-5 mt-8">
        {[
          { icon: Target, title: "رسالتنا", desc: "نوفر غذاء عالي الجودة بأسعار في متناول الجميع." },
          { icon: Eye, title: "رؤيتنا", desc: "نكون الشريك الأول للمطابخ المنزلية والتجارية." },
          { icon: Heart, title: "قيمنا", desc: "الجودة، الأمانة، والالتزام بمواعيد التسليم." },
        ].map((v) => (
          <Card key={v.title} className="p-6">
            <v.icon className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
            <p className="text-muted-foreground">{v.desc}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
