import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SISTER_BRANDS } from "@/lib/site-config";
export function BrandServiceHeader({ title, subtitle, image }: { title: string; subtitle: string; image: string }) {
  return <><section className="relative min-h-72 sm:min-h-80 overflow-hidden"><img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover" /><div className="absolute inset-0 bg-foreground/70" /><div className="container mx-auto relative px-4 py-12 text-primary-foreground"><p className="mb-3">من عائلة بركة</p><h1 className="text-4xl sm:text-5xl mb-4">{title}</h1><p className="max-w-xl leading-8">{subtitle}</p></div></section><nav className="container mx-auto px-4 flex flex-wrap gap-2 py-4 border-b border-border" aria-label="خدمات بركة"><Button asChild variant="ghost"><Link to="/boxes">{SISTER_BRANDS.sofra.name}</Link></Button><Button asChild variant="ghost"><Link to="/tamween">{SISTER_BRANDS.supply.name}</Link></Button><Button asChild variant="ghost"><Link to="/beit">{SISTER_BRANDS.homemade.name}</Link></Button></nav></>;
}
