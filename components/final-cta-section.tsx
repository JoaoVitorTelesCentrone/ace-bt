import Image from "next/image"
import { WhatsAppCTA } from "./whatsapp-button"

export function FinalCTASection() {
  return (
    <section className="relative overflow-hidden bg-accent py-20 md:py-28">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/grip-lifestyle.jpg"
          alt=""
          fill
          className="object-cover opacity-15"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center md:px-12">
        <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-accent-foreground md:text-5xl lg:text-6xl text-balance">
          Nao Perca Tempo com Grip Inferior.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-accent-foreground/70">
          Garanta o original Wilson com entrega rapida e suporte personalizado.
          Fale direto com a gente no WhatsApp.
        </p>
        <div className="mt-10">
          <WhatsAppCTA size="lg">
            FALE CONOSCO E RECEBA HOJE!
          </WhatsAppCTA>
        </div>
      </div>
    </section>
  )
}
