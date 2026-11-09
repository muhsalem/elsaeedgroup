import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Plus, Minus, ChevronLeft, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import {
  storefrontApiRequest,
  PRODUCT_BY_HANDLE_QUERY,
} from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { SITE } from "@/lib/site-config";

export const Route = createFileRoute("/product/$handle")({
  component: ProductPage,
  head: ({ params }) => ({
    meta: [
      { title: `${params.handle} | بركة` },
      { name: "description", content: `تفاصيل المنتج ${params.handle} وطلبه من متجر بركة.` },
      { property: "og:title", content: `${params.handle} | بركة` },
      { property: "og:description", content: `تفاصيل المنتج ${params.handle} في بركة.` },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "product" },
      { property: "og:url", content: `/product/${params.handle}` },
    ],
    links: [{ rel: "canonical", href: `/product/${params.handle}` }],
  }),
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

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: data.title,
    description: data.description || undefined,
    image: image?.url ? [image.url] : undefined,
    brand: { "@type": "Brand", name: SITE.name },
    offers: {
      "@type": "Offer",
      price: price.amount,
      priceCurrency: price.currencyCode,
      availability: variant?.availableForSale
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${SITE.url}/product/${handle}`,
    },
  };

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <nav aria-label="مسار التصفح" className="text-sm text-muted-foreground mb-6">
        <ol className="flex items-center gap-1 flex-wrap">
          <li><Link to="/" className="hover:text-primary">الرئيسية</Link></li>
          <ChevronLeft className="h-3 w-3" />
          <li><Link to="/products" className="hover:text-primary">المنتجات</Link></li>
          <ChevronLeft className="h-3 w-3" />
          <li className="text-foreground line-clamp-1">{data.title}</li>
        </ol>
      </nav>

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

      <Tabs defaultValue="details" className="mt-12" dir="rtl">
        <TabsList className="w-full justify-start flex-wrap h-auto">
          <TabsTrigger value="details">التفاصيل</TabsTrigger>
          <TabsTrigger value="storage">التخزين والصلاحية</TabsTrigger>
          <TabsTrigger value="quality">الجودة والسلامة</TabsTrigger>
        </TabsList>
        <TabsContent value="details" className="text-right space-y-3 pt-4">
          <p className="leading-relaxed whitespace-pre-line text-muted-foreground">
            {data.description || "—"}
          </p>
          <p className="text-sm">
            المكونات والقيمة الغذائية وبلد المنشأ مطبوعة بالتفصيل على العبوة. لأي استفسار عن منتج بعينه تواصل معنا على واتساب.
          </p>
        </TabsContent>
        <TabsContent value="storage" className="text-right pt-4">
          <ul className="list-disc pr-5 space-y-2 text-muted-foreground">
            <li>يُحفظ في مكان جاف وبارد بعيداً عن أشعة الشمس المباشرة.</li>
            <li>يُغلق جيداً بعد الفتح، ويفضّل نقله لعبوة محكمة.</li>
            <li>تاريخ الإنتاج والصلاحية مدوّنان على العبوة، ونرسل دائماً أحدث تشغيلة متاحة.</li>
          </ul>
        </TabsContent>
        <TabsContent value="quality" className="text-right pt-4">
          <ul className="list-disc pr-5 space-y-2 text-muted-foreground">
            <li>منتجات مطابقة للمواصفات المصرية ومن موردين معتمدين.</li>
            <li>قد يحتوي على آثار من مسببات الحساسية (قمح، مكسرات، سمسم، ألبان) — راجع العبوة.</li>
            <li>نقل وتخزين في ظروف صحية للحفاظ على الجودة حتى باب بيتك.</li>
          </ul>
        </TabsContent>
      </Tabs>
    </section>
  );
}
