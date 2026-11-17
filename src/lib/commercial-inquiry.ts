export const inquiryTopics = { agency: "التوكيلات والتوزيع التجاري", franchise: "طلب امتياز تجاري (فرنشايز)" } as const;
export function getInquiryTopic(value: unknown): keyof typeof inquiryTopics | undefined {
  return value === "agency" || value === "franchise" ? value : undefined;
}
export function formatCommercialInquiry(topic: keyof typeof inquiryTopics, fields: { brand: string; city: string; company: string; phone: string; budget: string; message: string }) {
  return [`نوع الطلب: ${inquiryTopics[topic]}`, `العلامة أو المنتج: ${fields.brand}`, `المدينة ونطاق العمل: ${fields.city}`, `المنشأة: ${fields.company}`, `رقم التواصل: ${fields.phone}`, `الاستثمار أو حجم التوزيع المقترح: ${fields.budget || "لم يحدد"}`, `التفاصيل: ${fields.message}`, "استفسار مبدئي؛ لا يمثل منح وكالة أو حصرية أو امتياز تجاري أو اتفاقًا ملزمًا."].join("\n");
}