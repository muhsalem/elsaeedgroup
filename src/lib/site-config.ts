// معلومات التواصل المركزية — حدّث هذه القيم بأرقام بركة الحقيقية
export const SITE = {
  name: "بركة",
  legalName: "بركة للمواد الغذائية",
  email: "info@baraka-food.com",
  phoneDisplay: "+20 100 000 0000",
  whatsapp: "201000000000", // رقم واتساب بدون + وبدون 00
  address: "القاهرة، مصر",
  url: "https://baraka-food.com", // سيتم تحديثه بعد ربط الدومين
  contactVerified: false,
};

// مشاريع بركة الشقيقة — ضع رابط كل موقع بعد نشره
export const SISTER_BRANDS = {
  sofra: { name: "طبخة", url: "/boxes" },
  dukkan: { name: "دكان الجبنة والزيتون", url: "" },
  taasat: { name: "مطعم بالجبنة", url: "" },
  baqala: { name: "بقالة السعيد", url: "/baqala" },
  supply: { name: "إمداد للأغذية", url: "/tamween" },
  homemade: { name: "طبخة — أكل بيتي", url: "/boxes" },
};

export const whatsappLink = (msg = "مرحباً، أريد الاستفسار عن منتجاتكم") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
