"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

export default function StickyCTABar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-navy border-t border-white/10 py-3 px-4 lg:hidden">
      <div className="flex items-center justify-center gap-3 max-w-lg mx-auto">
        <Link
          href="/contact"
          className="flex-1 flex items-center justify-center gap-2 bg-orange text-white rounded-lg py-2.5 px-4 text-sm font-semibold hover:bg-orange-dark transition-colors"
        >
          <Phone size={16} />
          Book a Call
        </Link>
        <a
          href={getWhatsAppUrl(
            SITE_CONFIG.whatsappNumber,
            SITE_CONFIG.whatsappMessage
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-whatsapp text-white rounded-lg py-2.5 px-4 text-sm font-semibold hover:brightness-110 transition-all"
        >
          <MessageCircle size={16} />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
