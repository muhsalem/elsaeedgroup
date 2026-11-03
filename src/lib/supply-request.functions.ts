import { createServerFn } from "@tanstack/react-start";
import { formatSupplyDetails, supplyRequestSchema } from "./supply-request";

export const submitSupplyRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => supplyRequestSchema.parse(input))
  .handler(async ({ data }) => {
    // Public lead capture: validated, insert-only operation; never expose stored leads.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("supply_requests").insert({
      company: data.company,
      contact_name: data.contact_name,
      phone: data.phone,
      email: data.email,
      city: data.city,
      details: formatSupplyDetails(data),
    });
    if (error) return { ok: false, message: "تعذر حفظ الطلب. حاول مرة أخرى." };
    return { ok: true, message: "تم استلام طلب التوريد بنجاح." };
  });