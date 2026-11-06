import { PRODUCTS_QUERY, SHOPIFY_STOREFRONT_URL, SHOPIFY_STOREFRONT_TOKEN, type ShopifyProduct } from "./shopify";
import type { CatalogChoice } from "./shopping-list";

export async function loadBudgetCatalog(signal: AbortSignal): Promise<CatalogChoice[]> {
  const response = await fetch(SHOPIFY_STOREFRONT_URL, {
    method: "POST", signal,
    headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN },
    body: JSON.stringify({ query: PRODUCTS_QUERY, variables: { first: 100, query: "available_for_sale:true" } }),
  });
  if (!response.ok) throw new Error("كتالوج المنتجات غير متاح حاليًا؛ لا يمكن إعداد قائمة بأسعار حقيقية");
  const result = await response.json();
  if (result.errors || !result.data?.products) throw new Error("تعذر تحميل المنتجات المتاحة");
  const products: ShopifyProduct[] = result.data.products.edges;
  return products.flatMap(({ node }) => node.variants.edges.filter(({ node: variant }) => variant.availableForSale).map(({ node: variant }) => ({
    id: variant.id, name: node.title + (variant.title === "Default Title" ? "" : ` — ${variant.title}`), handle: node.handle,
    price: Number(variant.price.amount), currency: variant.price.currencyCode, description: node.description.slice(0, 1500),
  }))).filter(product => Number.isFinite(product.price) && product.price > 0);
}