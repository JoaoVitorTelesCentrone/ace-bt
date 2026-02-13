import Image from "next/image";
import { BuyButton } from "./buy-button";

const features = [
  {
    title: "Absorcao de Suor",
    description:
      "Tecnologia avancada que mantem suas maos secas durante toda a partida.",
  },
  {
    title: "Conforto Maximo",
    description:
      "Reducao de vibracao para jogadas mais precisas e confortaveis.",
  },
  {
    title: "Durabilidade",
    description: "Resiste a areia e sol sem perder a qualidade da aderencia.",
  },
  {
    title: "Aderencia Perfeita",
    description: "Performance consistente em todas as condicoes climaticas.",
  },
];

export function ProductSection() {
  return (
    <section id="produto" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block border-b-2 border-foreground pb-1 text-sm font-bold uppercase tracking-widest text-foreground">
            Produto
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-secondary-foreground md:text-5xl lg:text-6xl text-balance">
            Wilson Performance Pro Grip
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            O grip escolhido por jogadores que levam o Beach Tennis a serio.
          </p>
        </div>

        {/* Image Gallery */}
        <div className="mb-16 grid grid-cols-1 gap-2 md:grid-cols-3">
          <div className="relative aspect-[4/3] overflow-hidden border-2 border-foreground bg-background">
            <Image
              src="/images/grip-hero.jpg"
              alt="Grip Wilson - Vista frontal"
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border-2 border-foreground bg-background">
            <Image
              src="/images/grip-texture.jpg"
              alt="Grip Wilson - Detalhe da textura"
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border-2 border-foreground bg-background">
            <Image
              src="/images/grip.webp"
              alt="Grip Wilson - Aplicado na raquete"
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        </div>

        {/* Buy Button */}
        <div className="mb-16 flex justify-center">
          <BuyButton size="lg">COMPRAR AGORA</BuyButton>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="border-2 border-foreground bg-background p-6 transition-all duration-200 hover:bg-foreground hover:text-background group"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center border-2 border-accent bg-accent">
                <svg
                  className="h-5 w-5 text-accent-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="mb-2 font-display text-lg font-bold uppercase tracking-tight">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground group-hover:text-background/70">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
