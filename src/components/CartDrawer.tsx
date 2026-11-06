import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ShoppingCart, Minus, Plus, Trash2, ExternalLink, Loader2 } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { Link } from "@tanstack/react-router";

export const CartDrawer = ({ showLabel = false }: { showLabel?: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { items, isLoading, isSyncing, updateQuantity, removeItem, getCheckoutUrl, syncCart } =
    useCartStore();
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce(
    (sum, i) => sum + parseFloat(i.price.amount) * i.quantity,
    0,
  );

  useEffect(() => {
    if (isOpen) syncCart();
  }, [isOpen, syncCart]);

  const handleCheckout = () => {
    const url = getCheckoutUrl();
    if (url) {
      window.open(url, "_blank");
      setIsOpen(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size={showLabel ? "default" : "icon"} className="relative" aria-label="فتح سلة المشتريات">
          <ShoppingCart className="h-5 w-5" />
          {showLabel && "سلة المشتريات"}
          {totalItems > 0 && (
            <Badge className="absolute -top-2 -left-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-accent text-accent-foreground">
              {totalItems}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-full sm:max-w-lg flex flex-col h-full">
        <SheetHeader className="flex-shrink-0 text-right">
          <SheetTitle>سلة المشتريات</SheetTitle>
          <SheetDescription>
            {totalItems === 0
              ? "السلة فارغة"
              : `${totalItems} منتج في السلة`}
          </SheetDescription>
        </SheetHeader>
        <ol aria-label="مراحل إتمام الطلب" className="grid grid-cols-3 gap-2 border-y border-border py-4 mt-4 text-center text-xs">
          <li className="text-primary font-semibold">١ · مراجعة السلة</li>
          <li className="text-muted-foreground">٢ · بيانات التوصيل</li>
          <li className="text-muted-foreground">٣ · الدفع والتأكيد</li>
        </ol>
        <div className="flex flex-col flex-1 pt-6 min-h-0">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">لا توجد منتجات في السلة بعد</p>
                <Button asChild className="mt-4" onClick={() => setIsOpen(false)}><Link to="/baqala">تسوّق بقالة السعيد</Link></Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto pl-2 min-h-0">
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.variantId} className="flex gap-4 p-2">
                      <div className="w-16 h-16 bg-secondary rounded-md overflow-hidden flex-shrink-0">
                        {item.product.node.images?.edges?.[0]?.node && (
                          <img
                            src={item.product.node.images.edges[0].node.url}
                            alt={item.product.node.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="flex-1 min-w-0 text-right">
                        <h4 className="font-medium truncate">{item.product.node.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {item.selectedOptions.map((o) => o.value).join(" • ")}
                        </p>
                        <p className="font-semibold">
                          {parseFloat(item.price.amount).toFixed(2)} {item.price.currencyCode}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          aria-label={`حذف ${item.product.node.title}`}
                          disabled={isLoading || isSyncing}
                          onClick={() => removeItem(item.variantId)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            aria-label={`تقليل كمية ${item.product.node.title}`}
                            disabled={isLoading || isSyncing}
                            onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            aria-label={`زيادة كمية ${item.product.node.title}`}
                            disabled={isLoading || isSyncing}
                            onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-shrink-0 space-y-4 pt-4 border-t bg-background">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">إجمالي المنتجات</span>
                  <span className="text-xl font-bold">
                    {totalPrice.toFixed(2)} {items[0]?.price.currencyCode || ""}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground text-right">الشحن وأي ضرائب أو خصومات تظهر في صفحة إتمام الطلب.</p>
                <Button
                  onClick={handleCheckout}
                  className="w-full"
                  size="lg"
                  disabled={items.length === 0 || isLoading || isSyncing || !getCheckoutUrl()}
                >
                  {isLoading || isSyncing ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <ExternalLink className="w-4 h-4 ml-2" />
                      متابعة إلى التوصيل والدفع
                    </>
                  )}
                </Button>
                <p className="text-xs text-muted-foreground text-center">إتمام الطلب عبر Shopify في نافذة جديدة</p>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
