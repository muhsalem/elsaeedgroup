import { createFileRoute, Link } from "@tanstack/react-router";
import { Handshake, Store, ArrowLeft } from "lucide-react";
import { BrandServiceHeader } from "@/components/BrandServiceHeader";
import { Button } from "@/components/ui/button";
import image from "@/assets/kitchen-supply.jpg";

export const Route = createFileRoute("/partnerships")({
  head: () => ({ meta: [{ title: "التوكيلات والتوزيع والفرنشايز | بركة" }, { name: "description", content: "بركة وكيل وموزع للمواد الغذائية وتستقبل طلبات التعاون التجاري والامتياز التجاري للتقييم والتفاوض." }, { property: "og:title", content: "شراكات بركة | التوكيلات والفرنشايز" }, { property: "og:description", content: "تواصل بشأن توزيع المنتجات الغذائية أو امتياز تجاري، مع توضيح العلامة والمدينة ونطاق الاستثمار." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Partnerships,
});
function Partnerships() {
  return <><BrandServiceHeader title="شراكات بركة" subtitle="وكالات وتوزيع تجاري للمواد الغذائية، وفرص امتياز تجاري بالتفاوض." image={image} /><section className="container mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
    <article className="space-y-4 border-b border-border pb-8"><Handshake className="h-9 w-9 text-primary" /><h2 className="text-3xl">التوكيلات والتوزيع التجاري</h2><p className="leading-8 text-muted-foreground">تعمل بركة كوكيل وموزع للمواد الغذائية. نستقبل استفسارات المصنعين وأصحاب العلامات والمتاجر بشأن توزيع المنتجات ونطاق التعاون.</p><p className="text-sm text-muted-foreground">أسماء التوكيلات ونطاق كل وكالة وأي حصرية تُوضح في الاتفاق المعتمد؛ لا تُفترض الحصرية من عرض النشاط.</p><Button asChild><Link to="/contact" search={{ topic: "agency" }}>ناقش فرصة توزيع <ArrowLeft className="h-4 w-4" /></Link></Button></article>
    <article className="space-y-4 border-b border-border pb-8"><Store className="h-9 w-9 text-accent" /><h2 className="text-3xl">الامتياز التجاري — فرنشايز</h2><p className="leading-8 text-muted-foreground">يمكنك التقدم للحصول على امتياز تجاري لعلامة من عائلة بركة. حدد العلامة والمدينة ونوع المشروع والاستثمار المقترح لبدء التقييم والمناقشة.</p><p className="text-sm text-muted-foreground">توافر العلامة للامتياز والرسوم والدعم والتدريب ونطاق المنطقة تخضع للتقييم والعقد. لا توجد أرباح مضمونة أو موافقة تلقائية.</p><Button asChild variant="outline"><Link to="/contact" search={{ topic: "franchise" }}>اطلب مناقشة فرنشايز <ArrowLeft className="h-4 w-4" /></Link></Button></article>
  </section><section className="container mx-auto px-4 py-8"><h2 className="text-2xl mb-6">من الاستفسار إلى الاتفاق</h2><ol className="grid sm:grid-cols-3 gap-6 list-decimal list-inside"><li>تحديد العلامة والمدينة ونطاق المشروع.</li><li>مراجعة التوافر والمتطلبات والمستندات.</li><li>مناقشة الشروط ثم عقد مستقل قبل أي التزام.</li></ol><p className="text-muted-foreground text-sm mt-6">إرسال الطلب ليس شراءً للامتياز ولا يمنح حق استخدام العلامة؛ يلزم اتفاق مكتوب ومراجعة قانونية مستقلة.</p></section></>;
}