import { Link } from "@tanstack/react-router";
import { Wheat } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40 mt-24">
      <div className="container mx-auto px-4 py-12 grid gap-8 md:grid-cols-4 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Wheat className="h-4 w-4" />
            </span>
            <span className="font-display text-lg font-bold text-primary">بركة</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            شركة مواد غذائية تقدم أجود المنتجات لمتاجر التجزئة، المطاعم، والعملاء مباشرة.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">روابط سريعة</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/products" className="hover:text-primary">المنتجات</Link></li>
            <li><Link to="/supply" className="hover:text-primary">خدمة التوريد</Link></li>
            <li><Link to="/about" className="hover:text-primary">من نحن</Link></li>
            <li><Link to="/contact" className="hover:text-primary">تواصل معنا</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">للشركات</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li>توريد جملة للمطاعم والفنادق</li>
            <li>أسعار خاصة لمتاجر التجزئة</li>
            <li>عقود توريد سنوية</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">تواصل معنا</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li>info@baraka.com</li>
            <li>+20 100 000 0000</li>
            <li>القاهرة، مصر</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} بركة للمواد الغذائية. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
