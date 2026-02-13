import Image from "next/image"
import { WhatsAppCTA } from "./whatsapp-button"
import { BuyButton } from "./buy-button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 md:px-12 lg:px-20">
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Ace BT Logo"
            width={80}
            height={80}
            className="h-16 w-auto md:h-20"
          />
        </div>
        <WhatsAppCTA className="hidden md:inline-flex">Fale Conosco</WhatsAppCTA>
      </header>

      {/* Hero Content */}
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-12 md:px-12 md:pb-28 md:pt-20 lg:px-20">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Left - Copy */}
          <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            <span className="mb-4 inline-block rounded-none border-2 border-foreground px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-foreground">
              Beach Tennis
            </span>
            <h1 className="font-display text-5xl font-bold uppercase leading-none tracking-tight text-foreground md:text-6xl lg:text-7xl text-balance">
              Mais Controle, Mais Confianca.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Wilson Performance Pro &mdash; Entrega Pessoal Rapida na Sua Cidade.
              Qualidade original pelo melhor preco do mercado.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <BuyButton size="lg">COMPRAR AGORA</BuyButton>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-semibold uppercase tracking-wide">Produto Original</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-semibold uppercase tracking-wide">Entrega Rapida</span>
              </div>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative flex-1">
            <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-none border-4 border-foreground bg-secondary">
              <Image
                src="/images/grip-hero.jpg"
                alt="Grip Wilson para Beach Tennis"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
