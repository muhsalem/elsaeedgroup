import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "المنتجات | السعيد" },
      { name: "description", content: "تصفح كامل تشكيلتنا من المواد الغذائية الطازجة والجافة." },
      { property: "og:title", content: "المنتجات | السعيد" },
      { property: "og:description", content: "تشكيلة كاملة من البقالة الجافة والطازجة." },
      { property: "og:url", content: "/products" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div className="text-right">
          <h1 className="text-4xl font-bold mb-2">كل المنتجات</h1>
          <p className="text-muted-foreground">
            اختر من تشكيلة واسعة من البقالة، الزيوت، البهارات، والحبوب.
          </p>
        </div>
      </div>
      <ProductGrid first={48} showSearch />
    </section>
  );
}
