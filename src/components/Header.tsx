import { Link } from "@tanstack/react-router";
import { CartDrawer } from "./CartDrawer";
import { AccountButton } from "./AccountButton";
import { Wheat } from "lucide-react";

const navLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/products", label: "المنتجات" },
  { to: "/baqala", label: "بقالة السعيد" },
  { to: "/tamween", label: "إمداد للأغذية" },
  { to: "/boxes", label: "طبخة" },
  { to: "/partnerships", label: "الشراكات والفرنشايز" },
  { to: "/about", label: "من نحن" },
  { to: "/faq", label: "الأسئلة" },
  { to: "/contact", label: "تواصل معنا" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Wheat className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-bold text-primary">بركة</span>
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
