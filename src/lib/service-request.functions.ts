import { createServerFn } from "@tanstack/react-start";
import { formatServiceDetails, serviceRequestSchema } from "./service-request";

export const submitServiceRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => serviceRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("supply_requests").insert({ company: data.company, contact_name: data.contact_name, phone: data.phone, email: data.email, city: data.city, details: formatServiceDetails(data) });
    return error ? { ok: false, message: "تعذر إرسال الطلب؛ حاول مرة أخرى." } : { ok: true, message: "تم استلام طلبك؛ سيتواصل الفريق لتأكيد السعر والموعد. لم يتم تحصيل أي مبلغ." };
  });