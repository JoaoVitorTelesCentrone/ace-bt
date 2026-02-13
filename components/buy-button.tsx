"use client";

import type React from "react";
import { useState } from "react";
import { ShoppingBag, Loader2, MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5511950441408?text=Ol%C3%A1!%20Tenho%20interesse%20no%20Grip%20Wilson%20para%20Beach%20Tenis!";

const isShopifyConfigured =
  process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN !== "sua-loja.myshopify.com" &&
  process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN !== "seu-token-aqui" &&
  !!process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN &&
  !!process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

export function BuyButton({
  children,
  className = "",
  size = "default",
  variantId,
  quantity = 1,
}: {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "lg";
  variantId?: string;
  quantity?: number;
}) {
  const [loading, setLoading] = useState(false);

  // Fallback para WhatsApp se Shopify nao estiver configurado
  if (!isShopifyConfigured) {
    return (
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`
          inline-flex items-center justify-center gap-2
          bg-accent text-accent-foreground font-bold uppercase tracking-wide
          transition-all duration-200 hover:brightness-110 hover:scale-105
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

  async function handleCheckout() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ variantId, quantity }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Erro ao criar checkout");
      }

      window.location.href = data.checkoutUrl;
    } catch (error) {
      console.error("Erro no checkout:", error);
      // Fallback para WhatsApp em caso de erro
      window.open(WHATSAPP_URL, "_blank");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleCheckout}
      disabled={loading}
      className={`
        inline-flex items-center justify-center gap-2
        bg-accent text-accent-foreground font-bold uppercase tracking-wide
        transition-all duration-200 hover:brightness-110 hover:scale-105
        active:scale-95 shadow-lg hover:shadow-xl
        disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100
        ${size === "lg" ? "px-8 py-4 text-lg" : "px-6 py-3 text-base"}
        ${className}
      `}
    >
      {loading ? (
        <Loader2 className={`${size === "lg" ? "h-6 w-6" : "h-5 w-5"} animate-spin`} />
      ) : (
        <ShoppingBag className={size === "lg" ? "h-6 w-6" : "h-5 w-5"} />
      )}
      {loading ? "PROCESSANDO..." : children}
    </button>
  );
}
