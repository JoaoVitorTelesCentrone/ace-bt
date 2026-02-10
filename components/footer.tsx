import Image from "next/image";
import { MessageCircle, Instagram } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5511950441408?text=Ol%C3%A1!%20Tenho%20interesse%20no%20Grip%20Wilson%20para%20Beach%20Tenis!";

export function Footer() {
  return (
    <footer className="border-t-2 border-foreground/10 bg-foreground py-10">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Ace BT Logo"
              width={40}
              height={40}
              className="h-10 w-auto invert"
            />
          </div>

          {/* Tagline */}
          <p className="text-center text-sm font-medium uppercase tracking-widest text-background/60">
            {"Artigos Esportivos \u2022 Beach Tennis"}
          </p>

          {/* Social / Contact */}
          <div className="flex items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center border-2 border-background/20 text-background/60 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/ace.beachtenis?igsh=MTdpaHNvOHB2anRscA=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center border-2 border-background/20 text-background/60 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-background/40">
            {"© 2026 Ace BT. Todos os direitos reservados."}
          </p>
        </div>
      </div>
    </footer>
  );
}
