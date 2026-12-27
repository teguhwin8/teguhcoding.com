import { getPayload } from "payload";
import config from "@payload-config";

interface LeadInput {
  source: "chatbot" | "kontak";
  name: string;
  contact: string;
  need: string;
  message: string;
}

/**
 * Stores a prospective client in the dashboard. Never throws: Telegram and email are the
 * primary channels, so a database problem must not stop them.
 */
export async function saveLead(lead: LeadInput): Promise<void> {
  try {
    const payload = await getPayload({ config });
    await payload.create({ collection: "leads", data: { ...lead, status: "baru" } });
  } catch (error) {
    console.error("[leads] failed to save", error);
  }
}
