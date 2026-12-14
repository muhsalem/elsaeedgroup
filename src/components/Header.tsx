import { Link } from "@tanstack/react-router";
import { CartDrawer } from "./CartDrawer";
import { AccountButton } from "./AccountButton";
import { SISTER_BRANDS, SITE } from "@/lib/site-config";

const navLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/products", label: "المنتجات" },
  { to: "/baqala", label: SISTER_BRANDS.baqala.name },
  { to: "/tamween", label: SISTER_BRANDS.supply.name },
  { to: "/boxes", label: SISTER_BRANDS.sofra.name },
  { to: "/partnerships", label: "الشراكات" },
  { to: "/about", label: "من نحن" },
  { to: "/faq", label: "الأسئلة" },
  { to: "/contact", label: "تواصل معنا" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* شعار نصي مؤقت إلى حين تسليم الشعار المعتمد في دليل الهوية */}
        <Link to="/" className="flex items-baseline gap-2" aria-label={SITE.legalName}>
          <span className="font-display text-2xl font-extrabold text-primary">{SITE.name}</span>
          <span className="hidden sm:inline text-xs font-medium text-muted-foreground">للأغذية</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-foreground/75 hover:text-primary transition-colors"
              activeProps={{ className: "text-primary" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <AccountButton />
          <CartDrawer />
        </div>
      </div>
      <nav aria-label="التنقل" className="lg:hidden flex gap-4 overflow-x-auto whitespace-nowrap border-t border-border px-4 py-3 text-sm">{navLinks.map(l => <Link key={l.to} to={l.to} className="text-muted-foreground" activeProps={{ className: "text-primary" }}>{l.label}</Link>)}</nav>
    </header>
  );
}
