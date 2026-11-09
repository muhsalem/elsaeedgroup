import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "سياسة الخصوصية | بركة" },
      { name: "description", content: "كيف نجمع ونستخدم ونحمي بياناتك الشخصية في متجر بركة." },
      { property: "og:title", content: "سياسة الخصوصية | بركة" },
      { property: "og:description", content: "كيف نجمع ونستخدم ونحمي بياناتك الشخصية في متجر بركة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <section className="container mx-auto px-4 py-12 max-w-3xl text-right">
      <h1 className="text-4xl font-bold mb-6">سياسة الخصوصية</h1>
      <div className="prose prose-neutral max-w-none text-foreground leading-relaxed space-y-5">
        <p className="text-muted-foreground">آخر تحديث: {new Date().toLocaleDateString("ar-EG")}</p>

        <h2 className="text-2xl font-semibold mt-8">1. البيانات التي نجمعها</h2>
        <p>نجمع البيانات اللازمة لإتمام طلبك فقط: الاسم، رقم الهاتف، البريد الإلكتروني، عنوان التوصيل، وتفاصيل الطلب.</p>

        <h2 className="text-2xl font-semibold mt-8">2. استخدام البيانات</h2>
        <p>نستخدم بياناتك لـ: تنفيذ الطلبات، التواصل بخصوص الشحن، تحسين الخدمة، وإرسال عروض اختيارية يمكنك إلغاء الاشتراك فيها في أي وقت.</p>

        <h2 className="text-2xl font-semibold mt-8">3. مشاركة البيانات</h2>
        <p>لا نبيع بياناتك لأي طرف ثالث. نشاركها فقط مع شركات الشحن لتوصيل طلبك، ومع بوابات الدفع الآمنة لمعالجة المعاملات.</p>

        <h2 className="text-2xl font-semibold mt-8">4. أمان البيانات</h2>
        <p>نستخدم بروتوكولات تشفير حديثة (SSL) ومنصة Shopify المعتمدة دولياً لحماية بياناتك ومعاملاتك.</p>

        <h2 className="text-2xl font-semibold mt-8">5. حقوقك</h2>
        <p>يحق لك الوصول لبياناتك، تعديلها، أو طلب حذفها بالتواصل معنا على info@baraka.com.</p>

        <h2 className="text-2xl font-semibold mt-8">6. ملفات تعريف الارتباط (Cookies)</h2>
        <p>نستخدم Cookies لحفظ محتويات السلة وتحسين تجربة التصفح. يمكنك تعطيلها من إعدادات متصفحك.</p>

        <h2 className="text-2xl font-semibold mt-8">7. التواصل</h2>
        <p>لأي استفسار: info@baraka.com — هاتف: +20 100 000 0000</p>
      </div>
    </section>
  );
}
