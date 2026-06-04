import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "المنتجات | بركة" },
      { name: "description", content: "تصفح كامل تشكيلتنا من المواد الغذائية الطازجة والجافة." },
      { property: "og:title", content: "المنتجات | بركة" },
      { property: "og:description", content: "تشكيلة كاملة من البقالة الجافة والطازجة." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="text-right mb-10">
        <h1 className="text-4xl font-bold mb-2">كل المنتجات</h1>
        <p className="text-muted-foreground">
          اختر من تشكيلة واسعة من البقالة، الزيوت، البهارات، والحبوب.
        </p>
      </div>
      <ProductGrid first={48} />
    </section>
  );
}
