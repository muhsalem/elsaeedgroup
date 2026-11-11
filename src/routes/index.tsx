import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProductGrid } from "@/components/ProductGrid";
import heroImg from "@/assets/hero-grocery.jpg";
import { TrustBadges } from "@/components/TrustBadges";
import { Truck, ShieldCheck, Sprout, PhoneCall, ArrowLeft } from "lucide-react";
import { SISTER_BRANDS } from "@/lib/site-config";
import sofraHero from "@/assets/sofra-hero.jpg.asset.json";
import dukkanHero from "@/assets/dukkan-hero.jpg.asset.json";
import taasatHero from "@/assets/taasat-hero.jpg";
import weeklyBoxes from "@/assets/weekly-boxes.jpg";
import kitchenSupply from "@/assets/kitchen-supply.jpg";
import homeKitchen from "@/assets/home-kitchen.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "بركة | عربية طعام متنقلة · متجر أونلاين · توريد" },
      {
        name: "description",
        content:
          "عربية طعام متنقلة تقدم طاسات جبنة ساخنة، متجر بقالة أونلاين، وتوريد جملة للمطاعم والمؤسسات.",
      },
      { property: "og:title", content: "بركة | عربية طعام متنقلة · متجر أونلاين · توريد" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content: "ثلاث تجارب في علامة واحدة: عربية متنقلة، أونلاين، وتوريد بالجملة.",
      },
    ],
  }),
  component: Home,
});

