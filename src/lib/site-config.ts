// معلومات التواصل المركزية — حدّث هذه القيم ببيانات السعيد الحقيقية ثم اجعل contactVerified = true
export const SITE = {
  name: "السعيد",
  legalName: "السعيد للأغذية",
  email: "", // يُضاف بعد تفعيل نطاق الشركة
  phoneDisplay: "+20 100 000 0000",
  whatsapp: "201000000000", // رقم واتساب بدون + وبدون 00
  address: "القاهرة، مصر",
  url: "", // يُضاف بعد ربط نطاق الشركة
  contactVerified: false,
};

// خطوط أعمال السعيد — الرابط الفارغ يعني أن الخط غير مُطلق ولا يظهر في الصفحة الرئيسية
export const SISTER_BRANDS = {
  sofra: { name: "طبخة", url: "/boxes" },
  dukkan: { name: "دكان الجبنة والزيتون", url: "" },
  taasat: { name: "مطعم بالجبنة", url: "" },
  baqala: { name: "بقالة السعيد", url: "/baqala" },
  supply: { name: "السعيد للتوريد", url: "/tamween" },
  homemade: { name: "طبخة — أكل بيتي", url: "/boxes" },
};

export const whatsappLink = (msg = "مرحباً، أريد الاستفسار عن منتجاتكم") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
