import { Link } from "@tanstack/react-router";
import { Wheat } from "lucide-react";
import { SITE } from "@/lib/site-config";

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
            <li><Link to="/tamween" className="hover:text-primary">إمداد للأغذية</Link></li>
            <li><Link to="/boxes" className="hover:text-primary">طبخة — صناديق وأكل بيتي</Link></li>
            <li><Link to="/partnerships" className="hover:text-primary">التوكيلات والفرنشايز</Link></li>
            <li><Link to="/about" className="hover:text-primary">من نحن</Link></li>
            <li><Link to="/contact" className="hover:text-primary">تواصل معنا</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">معلومات قانونية</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/shipping" className="hover:text-primary">سياسة الشحن</Link></li>
            <li><Link to="/returns" className="hover:text-primary">الاسترجاع والاستبدال</Link></li>
            <li><Link to="/faq" className="hover:text-primary">الأسئلة الشائعة</Link></li>
            <li><Link to="/privacy" className="hover:text-primary">سياسة الخصوصية</Link></li>
            <li><Link to="/terms" className="hover:text-primary">شروط الاستخدام</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">تواصل معنا</h4>
          {SITE.contactVerified ? <ul className="space-y-2 text-muted-foreground"><li>{SITE.email}</li><li dir="ltr" className="text-right">{SITE.phoneDisplay}</li><li>{SITE.address}</li></ul> : <Link to="/contact" className="text-primary">أرسل استفسارك لفريق بركة</Link>}
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} بركة للمواد الغذائية. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
