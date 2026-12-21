export const SITE_URL = "https://art.sujal.xyz";

/**
 * Configure your WhatsApp phone number here (with international country code, no + or spaces).
 * Can also be overridden via NEXT_PUBLIC_WHATSAPP_PHONE environment variable.
 * Default is configured for India (+91).
 */
export const WHATSAPP_PHONE = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "919999999999";

export function getWhatsAppInquiryUrl({ title, slug }: { title: string; slug: string }): string {
    const cleanPhone = WHATSAPP_PHONE.replace(/[^0-9]/g, "");
    const message = `Hi Sujal! I'd like to ask about “${title}”.\n\n${SITE_URL}/art/${slug}`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
