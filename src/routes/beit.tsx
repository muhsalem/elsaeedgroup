import { createFileRoute } from "@tanstack/react-router";
import { BrandServiceHeader } from "@/components/BrandServiceHeader";
import { ServiceOrderForm } from "@/components/ServiceOrderForm";
import { SISTER_BRANDS } from "@/lib/site-config";
import image from "@/assets/home-kitchen.jpg";
export const Route = createFileRoute("/beit")({ head: () => ({ meta: [{ title: "طبخة | طلب الوجبات المنزلية المطهية" }, { name: "description", content: "أكل بيتي خدمة داخل طبخة: وجبات منزلية مطهية بالكميات والتفضيلات وموعد التوصيل المطلوب." }, { property: "og:title", content: "طبخة | أكل بيتي حسب الطلب" }, { property: "og:description", content: "وجبات مطهية للأفراد والعائلات تحت علامة طبخة." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Beit });
function Beit() { return <><BrandServiceHeader title={SISTER_BRANDS.homemade.name} subtitle="أكل بيتي للأفراد والعائلات، حسب الوجبات والكميات المطلوبة." image={image} /><section className="container mx-auto max-w-4xl px-4 py-10"><ServiceOrderForm service="homemade" /></section></>; }
