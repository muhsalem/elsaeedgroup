import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { Input } from "@/components/ui/input";
import { storefrontApiRequest, PRODUCTS_QUERY, type ShopifyProduct } from "@/lib/shopify";
import { Loader2, PackageOpen, Search } from "lucide-react";

export function ProductGrid({ first = 12, showSearch = false }: { first?: number; showSearch?: boolean }) {
  const [q, setQ] = useState("");
  const { data, isLoading } = useQuery({
    queryKey: ["products", first],
    queryFn: async () => {
      const res = await storefrontApiRequest(PRODUCTS_QUERY, { first, query: null });
      return (res?.data?.products?.edges ?? []) as ShopifyProduct[];
    },
  });

  const filtered = useMemo(() => {
    if (!data) return [];
    const term = q.trim().toLowerCase();
    if (!term) return data;
    return data.filter((p) =>
      `${p.node.title} ${p.node.description}`.toLowerCase().includes(term),
    );
  }, [data, q]);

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
    <div className="space-y-6">
      {showSearch && (
        <div className="relative max-w-md ms-auto">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث في المنتجات..."
            className="pr-10 text-right"
          />
        </div>
      )}
      {filtered.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          لا توجد نتائج مطابقة لـ "{q}"
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((p) => (
            <ProductCard key={p.node.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
