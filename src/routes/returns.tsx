import { createFileRoute } from "@tanstack/react-router";
import { RotateCcw, CheckCircle2, XCircle, Clock } from "lucide-react";

export const Route = createFileRoute("/returns")({
  head: () => ({
    meta: [
      { title: "سياسة الاسترجاع والاستبدال | بركة" },
      { name: "description", content: "تعرّف على شروط استرجاع واستبدال المنتجات الغذائية من متجر بركة." },
      { property: "og:title", content: "سياسة الاسترجاع والاستبدال | بركة" },
      { property: "og:description", content: "تعرّف على شروط استرجاع واستبدال المنتجات الغذائية من متجر بركة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReturnsPage,
});

function ReturnsPage() {
  return (
    <section className="container mx-auto px-4 py-12 max-w-3xl text-right">
      <div className="flex items-center gap-3 mb-6">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <RotateCcw className="h-6 w-6" />
        </span>
        <h1 className="text-4xl font-bold">سياسة الاسترجاع والاستبدال</h1>
      </div>

      <p className="text-muted-foreground mb-8 leading-relaxed">
        رضاؤك أولويتنا. إذا واجهت أي مشكلة في طلبك، إليك سياسة الاسترجاع والاستبدال الواضحة:
      </p>

      <div className="space-y-4">
        <Card icon={<Clock className="h-5 w-5" />} title="مدة الاسترجاع" tone="primary">
          يمكنك طلب الاسترجاع أو الاستبدال خلال <strong>48 ساعة</strong> من استلام الطلب فقط، نظراً لطبيعة المنتجات الغذائية.
        </Card>

        <Card icon={<CheckCircle2 className="h-5 w-5" />} title="المنتجات القابلة للاسترجاع" tone="success">
          <ul className="list-disc pr-5 space-y-1">
            <li>المنتجات التالفة أو منتهية الصلاحية عند الاستلام</li>
            <li>المنتجات المختلفة عن المطلوب</li>
            <li>العبوات المغلقة وغير المفتوحة</li>
          </ul>
        </Card>

        <Card icon={<XCircle className="h-5 w-5" />} title="المنتجات غير القابلة للاسترجاع" tone="danger">
          <ul className="list-disc pr-5 space-y-1">
            <li>المنتجات الطازجة (لحوم، أسماك، ألبان) بعد الاستلام</li>
            <li>العبوات المفتوحة أو التي تم استخدامها</li>
            <li>منتجات العروض النهائية (Final Sale)</li>
          </ul>
        </Card>

        <Card icon={<RotateCcw className="h-5 w-5" />} title="خطوات الاسترجاع">
          <ol className="list-decimal pr-5 space-y-1">
            <li>تواصل معنا على واتساب أو البريد خلال 48 ساعة</li>
            <li>أرسل صور المنتج ورقم الطلب</li>
            <li>سنرسل مندوب لاستلام المنتج خلال 1-2 يوم عمل</li>
            <li>نقوم برد المبلغ أو استبدال المنتج خلال 3-5 أيام عمل</li>
          </ol>
        </Card>
      </div>

      <div className="mt-10 p-5 rounded-xl bg-secondary/50 border border-border">
        <h3 className="font-semibold mb-2">تواصل لطلب الاسترجاع</h3>
        <p className="text-sm text-muted-foreground">
          واتساب: +20 100 000 0000 • بريد: returns@baraka.com
        </p>
      </div>
    </section>
  );
}

function Card({
  icon,
  title,
  children,
  tone = "default",
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  tone?: "default" | "primary" | "success" | "danger";
}) {
  const tones = {
    default: "bg-card border-border",
    primary: "bg-primary/5 border-primary/20",
    success: "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900",
    danger: "bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-900",
  } as const;
  return (
    <div className={`rounded-xl border p-5 ${tones[tone]}`}>
      <div className="flex items-center gap-2 mb-2 font-semibold">
        {icon} {title}
      </div>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}
