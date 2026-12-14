import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "شروط الاستخدام | السعيد" },
      { name: "description", content: "الشروط والأحكام الخاصة باستخدام متجر السعيد وإتمام عمليات الشراء." },
      { property: "og:title", content: "شروط الاستخدام | السعيد" },
      { property: "og:description", content: "الشروط والأحكام الخاصة باستخدام متجر السعيد وإتمام عمليات الشراء." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <section className="container mx-auto px-4 py-12 max-w-3xl text-right">
      <h1 className="text-4xl font-bold mb-6">شروط الاستخدام</h1>
      <div className="space-y-5 leading-relaxed">
        <p className="text-muted-foreground">آخر تحديث: {new Date().toLocaleDateString("ar-EG")}</p>

        <h2 className="text-2xl font-semibold mt-8">1. قبول الشروط</h2>
        <p>باستخدامك لموقع السعيد أو إجراء عملية شراء، فإنك توافق على هذه الشروط والأحكام.</p>

        <h2 className="text-2xl font-semibold mt-8">2. المنتجات والأسعار</h2>
        <p>نحرص على دقة معلومات المنتجات والأسعار. يحق لنا تعديل الأسعار أو سحب أي منتج دون إشعار مسبق. الأسعار شاملة ضريبة القيمة المضافة.</p>

        <h2 className="text-2xl font-semibold mt-8">3. الطلبات والدفع</h2>
        <p>الطلب يُعتبر مؤكداً بعد استلام تأكيد الدفع. نقبل الدفع عبر البطاقات البنكية، المحافظ الإلكترونية، والدفع عند الاستلام (لمناطق محددة).</p>

        <h2 className="text-2xl font-semibold mt-8">4. التوصيل</h2>
        <p>نسعى لتسليم الطلبات في الوقت المحدد، ولكن قد تتأثر مواعيد التوصيل بعوامل خارجة عن إرادتنا. راجع <a href="/shipping" className="text-primary underline">سياسة الشحن</a>.</p>

        <h2 className="text-2xl font-semibold mt-8">5. الإلغاء والاسترجاع</h2>
        <p>راجع <a href="/returns" className="text-primary underline">سياسة الاسترجاع</a> للتفاصيل.</p>

        <h2 className="text-2xl font-semibold mt-8">6. الملكية الفكرية</h2>
        <p>جميع محتويات الموقع (الصور، النصوص، الشعارات) ملك حصري لشركة السعيد ولا يجوز استخدامها دون إذن كتابي.</p>

        <h2 className="text-2xl font-semibold mt-8">7. المسؤولية</h2>
        <p>السعيد غير مسؤولة عن أي ضرر غير مباشر ينتج عن استخدام المنتجات بطريقة مخالفة للتعليمات المرفقة.</p>

        <h2 className="text-2xl font-semibold mt-8">8. القانون المعمول به</h2>
        <p>تخضع هذه الشروط لقوانين جمهورية مصر العربية، وتختص محاكم القاهرة بأي نزاع.</p>
      </div>
    </section>
  );
}
