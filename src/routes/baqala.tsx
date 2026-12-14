import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { CartDrawer } from "@/components/CartDrawer";
import { Button } from "@/components/ui/button";
import { ShoppingBasket, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/baqala")({
  head: () => ({ meta: [
    { title: "بقالة السعيد | كتالوج البقالة والتسوق" },
    { name: "description", content: "تسوّق منتجات بقالة السعيد، راجع سلة مشترياتك، ثم أكمل بيانات التوصيل والدفع." },
    { property: "og:title", content: "بقالة السعيد | كتالوج البقالة والتسوق" },
    { property: "og:description", content: "منتجات البقالة وأسعارها وسلة مشتريات مرتبطة بإتمام الطلب." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: BaqalaPage,
});

function BaqalaPage() {
  return <section className="container mx-auto px-4 py-10 space-y-8">
    <div className="flex flex-wrap items-end justify-between gap-5 border-b border-border pb-7">
      <div className="space-y-3 text-right">
        <Link to="/" className="text-sm text-muted-foreground">السعيد / بقالة السعيد</Link>
        <h1 className="text-4xl font-bold flex items-center gap-3"><ShoppingBasket className="h-8 w-8 text-primary" />بقالة السعيد</h1>
        <p className="text-muted-foreground">البقالة والمواد الغذائية</p>
      </div>
      <CartDrawer showLabel />
    </div>
    <ProductGrid first={48} showSearch />
    <div className="flex justify-between flex-wrap gap-4 border-t border-border pt-6">
      <Button asChild variant="ghost"><Link to="/shopping-list">قائمة التسوق الذكية<ArrowLeft className="h-4 w-4" /></Link></Button>
      <Button asChild variant="outline"><Link to="/supply">طلب توريد بالجملة</Link></Button>
    </div>
  </section>;
}