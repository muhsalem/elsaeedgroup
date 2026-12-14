import { createFileRoute } from "@tanstack/react-router";
import { BrandServiceHeader } from "@/components/BrandServiceHeader";
import { ServiceOrderForm } from "@/components/ServiceOrderForm";
import { SISTER_BRANDS } from "@/lib/site-config";
import image from "@/assets/kitchen-supply.jpg";
export const Route = createFileRoute("/tamween")({ head: () => ({ meta: [{ title: "السعيد للتوريد | توريد المطاعم والشركات والمؤسسات" }, { name: "description", content: "اطلب عرض سعر لتوريد الأغذية للمطاعم والشركات والمؤسسات والمطابخ السحابية، مع المنتجات والكميات ومواعيد التوريد." }, { property: "og:title", content: "السعيد للتوريد | طلب عرض سعر" }, { property: "og:description", content: "توريدات غذائية للمطاعم والشركات والمؤسسات بجدول مطلوب وكميات محددة." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Tamween });
function Tamween() { return <><BrandServiceHeader title={SISTER_BRANDS.supply.name} subtitle="توريد المواد الغذائية للمطاعم والشركات والمؤسسات والمطابخ السحابية." image={image} /><section className="container mx-auto max-w-4xl px-4 py-10"><ServiceOrderForm service="supply" /></section></>; }
