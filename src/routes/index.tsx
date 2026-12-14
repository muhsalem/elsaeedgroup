import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProductGrid } from "@/components/ProductGrid";
import heroImg from "@/assets/hero-grocery.jpg";
import { TrustBadges } from "@/components/TrustBadges";
import {
  ArrowLeft,
  Bean,
  CalendarDays,
  Droplet,
  Flame,
  ListChecks,
  Nut,
  Package,
  Wallet,
  Wheat,
} from "lucide-react";
import { SISTER_BRANDS, SITE } from "@/lib/site-config";
import weeklyBoxes from "@/assets/weekly-boxes.jpg";
import kitchenSupply from "@/assets/kitchen-supply.jpg";

const pageTitle = "السعيد للأغذية | بقالة أونلاين وتوريد للمنشآت";
const pageDescription =
  "بقالة السعيد أونلاين للأسر، والسعيد للتوريد للمطاعم والفنادق والشركات، وصناديق طبخة للأسرة.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:description", content: pageDescription },
    ],
  }),
  component: Home,
});

const categories = [
  { name: "زيوت وسمن", icon: Droplet },
  { name: "أرز وحبوب", icon: Wheat },
  { name: "بهارات وتوابل", icon: Flame },
  { name: "تمور ومكسرات", icon: Nut },
  { name: "بقوليات", icon: Bean },
  { name: "معلبات", icon: Package },
];

// خطوط الأعمال المُطلقة فقط؛ الخطوط التي لم تُطلق بعد لا تظهر هنا
const businessLines = [
  {
    ...SISTER_BRANDS.baqala,
    to: "/baqala" as const,
    img: heroImg,
    tag: "للأسر",
    desc: "تسوّق احتياجات مطبخك من البقالة والمواد الغذائية أونلاين.",
    cta: "تسوّق الآن",
  },
  {
    ...SISTER_BRANDS.supply,
    to: "/tamween" as const,
    img: kitchenSupply,
    tag: "للمنشآت",
    desc: "توريد للمطاعم والفنادق والمطابخ السحابية والشركات، بطلب عرض سعر بالمنتجات والكميات ومواعيد التوريد.",
    cta: "اطلب عرض سعر",
  },
  {
    ...SISTER_BRANDS.sofra,
    to: "/boxes" as const,
    img: weeklyBoxes,
    tag: "اشتراكات وأكل بيتي",
    desc: "صناديق للأسرة باشتراك أسبوعي أو شهري، وأكل بيتي مطهي حسب الطلب.",
    cta: "اختر اشتراكك",
  },
];

const planningTools = [
  { icon: ListChecks, title: "قائمة التسوق الذكية", desc: "اكتب احتياجاتك وميزانيتك إن أردت، ونرتّبها لك في قائمة مصنّفة بكميات مقترحة.", to: "/shopping-list" as const },
  { icon: CalendarDays, title: "خطة وجبات الأسبوع", desc: "خطة سبعة أيام من خزينك الحالي، وقائمة بما ينقصك من منتجات المتجر.", to: "/meal-plan" as const },
  { icon: Wallet, title: "صندوق يناسب أسرتك", desc: "حدد حجم أسرتك وتفضيلاتها، ونقترح صندوقًا من منتجات المتجر المتاحة.", to: "/boxes" as const },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-12 lg:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div className="text-right space-y-6">
            <span className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
              {SITE.legalName}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              خزين بيتك ومطبخ مشروعك،
              <br />
              <span className="text-primary">مرتّب ومضبوط.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              بقالة أونلاين للأسر، وتوريد للمطاعم والفنادق والشركات، وصناديق اشتراك — مع أدوات تساعدك
              تخطط مشترياتك قبل ما تطلب.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link to="/products">
                  تسوّق الآن
                  <ArrowLeft className="h-4 w-4 mr-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/supply">اطلب عرض سعر للتوريد</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl" />
            <img
              src={heroImg}
              alt="مواد غذائية"
              width={1600}
              height={1100}
              className="relative rounded-3xl shadow-xl object-cover w-full aspect-[4/3]"
            />
          </div>
        </div>
      </section>
      <TrustBadges />

      {/* Business lines */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-right mb-8">
          <h2 className="text-3xl font-bold">ثلاثة خطوط تحت اسم واحد</h2>
          <p className="text-muted-foreground mt-2">اختر ما يناسبك: للبيت، أو للمشروع، أو باشتراك</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {businessLines.map((b) => (
            <Link key={b.name} to={b.to}>
              <Card className="overflow-hidden text-right border-border/60 hover:border-primary/40 transition-colors h-full">
                <img src={b.img} alt={b.name} loading="lazy" className="w-full aspect-[16/9] object-cover" />
                <div className="p-6">
                  <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full">{b.tag}</span>
                  <h3 className="font-bold text-2xl mt-3 mb-2">{b.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{b.desc}</p>
                  <span className="inline-flex items-center gap-1 text-primary font-medium text-sm">
                    {b.cta} <ArrowLeft className="h-4 w-4" />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Planning tools */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-right mb-8">
          <h2 className="text-3xl font-bold">خطط قبل ما تطلب</h2>
          <p className="text-muted-foreground mt-2">أدوات مجانية تقترح من منتجات المتجر المتاحة فقط</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {planningTools.map((t) => (
            <Link key={t.title} to={t.to}>
              <Card className="p-5 text-right border-border/60 hover:border-primary/40 transition-colors h-full">
                <t.icon className="h-7 w-7 text-primary mb-3" aria-hidden="true" />
                <h3 className="font-semibold mb-1">{t.title}</h3>
                <p className="text-sm text-muted-foreground">{t.desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-right mb-8">
          <h2 className="text-3xl font-bold">تسوّق حسب الفئة</h2>
          <p className="text-muted-foreground mt-2">احتياجات مطبخك في مكان واحد</p>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((c) => (
            <Link
              key={c.name}
              to="/products"
              className="bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors rounded-2xl p-5 text-center group"
            >
              <c.icon className="h-8 w-8 mx-auto mb-2" aria-hidden="true" />
              <div className="text-sm font-medium">{c.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-8">
          <div className="text-right">
            <h2 className="text-3xl font-bold">أحدث المنتجات</h2>
            <p className="text-muted-foreground mt-2">من كتالوج بقالة السعيد</p>
          </div>
          <Button asChild variant="ghost">
            <Link to="/products">عرض الكل</Link>
          </Button>
        </div>
        <ProductGrid first={8} />
      </section>

      {/* Supply CTA */}
      <section className="container mx-auto px-4 py-12">
        <div className="rounded-3xl bg-primary text-primary-foreground p-10 md:p-14 grid md:grid-cols-[2fr_1fr] gap-8 items-center">
          <div className="text-right">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">عندك مطعم، فندق، أو متجر؟</h2>
            <p className="text-lg opacity-90 leading-relaxed">
              أرسل المنتجات والكميات ومواعيد التوريد المطلوبة، ويرد عليك فريق {SISTER_BRANDS.supply.name}
              بعرض سعر.
            </p>
          </div>
          <div className="flex md:justify-end">
            <Button asChild size="lg" variant="secondary" className="text-primary">
              <Link to="/supply">اطلب عرض سعر</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
