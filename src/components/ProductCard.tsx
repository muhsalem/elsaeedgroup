import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, Plus } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import type { ShopifyProduct } from "@/lib/shopify";

export function ProductCard({ product }: { product: ShopifyProduct }) {
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const node = product.node;
  const variant = node.variants.edges[0]?.node;
  const image = node.images.edges[0]?.node;
  const price = node.priceRange.minVariantPrice;

  const handleAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
  };

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow border-border/60 p-0">
      <Link to="/product/$handle" params={{ handle: node.handle }} className="block">
        <div className="aspect-square bg-secondary overflow-hidden">
          {image ? (
            <img
              src={image.url}
              alt={image.altText || node.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
              لا توجد صورة
            </div>
          )}
        </div>
        <div className="p-4 space-y-2 text-right">
          <h3 className="font-semibold text-base line-clamp-1">{node.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
            {node.description || "—"}
          </p>
          <div className="flex items-center justify-between pt-2">
            <Button
              size="sm"
              onClick={handleAdd}
              disabled={isLoading || !variant?.availableForSale}
              className="bg-primary hover:bg-primary/90"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Plus className="h-4 w-4 ml-1" />
                  أضف للسلة
                </>
              )}
            </Button>
            <span className="font-bold text-lg text-primary">
              {parseFloat(price.amount).toFixed(2)} {price.currencyCode}
            </span>
          </div>
        </div>
      </Link>
    </Card>
  );
}
