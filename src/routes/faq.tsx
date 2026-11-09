import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = [
  {
    q: "كم تستغرق مدة التوصيل؟",
    a: "نوصل خلال 1-3 أيام عمل لمعظم المحافظات، ونفس اليوم داخل القاهرة الكبرى للطلبات قبل الساعة 12 ظهراً.",
  },
  {
    q: "هل يوجد دفع عند الاستلام؟",
    a: "نعم، نوفر الدفع عند الاستلام بالإضافة إلى الدفع بالبطاقة والمحافظ الإلكترونية.",
  },
  {
    q: "ما الحد الأدنى لطلبات التوريد للشركات؟",
    a: "الحد الأدنى يبدأ من 2000 جنيه، مع أسعار خاصة وعقود طويلة الأمد للمطاعم والفنادق وسلاسل التجزئة.",
  },
  {
    q: "هل يمكن استرجاع أو استبدال المنتجات؟",
    a: "نعم، خلال 48 ساعة من الاستلام بشرط أن يكون المنتج في حالته الأصلية وغير مفتوح.",
  },
  {
    q: "أين أجد عربية بركة المتنقلة؟",
    a: "العربية تتنقل بين الأحياء والفعاليات، تابعنا على واتساب لمعرفة الموقع الحالي وجدول المرور.",
  },
  {
    q: "هل المنتجات حلال ومعتمدة؟",
    a: "كل منتجاتنا حلال ومن موردين معتمدين، مع التزام كامل بمعايير الجودة والسلامة الغذائية المصرية.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "الأسئلة الشائعة | بركة" },
      {
        name: "description",
        content: "إجابات على أكثر الأسئلة شيوعاً حول التوصيل، الدفع، الاسترجاع، وخدمة التوريد في بركة.",
      },
      { property: "og:title", content: "الأسئلة الشائعة | بركة" },
      { property: "og:description", content: "كل ما تريد معرفته عن بركة قبل الطلب." },
      { property: "og:url", content: "/faq" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FAQPage,
});

function FAQPage() {
  return (
    <section className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="text-right mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">الأسئلة الشائعة</h1>
        <p className="text-muted-foreground text-lg">
          إجابات سريعة على أكثر الأسئلة اللي بيسألها عملاؤنا.
        </p>
      </div>
      <Accordion type="single" collapsible className="w-full">
        {FAQ.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`}>
            <AccordionTrigger className="text-right text-base font-semibold">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-right text-muted-foreground leading-relaxed">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
