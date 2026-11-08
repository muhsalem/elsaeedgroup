import { createFileRoute } from "@tanstack/react-router";
import { BrandServiceHeader } from "@/components/BrandServiceHeader";
import { ServiceOrderForm } from "@/components/ServiceOrderForm";
import image from "@/assets/kitchen-supply.jpg";
export const Route = createFileRoute("/tamween")({ head: () => ({ meta: [{ title: "تموين بركة | توريد المطاعم والمطابخ السحابية" }, { name: "description", content: "اطلب عرض سعر للمنتجات والكميات ومواعيد توريد مطعمك أو مطبخك السحابي." }, { property: "og:title", content: "تموين بركة | طلب عرض سعر" }, { property: "og:description", content: "توريد للمطاعم الصغيرة والمطابخ السحابية بجدول مطلوب وكميات محددة." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Tamween });
function Tamween() { return <><BrandServiceHeader title="تموين بركة" subtitle="توريد المواد الغذائية للمطاعم الصغيرة والمطابخ السحابية." image={image} /><section className="container mx-auto max-w-4xl px-4 py-10"><ServiceOrderForm service="supply" /></section></>; }
