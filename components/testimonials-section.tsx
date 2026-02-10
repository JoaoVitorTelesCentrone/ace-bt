import { Star } from "lucide-react"

const testimonials = [
  {
    quote: "Comprei e em 2h ja estava com o grip! Servico impecavel e o grip e sensacional.",
    name: "Joao M.",
    location: "SP",
  },
  {
    quote: "Melhor grip que ja usei. A aderencia na areia e outra coisa. Recomendo demais!",
    name: "Ana C.",
    location: "RJ",
  },
  {
    quote: "Preco justo, entrega super rapida e produto original. Ja comprei pra 3 amigos!",
    name: "Pedro S.",
    location: "SP",
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-foreground py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block border-b-2 border-accent pb-1 text-sm font-bold uppercase tracking-widest text-background/70">
            Depoimentos
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-background md:text-5xl text-balance">
            O que nossos clientes dizem
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="border-2 border-background/20 bg-foreground p-6 transition-all duration-200 hover:border-accent md:p-8"
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={`star-${testimonial.name}-${i}`}
                    className="h-4 w-4 fill-accent text-accent"
                  />
                ))}
              </div>
              <p className="mb-6 leading-relaxed text-background/90">
                {`"${testimonial.quote}"`}
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center border-2 border-accent bg-accent">
                  <span className="text-sm font-bold text-accent-foreground">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold text-background">{testimonial.name}</p>
                  <p className="text-xs text-background/60">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
