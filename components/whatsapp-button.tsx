"use client";

import type React from "react";
import { MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5511950441408?text=Ol%C3%A1!%20Tenho%20interesse%20no%20Grip%20Wilson%20para%20Beach%20Tenis!";

export function WhatsAppCTA({
  children,
  className = "",
  size = "default",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "lg";
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex items-center justify-center gap-2
        bg-[#25D366] text-white font-bold uppercase tracking-wide
        transition-all duration-200 hover:bg-[#1fb855] hover:scale-105
        active:scale-95 shadow-lg hover:shadow-xl
        ${size === "lg" ? "px-8 py-4 text-lg" : "px-6 py-3 text-base"}
        ${className}
      `}
    >
      <MessageCircle className={size === "lg" ? "h-6 w-6" : "h-5 w-5"} />
      {children}
    </a>
  );
}

export function WhatsAppSticky() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco no WhatsApp"
      className="
        fixed bottom-6 right-6 z-50
        flex items-center justify-center
        h-14 w-14
        bg-[#25D366] text-white
        shadow-2xl hover:bg-[#1fb855]
        transition-all duration-200 hover:scale-110
        active:scale-95
        md:bottom-8 md:right-8
      "
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
