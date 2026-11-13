import { createFileRoute } from "@tanstack/react-router";
import { BrandServiceHeader } from "@/components/BrandServiceHeader";
import { ServiceOrderForm } from "@/components/ServiceOrderForm";
import { SISTER_BRANDS } from "@/lib/site-config";
import image from "@/assets/home-kitchen.jpg";
export const Route = createFileRoute("/beit")({ head: () => ({ meta: [{ title: "أكل بيتي | طلب أكل بيتي" }, { name: "description", content: "اطلب تجهيز وجبات منزلية مع الكميات والتفضيلات الغذائية وموعد التوصيل المطلوب." }, { property: "og:title", content: "أكل بيتي | وجبات منزلية" }, { property: "og:description", content: "طلب أكل بيتي للأفراد والعائلات مع موعد مطلوب للتوصيل." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Beit });
function Beit() { return <><BrandServiceHeader title={SISTER_BRANDS.homemade.name} subtitle="أكل بيتي للأفراد والعائلات، حسب الوجبات والكميات المطلوبة." image={image} /><section className="container mx-auto max-w-4xl px-4 py-10"><ServiceOrderForm service="homemade" /></section></>; }
