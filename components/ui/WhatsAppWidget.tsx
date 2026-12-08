"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppWidget() {
  return (
    <a
      href="https://wa.me/971542435418?text=Hi%20Anas%2C%20I%20found%20your%20website%20and%20would%20like%20to%20discuss%20a%20project."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Anas Tanveer on WhatsApp"
      title="Chat on WhatsApp"
      className="editorial-whatsapp group fixed bottom-24 right-4 z-40 flex items-center justify-center rounded-full bg-[#25D366] h-12 w-12 shadow-[0_4px_24px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_36px_rgba(37,211,102,0.62)]"
    >
      <MessageCircle size={17} className="shrink-0 text-white" />
    </a>
  );
}
