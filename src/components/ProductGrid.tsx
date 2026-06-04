import { useQuery } from "@tanstack/react-query";
import { ProductCard } from "./ProductCard";
import { storefrontApiRequest, PRODUCTS_QUERY, type ShopifyProduct } from "@/lib/shopify";
import { Loader2, PackageOpen } from "lucide-react";

export function ProductGrid({ first = 12 }: { first?: number }) {
  const { data, isLoading } = useQuery({
    queryKey: ["products", first],
    queryFn: async () => {
      const res = await storefrontApiRequest(PRODUCTS_QUERY, { first, query: null });
      return (res?.data?.products?.edges ?? []) as ShopifyProduct[];
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-16 border border-dashed border-border rounded-2xl bg-secondary/40">
        <PackageOpen className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
        <p className="text-lg font-semibold mb-1">لا توجد منتجات بعد</p>
        <p className="text-muted-foreground text-sm">
          أخبر فريقنا في الشات بالمنتجات التي تريد إضافتها وسعرها.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {data.map((p) => (
        <ProductCard key={p.node.id} product={p} />
      ))}
    </div>
  );
}
