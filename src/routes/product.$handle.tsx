import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Plus, Minus, ArrowRight, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import {
  storefrontApiRequest,
  PRODUCT_BY_HANDLE_QUERY,
} from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";

export const Route = createFileRoute("/product/$handle")({
  component: ProductPage,
});

function ProductPage() {
  const { handle } = Route.useParams();
  const [qty, setQty] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);

  const { data, isLoading: loadingProduct } = useQuery({
    queryKey: ["product", handle],
    queryFn: async () => {
      const res = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
      return res?.data?.product;
    },
  });

  if (loadingProduct) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-3">المنتج غير موجود</h1>
        <Button asChild>
          <Link to="/products">العودة للمنتجات</Link>
        </Button>
      </div>
    );
  }

  const image = data.images.edges[0]?.node;
  const variant = data.variants.edges[0]?.node;
  const price = data.priceRange.minVariantPrice;

  const handleAdd = async () => {
    if (!variant) return;
    await addItem({
      product: { node: data },
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: qty,
      selectedOptions: variant.selectedOptions || [],
    });
  };

  return (
    <section className="container mx-auto px-4 py-12">
      <Link
        to="/products"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6"
      >
        <ArrowRight className="h-4 w-4" />
        كل المنتجات
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="rounded-2xl overflow-hidden bg-secondary aspect-square">
          {image && (
            <img
              src={image.url}
              alt={image.altText || data.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <div className="text-right space-y-5">
          <h1 className="text-3xl md:text-4xl font-bold">{data.title}</h1>
          <p className="text-3xl font-bold text-primary">
            {parseFloat(price.amount).toFixed(2)} {price.currencyCode}
          </p>
          <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
            {data.description || "—"}
          </p>

          <div className="flex items-center gap-3 pt-2">
            <span className="text-sm text-muted-foreground">الكمية:</span>
            <div className="flex items-center gap-2 border border-border rounded-md">
              <Button variant="ghost" size="icon" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-8 text-center font-medium">{qty}</span>
              <Button variant="ghost" size="icon" onClick={() => setQty((q) => q + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Button
            size="lg"
            onClick={handleAdd}
            disabled={isLoading || !variant?.availableForSale}
            className="w-full md:w-auto"
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "أضف إلى السلة"}
          </Button>

          <div className="mt-6 rounded-2xl border border-border bg-secondary/30 p-4 space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <Truck className="h-5 w-5 text-primary shrink-0" />
              <span>توصيل خلال <strong>1-3 أيام عمل</strong> — شحن مجاني للطلبات فوق 500 ج.م</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
              <span>دفع آمن: بطاقة، محفظة إلكترونية، أو عند الاستلام</span>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="h-5 w-5 text-primary shrink-0" />
              <span>استبدال أو استرجاع خلال 48 ساعة من الاستلام</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
