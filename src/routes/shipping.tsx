import { createFileRoute } from "@tanstack/react-router";
import { Truck, MapPin, Clock, CreditCard } from "lucide-react";

export const Route = createFileRoute("/shipping")({
  head: () => ({
    meta: [
      { title: "سياسة الشحن والتوصيل | السعيد" },
      { name: "description", content: "مدة التوصيل، تكلفة الشحن، والمناطق المغطاة لمتجر السعيد." },
      { property: "og:title", content: "سياسة الشحن والتوصيل | السعيد" },
      { property: "og:description", content: "مدة التوصيل، تكلفة الشحن، والمناطق المغطاة لمتجر السعيد." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShippingPage,
});

function ShippingPage() {
  return (
    <section className="container mx-auto px-4 py-12 max-w-3xl text-right">
      <div className="flex items-center gap-3 mb-6">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Truck className="h-6 w-6" />
        </span>
        <h1 className="text-4xl font-bold">سياسة الشحن والتوصيل</h1>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        <Info icon={<Clock />} title="مدة التوصيل" value="1 - 3 أيام عمل" />
        <Info icon={<MapPin />} title="المناطق" value="جميع محافظات مصر" />
        <Info icon={<CreditCard />} title="شحن مجاني" value="للطلبات فوق 500 ج.م" />
        <Info icon={<Truck />} title="تكلفة الشحن" value="من 35 ج.م حسب المنطقة" />
      </div>

      <div className="space-y-6 leading-relaxed">
        <Section title="مناطق التوصيل ومدتها">
          <ul className="list-disc pr-5 space-y-1">
            <li><strong>القاهرة الكبرى والجيزة:</strong> 1 - 2 يوم عمل — 35 ج.م</li>
            <li><strong>الإسكندرية ومحافظات الدلتا:</strong> 2 - 3 أيام عمل — 50 ج.م</li>
            <li><strong>محافظات الصعيد والقناة:</strong> 3 - 5 أيام عمل — 65 ج.م</li>
            <li><strong>محافظات الحدود (مرسى مطروح، الوادي الجديد، البحر الأحمر):</strong> 4 - 7 أيام عمل — 90 ج.م</li>
          </ul>
        </Section>

        <Section title="الشحن المجاني">
          <p>جميع الطلبات بقيمة <strong>500 ج.م فأكثر</strong> تحصل على شحن مجاني داخل جمهورية مصر العربية.</p>
        </Section>

        <Section title="مواعيد العمل والتجهيز">
          <p>الطلبات المؤكدة قبل الساعة 2 ظهراً تُجهز في نفس اليوم. الطلبات بعد ذلك تُجهز في يوم العمل التالي. لا نعمل أيام الجمعة الرسمية.</p>
        </Section>

        <Section title="تتبع الطلب">
          <p>سيصلك رقم تتبع عبر الرسائل النصية أو واتساب فور شحن الطلب لمتابعته لحظياً.</p>
        </Section>

        <Section title="الدفع عند الاستلام">
          <p>متاح لجميع المحافظات برسوم إضافية 15 ج.م. تأكد من توفر المبلغ كاملاً مع المندوب.</p>
        </Section>

        <Section title="مشاكل التوصيل">
          <p>إذا لم يصلك الطلب في الموعد المحدد، تواصل معنا فوراً عبر صفحة «تواصل معنا» مع رقم الطلب لنتابع المشكلة.</p>
        </Section>
      </div>
    </section>
  );
}

function Info({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </span>
      <div>
        <p className="text-xs text-muted-foreground">{title}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-2">{title}</h2>
      <div className="text-sm">{children}</div>
    </div>
  );
}