const categories = [
  { name: "زيوت وسمن", emoji: "🫒" },
  { name: "أرز وحبوب", emoji: "🌾" },
  { name: "بهارات وتوابل", emoji: "🌶️" },
  { name: "تمور ومكسرات", emoji: "🌰" },
  { name: "بقوليات", emoji: "🫘" },
  { name: "معلبات", emoji: "🥫" },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-12 lg:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div className="text-right space-y-6">
            <span className="inline-block bg-accent/15 text-accent px-3 py-1 rounded-full text-sm font-medium">
              عربية طعام متنقلة · متجر أونلاين · توريد شركات
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              من العربية لمطبخك،
              <br />
              <span className="text-primary">وبالأونلاين والتوريد</span> لكل مشروع.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              بركة نوصلك بثلاث تجارب: طاسات جبنة ساخنة من عربيتنا المتنقلة، تسوق البقالة أونلاين،
              وتوريد جملة للمطاعم والفنادق والمؤسسات — كلها بجودة واحدة وثقة.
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
              <Button asChild size="lg" variant="secondary">
                <Link to="/shopping-list">قائمة التسوق الذكية</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/meal-plan">خطة وجبات الأسبوع</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl" />
            <img
              src={heroImg}
              alt="مواد غذائية طازجة"
              width={1600}
              height={1100}
              className="relative rounded-3xl shadow-xl object-cover w-full aspect-[4/3]"
            />
          </div>
        </div>
      </section>
      <TrustBadges />

      {/* Business Lines */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-right mb-8">
          <h2 className="text-3xl font-bold">ثلاثة خطوط لخدمتك</h2>
          <p className="text-muted-foreground mt-2">اختبر بركة بالطريقة اللي تناسبك</p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { emoji: "🚚", title: "عربية طعام متنقلة", desc: "طاسات جبنة ساخنة ومنتجات شهية تصلك في أحداثك، الفعاليات، والأحياء." },
            { emoji: "🛒", title: "متجر أونلاين", desc: "تسوّق البقالة والزيوت والبهارات والتمور من بيتك ونوصلها لبابك." },
            { emoji: "🏢", title: "توريد الشركات", desc: "عقود جملة مرنة للمطاعم، الفنادق، الكافيهات، والسوبر ماركت." },
          ].map((l) => (
            <Card key={l.title} className="p-6 text-right border-border/60 hover:border-primary/40 transition-colors">
              <div className="text-4xl mb-3">{l.emoji}</div>
              <h3 className="font-semibold text-lg mb-2">{l.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{l.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Sister brands */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-right mb-8">
          <h2 className="text-3xl font-bold">علامات من عائلة بركة</h2>
          <p className="text-muted-foreground mt-2">البقالة والاشتراكات والتوريد والأكل البيتي من عائلة بركة</p>
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {[
            { ...SISTER_BRANDS.sofra, img: sofraHero.url, tag: "صناديق وجبات", desc: "صناديق وجبات مصرية بمقادير مظبوطة ووصفات سهلة — اطبخ من غير ما تحتار." },
            { ...SISTER_BRANDS.dukkan, img: dukkanHero.url, tag: "متجر جبن متخصص", desc: "أجود أنواع الجبن والزيتون ومنتجات الفطار لحد باب بيتك." },
            { ...SISTER_BRANDS.taasat, img: taasatHero, tag: "مطعم طاسات جبنة", desc: "مطعم متخصص في طاسات الجبنة الساخنة — طاسة طازة على نار هادية وعيش محمّص طازة." },
            { ...SISTER_BRANDS.baqala, img: heroImg, tag: "متجر بقالة أونلاين", desc: "تسوّق احتياجات مطبخك من البقالة والمواد الغذائية أونلاين مع بقالة السعيد." },
            { ...SISTER_BRANDS.boxes, img: weeklyBoxes, tag: "اشتراكات أسبوعية وشهرية", desc: "صناديق فاكهة وخضار وإفطار صحي ووجبات جاهزة للطهي، مع اقتراح للأسرة وموعد توصيل مطلوب." },
            { ...SISTER_BRANDS.supply, img: kitchenSupply, tag: "توريد للمطاعم", desc: "اطلب عرض سعر للمطاعم الصغيرة والمطابخ السحابية مع المنتجات والكميات ومواعيد التوريد." },
            { ...SISTER_BRANDS.homemade, img: homeKitchen, tag: "أكل بيتي", desc: "اطلب وجبات منزلية للأفراد والعائلات بالكميات والتفضيلات وموعد التوصيل المطلوب." },
          ].map((b) => {
            const inner = (
              <Card className="overflow-hidden text-right border-border/60 hover:border-primary/40 transition-colors h-full">
                <img src={b.img} alt={b.name} loading="lazy" className="w-full aspect-[16/9] object-cover" />
                <div className="p-6">
                  <span className="text-xs bg-accent/15 text-accent px-2 py-1 rounded-full">{b.tag}</span>
                  <h3 className="font-bold text-2xl mt-3 mb-2">{b.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{b.desc}</p>
                  <span className="inline-flex items-center gap-1 text-primary font-medium text-sm">
                    {b.url ? <>{b.url === "/baqala" ? "تسوّق بقالة السعيد" : b.url === "/boxes" ? "اختر اشتراكك" : b.url === "/tamween" ? "اطلب عرض سعر" : b.url === "/beit" ? "اطلب أكل بيتي" : "زور الموقع"} <ArrowLeft className="h-4 w-4" /></> : "قريباً"}
                  </span>
                </div>
              </Card>
            );
            return b.url === "/boxes" ? <Link key={b.name} to="/boxes">{inner}</Link> : b.url === "/tamween" ? <Link key={b.name} to="/tamween">{inner}</Link> : b.url === "/beit" ? <Link key={b.name} to="/beit">{inner}</Link> : b.url === "/baqala" ? <Link key={b.name} to="/baqala">{inner}</Link> : b.url ? (
              <a key={b.name} href={b.url} target="_blank" rel="noopener noreferrer">{inner}</a>
            ) : (
              <div key={b.name}>{inner}</div>
            );
          })}
        </div>
      </section>


      {/* Features */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Truck, title: "توصيل سريع", desc: "خلال 24 ساعة في المدن الكبرى" },
            { icon: ShieldCheck, title: "جودة مضمونة", desc: "منتجات معتمدة ومفحوصة" },
            { icon: Sprout, title: "مصادر طبيعية", desc: "مباشرة من المزارع والموردين" },
            { icon: PhoneCall, title: "دعم العملاء", desc: "خدمة 7 أيام في الأسبوع" },
          ].map((f) => (
            <Card key={f.title} className="p-5 text-right border-border/60">
              <f.icon className="h-7 w-7 text-primary mb-3" />
              <h3 className="font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-8">
          <div className="text-right">
            <h2 className="text-3xl font-bold">تسوّق حسب الفئة</h2>
            <p className="text-muted-foreground mt-2">كل احتياجات مطبخك في مكان واحد</p>
          </div>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((c) => (
            <Link
              key={c.name}
              to="/products"
              className="bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors rounded-2xl p-5 text-center group"
            >
              <div className="text-4xl mb-2">{c.emoji}</div>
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
            <p className="text-muted-foreground mt-2">منتقاة بعناية من أفضل الموردين</p>
          </div>
          <Button asChild variant="ghost">
            <Link to="/products">عرض الكل</Link>
          </Button>
        </div>
        <ProductGrid first={8} />
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-right mb-8">
          <h2 className="text-3xl font-bold">آراء عملائنا</h2>
          <p className="text-muted-foreground mt-2">ثقة بُنيت بالجودة والالتزام</p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { name: "أحمد م.", role: "صاحب مطعم", text: "بركة موردنا الأساسي للزيوت والبهارات من سنة. جودة ثابتة والتسليم في موعده دايماً." },
            { name: "سارة ع.", role: "ربة منزل", text: "بطلب أونلاين كل أسبوع، التغليف ممتاز والتمور والمكسرات طازة جداً." },
            { name: "محمد ك.", role: "مدير كافيه", text: "العقد السنوي وفّر علينا وقت ومجهود، وفريق التوريد متعاون جداً في أي طلب طارئ." },
          ].map((t) => (
            <Card key={t.name} className="p-6 text-right border-border/60">
              <div className="text-2xl text-primary mb-2">“</div>
              <p className="text-sm leading-relaxed text-muted-foreground mb-4">{t.text}</p>
              <div className="font-semibold">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* Supply CTA */}
      <section className="container mx-auto px-4 py-12">
        <div className="rounded-3xl bg-primary text-primary-foreground p-10 md:p-14 grid md:grid-cols-[2fr_1fr] gap-8 items-center">
          <div className="text-right">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              عندك مطعم، فندق، أو متجر؟
            </h2>
            <p className="text-lg opacity-90 leading-relaxed">
              نوفّر خدمة توريد بالجملة بأسعار خاصة وعقود طويلة الأمد. فريقنا جاهز لتلبية احتياجاتك
              من البقالة الجافة، الزيوت، البهارات، والمنتجات الموسمية.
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
