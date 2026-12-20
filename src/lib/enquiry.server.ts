import { notifyOwner } from "@lovable.dev/email-js";

import { normalisePhone, type EnquiryInput } from "./enquiry";

/**
 * Backend integration point for the enquiry form.
 * 1. Stores the enquiry in the `enquiries` table.
 * 2. Emails the project's owner about it.
 * To forward enquiries elsewhere (a CRM, a sheet), add the call after the insert.
 */
export async function saveEnquiry(data: EnquiryInput): Promise<{ ok: boolean }> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const id = crypto.randomUUID();
  const phone = normalisePhone(data.phone);

  const { error } = await supabaseAdmin.from("enquiries").insert({
    id,
    student_name: data.studentName,
    phone,
    course: data.course,
    preferred_contact_time: data.preferredContactTime,
    message: data.message,
  });
  if (error) {
    console.error("enquiry insert failed", error.message);
    return { ok: false };
  }
  if (data.website) return { ok: true }; // a bot: stored, not emailed

  const result = await notifyOwner(
    {
      subject: "New website enquiry",
      text: [
        `Student name: ${data.studentName}`,
        `Phone: ${phone}`,
        `Interested course: ${data.course}`,
        `Preferred contact time: ${data.preferredContactTime}`,
        "",
        data.message || "(No message)",
      ].join("\n"),
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
