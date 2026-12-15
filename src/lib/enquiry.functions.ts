import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { enquirySchema } from "./enquiry";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, phone, organisation, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("enquiries").insert({
      id,
      name,
      email,
      phone: phone || null,
      organisation: organisation || null,
      message,
    });
    if (error) {
      console.error("enquiry insert failed", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true };
    const result = await notifyOwner(
      {
        subject: "New website enquiry — Kaaya Labs",
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\nOrganisation: ${organisation || "-"}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
