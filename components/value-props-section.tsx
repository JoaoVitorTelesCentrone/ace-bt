import { Truck, BadgeDollarSign, Trophy } from "lucide-react"

const props = [
  {
    icon: Truck,
    title: "Entrega Rapida & Pessoal",
    description: "Entregamos rapido, com confianca, diretamente para voce.",
  },
  {
    icon: BadgeDollarSign,
    title: "Preco Imbativel",
    description: "Qualidade Wilson pelo melhor preco do mercado.",
  },
  {
    icon: Trophy,
    title: "Qualidade Garantida",
    description: "Produto original e de alta performance.",
  },
]

export function ValuePropsSection() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block border-b-2 border-foreground pb-1 text-sm font-bold uppercase tracking-widest text-foreground">
            Por que Ace BT?
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-foreground md:text-5xl text-balance">
            Compromisso com a sua experiencia
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {props.map((prop) => (
            <div
              key={prop.title}
              className="group flex flex-col items-center border-2 border-foreground bg-background p-8 text-center transition-all duration-300 hover:bg-foreground"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center border-2 border-accent bg-accent transition-colors duration-300">
                <prop.icon className="h-8 w-8 text-accent-foreground" />
              </div>
              <h3 className="mb-3 font-display text-xl font-bold uppercase tracking-tight text-foreground group-hover:text-background">
                {prop.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground group-hover:text-background/70">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
