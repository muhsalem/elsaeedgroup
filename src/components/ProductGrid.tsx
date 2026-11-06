import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { storefrontApiRequest, PRODUCTS_QUERY, type ShopifyProduct } from "@/lib/shopify";
import { Loader2, PackageOpen, Search } from "lucide-react";

export function ProductGrid({ first = 12, showSearch = false }: { first?: number; showSearch?: boolean }) {
  const [q, setQ] = useState("");
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["products", first],
    queryFn: async () => {
      const res = await storefrontApiRequest(PRODUCTS_QUERY, { first, query: null });
      if (!res) throw new Error("Catalog unavailable");
      return (res?.data?.products?.edges ?? []) as ShopifyProduct[];
    },
  });

  const [sort, setSort] = useState("default");
  const [stockOnly, setStockOnly] = useState(false);

  const filtered = useMemo(() => {
    if (!data) return [];
    const term = q.trim().toLowerCase();
    let list = term
      ? data.filter((p) => `${p.node.title} ${p.node.description}`.toLowerCase().includes(term))
      : [...data];
    if (stockOnly) list = list.filter((p) => p.node.variants.edges.some((v) => v.node.availableForSale));
    const price = (p: ShopifyProduct) => parseFloat(p.node.priceRange.minVariantPrice.amount);
    if (sort === "price-asc") list.sort((a, b) => price(a) - price(b));
    if (sort === "price-desc") list.sort((a, b) => price(b) - price(a));
    if (sort === "name") list.sort((a, b) => a.node.title.localeCompare(b.node.title, "ar"));
    return list;
  }, [data, q, sort, stockOnly]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError) return <div role="alert" className="text-center py-12 space-y-4 border-y border-border">
    <PackageOpen className="h-10 w-10 mx-auto text-muted-foreground" />
    <p className="font-semibold">الكتالوج غير متاح حاليًا</p>
    <p className="text-sm text-muted-foreground">تعذر تحميل المنتجات والأسعار. حاول مرة أخرى لاحقًا.</p>
    <Button variant="outline" onClick={() => refetch()}>إعادة المحاولة</Button>
  </div>;

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-16 border border-dashed border-border rounded-2xl bg-secondary/40">
        <PackageOpen className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
        <p className="text-lg font-semibold mb-1">لا توجد منتجات بعد</p>
        <p className="text-muted-foreground text-sm">
          لا توجد منتجات متاحة للعرض حاليًا.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {showSearch && (
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث في المنتجات..."
              className="pr-10 text-right"
            />
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={stockOnly} onChange={(e) => setStockOnly(e.target.checked)} />
              المتوفر فقط
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              aria-label="ترتيب المنتجات"
            >
              <option value="default">الترتيب الافتراضي</option>
              <option value="price-asc">السعر: من الأقل</option>
              <option value="price-desc">السعر: من الأعلى</option>
              <option value="name">الاسم</option>
            </select>
          </div>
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
